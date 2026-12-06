FROM node:26-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run build -w apps/mfe-account

FROM nginx:alpine
COPY --from=build /repo/apps/mfe-account/dist /usr/share/nginx/html
COPY apps/mfe-account/nginx.conf /etc/nginx/conf.d/default.conf
