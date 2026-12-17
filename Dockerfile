FROM node:20-bullseye
USER root
RUN apt-get update && \
    apt-get install -y ffmpeg webp imagemagick git python3 build-essential && \
    rm -rf /var/lib/apt/lists/*
USER node
WORKDIR /home/node/code-breaker
COPY --chown=node:node . .
RUN npm install --omit=dev --no-audit --no-fund
EXPOSE 5000
ENV NODE_ENV=production
ENV PORT=5000
CMD ["npm", "run", "start:optimized"]
