<div align="center">

<img src="assets/banner.png" alt="𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ" width="100%" />

# 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ

**YOUR BOT • YOUR BRAND • YOUR CONFIGURATION**

A fast, multi-device WhatsApp bot built on [Baileys](https://github.com/WhiskeySockets/Baileys) and Node.js, with its own web pairing app.

<br/>

[![WhatsApp Channel](https://img.shields.io/badge/CODE%20BREAKER%20Official%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://whatsapp.com/channel/120363433928485564@newsletter)
[![GitHub stars](https://img.shields.io/github/stars/dark-saints/0-code-breaker-bot?style=for-the-badge&logo=github&color=181717)](https://github.com/dark-saints/0-code-breaker-bot/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/dark-saints/0-code-breaker-bot?style=for-the-badge&logo=github&color=181717)](https://github.com/dark-saints/0-code-breaker-bot/fork)
[![Node](https://img.shields.io/badge/Node.js-20%2B-3C873A?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/github/license/dark-saints/0-code-breaker-bot?style=for-the-badge&color=22d3ee)](LICENSE)

<br/>

<a href="https://dashboard.heroku.com/new?template=https://github.com/dark-saints/0-code-breaker-bot"><img src="https://img.shields.io/badge/Deploy-Heroku-430098?style=for-the-badge&logo=heroku&logoColor=white" alt="Heroku"/></a>
<a href="https://render.com/deploy?repo=https://github.com/dark-saints/0-code-breaker-bot"><img src="https://img.shields.io/badge/Deploy-Render-000000?style=for-the-badge&logo=render&logoColor=white" alt="Render"/></a>
<a href="https://app.koyeb.com/deploy?type=git&repository=github.com/dark-saints/0-code-breaker-bot&branch=main&name=code-breaker-bot"><img src="https://img.shields.io/badge/Deploy-Koyeb-FF009D?style=for-the-badge&logo=koyeb&logoColor=white" alt="Koyeb"/></a>
<a href="https://railway.app/new/template?template=https://github.com/dark-saints/0-code-breaker-bot"><img src="https://img.shields.io/badge/Deploy-Railway-8534F3?style=for-the-badge&logo=railway&logoColor=white" alt="Railway"/></a>

</div>

---

## Quick start

### 1. Get your SESSION_ID (web pairing)

The `pairing/` folder is a small web app that gives you a **pairing code** and a **SESSION_ID** (`CB~...`) in one click.

| Host it for free | |
|---|---|
| **Render** | [![Deploy Pairing to Render](https://img.shields.io/badge/Deploy%20Pairing-Render-000000?style=for-the-badge&logo=render&logoColor=white)](https://render.com/new/web?repo=https://github.com/dark-saints/0-code-breaker-bot&rootDir=pairing&env=node) |
| **Koyeb** | [![Deploy Pairing to Koyeb](https://img.shields.io/badge/Deploy%20Pairing-Koyeb-FF009D?style=for-the-badge&logo=koyeb&logoColor=white)](https://app.koyeb.com/deploy?type=git&repository=github.com/dark-saints/0-code-breaker-bot&branch=main&builder=dockerfile&dockerfile=pairing/Dockerfile&name=code-breaker-pairing) |
| **Run locally** | `cd pairing && npm install && npm start` → open `http://localhost:3000` |

Then:

1. Enter your number with country code (e.g. `254712345678`).
2. Open WhatsApp → **Linked devices** → **Link a device** → **Link with phone number** and type the code.
3. Copy the `SESSION_ID` the page gives you.

> No hosting? You can also start the bot without a session and type your number in the console to get a code there.

### 2. Configure the bot

Rename `.env.example` to `.env` and fill it in:

```env
SESSION_ID=CB~....            # from the pairing app
OWNER_NUMBER=254712345678     # your number, you become the owner
BOT_NAME=𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ
BOT_OWNER=Silent Storm
PREFIXES=.,!,/,#
COMMAND_MODE=public
TIMEZONE=Africa/Nairobi
CHANNEL_LINK=https://whatsapp.com/channel/120363433928485564@newsletter
CHANNEL_INVITE_KEY=120363433928485564
REPO_LINK=https://github.com/dark-saints/0-code-breaker-bot
UPDATE_URL=https://github.com/dark-saints/0-code-breaker-bot/archive/refs/heads/main.zip
```

### 3. Run it

```bash
npm install
npm start
```

Or on a panel / VPS: upload the repo, set the variables above, run `npm install && npm start`. Node.js 20+, `ffmpeg` and `webp` are recommended.

---

## Pairing service (how it works)

```
 Browser  ──►  pairing/ server  ──►  WhatsApp servers
    │              │
    │  code        │  creds.json
    └── SESSION_ID ◄┘
                       └──►  bot (index.js)  writes ./session/creds.json  ──►  bot online
```

| File | Role |
|---|---|
| `pairing/server.js` | Express + Baileys service. Creates the pairing code, waits for login, returns `CB~` SESSION_ID. |
| `pairing/public/index.html` | The pairing page (dark neon CODE BREAKER UI, copy button). |
| `index.js` | Bot entry point. Decodes a `CB~` SESSION_ID into `./session/creds.json` and starts `core.js`. |
| `core.js` | The bot engine (commands, handlers, plugins). |

---

## Features

| | |
|---|---|
| **300+ commands** | Downloaders, stickers, AI chat, games, tools, owner commands |
| **Auto features** | Auto-read, auto-status, auto-reply, anti-link, anti-delete, anti-call |
| **Groups** | Welcome, goodbye, promote, demote, anti-spam, anti-tag |
| **Media** | Stickers, image to sticker, audio, video, image editing |
| **AI** | GPT, Llama, Mistral, voice AI, offline chatbot |
| **Storage** | JSON by default, MongoDB / PostgreSQL / MySQL optional |
| **Hosting ready** | Docker, Heroku, Render, Koyeb, Railway, Replit |

---

## Useful commands

| Command | What it does |
|---|---|
| `.menu` / `.list` | Show every command |
| `.ping` | Speed test |
| `.alive` | Bot status |
| `.settings` | Owner toggles |
| `.setmenuimg` | Change the menu image |
| `.pair` | Pairing helper |
| `.update` | Pull the latest version |

---

## Project layout

```
├── index.js            # entry (CB~ session loader)
├── core.js             # bot engine
├── config.js           # runtime config
├── settings.js         # bot identity + env
├── lib/                # handlers, helpers, server
├── subzero/            # commands / plugins
├── assets/             # banner + logo
└── pairing/            # web pairing app
    ├── server.js
    ├── public/index.html
    ├── Dockerfile
    └── package.json
```

## Links

- **WhatsApp channel:** https://whatsapp.com/channel/120363433928485564@newsletter
- **GitHub:** https://github.com/dark-saints/0-code-breaker-bot

## Credit

Based on the MIT-licensed MEGA-MDX codebase (GlobalTechInfo) as published by Mr Frank OFC (SUBZERO-MD). Original license kept in `LICENSE`.
