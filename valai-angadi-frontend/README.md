# வலையங்காடி (Valai-Angadi) — Frontend
Micro-frontend client for the Valai-Angadi Spring Boot microservices platform.

![Architecture](docs/architecture.png)

## Apps
| App | Tech | Port |
|---|---|---|
| shell | Angular + Native Federation | 4200 |
| mfe-storefront | React + Vite (Web Component) | 4201 |
| mfe-account | React + Vite (Web Component) | 4202 |
| mfe-seller | Angular remote | 4203 |
| mfe-admin | Angular remote | 4204 |

## Run
npm install
npm run dev   # open http://localhost:4200/login

## Status
Working skeleton. Demo login, placeholder screens. API Gateway integration planned.
