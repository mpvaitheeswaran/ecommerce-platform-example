FROM node:26-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run build -w apps/shell

FROM nginx:alpine
COPY --from=build /repo/apps/shell/dist/shell/browser /usr/share/nginx/html
COPY apps/shell/nginx.conf /etc/nginx/conf.d/default.conf
