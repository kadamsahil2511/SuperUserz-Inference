# Backend - Express.js API

A RESTful API built with Express.js and TypeScript, with MongoDB integration.

## 🛠️ Tech Stack

- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose ODM
- **Container:** Docker

## 🚀 Quick Start

### Prerequisites

- Node.js v20+
- MongoDB (local or remote)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
```

### Development

```bash
# Start with hot reload
npm run dev
```

### Production

```bash
# Build TypeScript
npm run build

# Start server
npm start
```

## 🐳 Docker

```bash
# Build image
docker build -t nexi-backend .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/nexi \
  nexi-backend
```

## 📁 Project Structure

```
backend/
├── src/
│   └── index.ts        # Application entry point
├── dist/               # Compiled JavaScript (generated)
├── Dockerfile          # Docker configuration
├── package.json
├── tsconfig.json       # TypeScript configuration
└── .env.example        # Environment variables template
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/nexi` |

## 📚 API Endpoints

### Health Check

```http
GET /api/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-01-31T10:00:00.000Z",
  "uptime": 123.456
}
```

### API Info

```http
GET /api
```

Response:
```json
{
  "message": "Welcome to the API",
  "version": "1.0.0"
}
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
