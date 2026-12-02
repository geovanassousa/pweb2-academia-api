FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV DATABASE_URL="postgresql://postgres:academia123@postgres:5432/academia_db?schema=public"

RUN npx prisma generate

EXPOSE 3000

CMD ["node", "src/server.js"]