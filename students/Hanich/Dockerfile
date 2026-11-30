FROM node:20-alpine

WORKDIR /usr/src/app

COPY app/package*.json ./

RUN npm install --omit=dev

COPY app/ .

USER node

EXPOSE 3000

CMD ["npm", "start"]
