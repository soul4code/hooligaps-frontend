FROM node:20.19.5-alpine

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

EXPOSE 5173

CMD ["node", "--max-old-space-size=4096", "node_modules/vite/bin/vite.js", "dev"]
