// 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - Pairing Web App
// Public one-deployment pairing portal. Saves Baileys credentials directly to ./session.
import express from 'express';
import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import pino from 'pino';
import makeWASocket, {
    useMultiFileAuthState,
    makeCacheableSignalKeyStore,
    DisconnectReason,
    Browsers,
    fetchLatestBaileysVersion
} from '@whiskeysockets/baileys';

const PORT = Number(process.env.PORT) || 3000;
const SESSION_TTL = 10 * 60 * 1000; // 10 minutes
const SESSION_DIR = path.join(process.cwd(), 'session');
let botProcess = null;
let deploymentStarting = false;
const logger = pino({ level: 'silent' });

const sessions = new Map(); // token -> { status, code, dir, sock, error, timer }

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(new URL('./public', import.meta.url).pathname));

const clean = (n) => String(n || '').replace(/[^0-9]/g, '');

function cleanup(token) {
    const s = sessions.get(token);
    if (!s) return;
    try { s.sock?.end(undefined); } catch {}
    try { fs.rmSync(s.dir, { recursive: true, force: true }); } catch {}
    sessions.delete(token);
}

let lastPairError = null;
async function startPair(number) {
    lastPairError = null;
    const token = randomUUID();
    if (deploymentStarting || botProcess) throw new Error('This deployment is already connecting or running.');
    fs.mkdirSync(SESSION_DIR, { recursive: true });
    const dir = SESSION_DIR;
    const { state, saveCreds } = await useMultiFileAuthState(dir);
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, logger)
        },
        logger,
        browser: Browsers.macOS('Desktop'),
        markOnlineOnConnect: false,
        generateHighQualityLinkPreview: false,
        syncFullHistory: false
    });

    const entry = { status: 'waiting', code: null, dir, sock, error: null };
    sessions.set(token, entry);
    entry.timer = setTimeout(() => cleanup(token), SESSION_TTL);

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'open') {
            try {
                await saveCreds();
                entry.status = 'ready';
                deploymentStarting = true;
                clearTimeout(entry.timer);
                // Release the web port, then start the normal bot using the saved ./session files.
                setTimeout(async () => {
                    try { sock.end(undefined); } catch {}
                    try {
                        await new Promise(resolve => appServer.close(resolve));
                        botProcess = spawn(process.execPath, ['index.js'], {
                            cwd: process.cwd(),
                            env: { ...process.env, OWNER_NUMBER: number },
                            stdio: 'inherit'
                        });
                        botProcess.on('exit', code => {
                            console.error(`[BOT] Process exited with code ${code}`);
                            botProcess = null;
                            deploymentStarting = false;
                        });
                    } catch (error) {
                        console.error('[BOT] Could not start bot:', error.message);
                        deploymentStarting = false;
                    }
                }, 10000);
            } catch (e) {
                entry.status = 'error';
                entry.error = 'Could not read credentials';
            }
        } else if (connection === 'close') {
            const code = lastDisconnect?.error?.output?.statusCode;
            if (entry.status !== 'ready') {
                if (code === DisconnectReason.loggedOut || code === DisconnectReason.badSession) {
                    entry.status = 'error';
                    entry.error = 'Pairing failed. Try again with a new code.';
                }
            }
        }
    });

    try {
        await new Promise((resolve, reject) => {
            const t = setTimeout(() => reject(new Error('timeout')), 15000);
            sock.ev.on('connection.update', (u) => {
                if (u.qr) { clearTimeout(t); resolve(); }
                if (u.connection === 'close') { clearTimeout(t); reject(new Error('closed')); }
            });
        });
        entry.code = await sock.requestPairingCode(number);
        entry.status = 'code';
    } catch (e) {
        console.error("[PAIRING] requestPairingCode failed:", e?.message || e);
        entry.status = 'error';
        const st = e?.output?.statusCode;
        entry.error = (e?.message === 'bad-request' || st === 500)
            ? 'This number is not on WhatsApp or is invalid. Check the number (with country code) and try again.'
            : (e?.message === 'timeout' ? 'WhatsApp did not respond. Try again.' : 'Could not create a pairing code. Try again.');
        lastPairError = entry.error;
        cleanup(token);
        throw e;
    }
    return { token, code: entry.code };
}

app.post('/api/pair', async (req, res) => {
    const number = clean(req.body?.number);
    if (number.length < 8 || number.length > 15) {
        return res.status(400).json({ error: 'Enter your number with country code, digits only (e.g. 254712345678).' });
    }
    try {
        const out = await startPair(number);
        res.json(out);
    } catch (e) {
        res.status(400).json({ error: lastPairError || 'Could not create a pairing code. Try again.' });
    }
});

app.get('/api/session', (req, res) => {
    const s = sessions.get(String(req.query.token || ''));
    if (!s) return res.status(404).json({ status: 'expired' });
    if (s.status === 'error') return res.json({ status: 'error', error: s.error });
    res.json({ status: s.status });
});

app.get('/health', (_, res) => res.json({ ok: true }));

const appServer = app.listen(PORT, '0.0.0.0', () => console.log(`[PAIRING] 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ pairing website on port ${PORT}`));

process.on('unhandledRejection', error => console.error('[PAIRING] Unhandled rejection:', error?.message || error));
