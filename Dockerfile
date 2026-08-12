FROM node:22-alpine

WORKDIR /app

COPY src/app.js .

RUN npm init -y && npm install express mongoose

CMD ["node", "app.js"]
