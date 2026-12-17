# Pairing App

Web page that creates a WhatsApp pairing code and a `SESSION_ID` (`CB~...`) for the bot.

## Run locally
```bash
cd pairing
npm install
npm start
# open http://localhost:3000
```

## Deploy free (pick one)
- **Render:** New > Web Service > Docker > point to this `pairing` folder, free plan.
- **Koyeb:** Deploy > GitHub > this repo > work dir `pairing` > Dockerfile > free instance.
- **Railway:** New project > Deploy from GitHub > root `pairing`.

Put the SESSION_ID into the bot's `.env` as `SESSION_ID=CB~...` and start the bot.
