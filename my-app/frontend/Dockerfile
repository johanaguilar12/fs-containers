FROM node:24 AS test-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY --from=test-stage /usr/src/app /usr/src/app

RUN npm run build

FROM nginx:1.29-alpine

RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / {\n    try_files $uri $uri/ /index.html;\n  }\n}\n' > /etc/nginx/conf.d/default.conf

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
