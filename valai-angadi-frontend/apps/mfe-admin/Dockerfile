FROM node:26-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run build -w apps/mfe-admin

FROM nginx:alpine
COPY --from=build /repo/apps/mfe-admin/dist/mfe-admin/browser /usr/share/nginx/html
COPY apps/mfe-admin/nginx.conf /etc/nginx/conf.d/default.conf
