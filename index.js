// 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - entry point
// Supports SESSION_ID values in the "CB~" format produced by the pairing app (./pairing).
import 'dotenv/config';
import fs from 'fs';
import path from 'path';

const sid = (process.env.SESSION_ID || '').trim();
if (sid.startsWith('CB~')) {
    try {
        const decoded = JSON.parse(Buffer.from(sid.slice(3), 'base64').toString('utf8'));
        const creds = decoded.creds || decoded;
        const dir = path.join(process.cwd(), 'session');
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'creds.json'), JSON.stringify(creds, null, 2));
        delete process.env.SESSION_ID;
        console.log('[SESSION] CB~ session loaded into ./session/creds.json');
    } catch (e) {
        console.error('[SESSION] Invalid CB~ SESSION_ID:', e.message);
        process.exit(1);
    }
}

await import('./core.js');
