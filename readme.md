# Microservice Demo Application

This is a demo microservice application consisting of an API Gateway and five microservices.

## Project Structure

```
└── microservice-app               # Root of the project (monorepo for microservices and clients)
    └── api-gateway                # Entry point for all requests, routes API calls to individual services
    └── clients
        └── app-client             # React Native mobile application
        └── web-client             # React web application
    └── services
        └── service-1              # Microservice 1
        └── service-2              # Microservice 2
        └── service-3              # Microservice 3
        └── service-4              # Microservice 4
        └── service-5              # Microservice 5
    └── shared                     # Shared code (utilities, common logic used across services & clients)
    ├── .gitignore                  # Git ignore file for the whole project
    ├── docker-compose.yml          # Docker Compose setup for all services, API gateway, and clients
    ├── readme.md                   # Project documentation
    └── test.http                   # HTTP test requests (can be used with VSCode REST Client extension)
```

## Components

### API Gateway

- Port: 3000
- Routes requests to appropriate microservices
- Includes health and readiness checks
- Uses express-http-proxy for service routing

### Microservices

- Service 1 : Port 5001
- Service 2 : Port 5002
- Service 3 : Port 5003
- Service 4 : Port 5004
- Service 5 : Port 5005
- Service 5 : Port 5005
- web client: Port 5006

## Setup

1. Install dependencies:

```bash
npm install express dotenv express-http-proxy morgan
```

2. Create `.env` files in each service directory with appropriate PORT values.

3. Start each service:

```bash
npm install
npm run dev
npm start
```

4. Start the API Gateway:

```bash
node api-gateway/index.js
```

## Available Endpoints

- API Gateway: `http://localhost:3000`
- Health Check: `GET /health`
- Readiness Check: `GET /ready`
- Services:
  - Service 1: `GET /api/service-1/demo`
  - Service 2: `GET /api/service-2/demo`
  - Service 3: `GET /api/service-3/demo`
  - Service 4: `GET /api/service-4/demo`
  - Service 5: `GET /api/service-5/demo`
