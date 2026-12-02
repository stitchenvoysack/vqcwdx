# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
VOLUME ["/app/data"]
CMD ["node", "src/index.js"]
