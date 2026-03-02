FROM node:20-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

RUN npm run build

CMD ["sh", "-c", "cp -r /app/build/* /usr/share/nginx/html/ && echo 'Frontend build copied.'"]