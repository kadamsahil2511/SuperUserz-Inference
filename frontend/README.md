# Frontend - React + Vite

A modern React application built with Vite and TypeScript.

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 7
- **Language:** TypeScript
- **Styling:** CSS
- **Container:** Docker with Nginx

## 🚀 Quick Start

### Prerequisites

- Node.js v20+

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:5173
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🐳 Docker

```bash
# Build image
docker build -t nexi-frontend .

# Run container
docker run -p 3000:80 nexi-frontend

# Open http://localhost:3000
```

## 📁 Project Structure

```
frontend/
├── public/             # Static assets
├── src/
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # React components
│   ├── App.tsx         # Main application component
│   ├── App.css         # Application styles
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── Dockerfile          # Docker configuration
├── nginx.conf          # Nginx configuration
├── index.html          # HTML template
├── package.json
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## 🔧 Environment Variables

Create a `.env` file for environment-specific configuration:

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL (e.g., `http://localhost:5000`) |

**Note:** Vite requires environment variables to be prefixed with `VITE_` to be exposed to the client.

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## 🎨 Components

| Component | Description |
|-----------|-------------|
| `Header` | Navigation header |
| `Hero` | Hero section |
| `CTA` | Call to action section |
| `Footer` | Page footer |

## 📦 Production Deployment

The production build is served via Nginx with:
- Gzip compression
- Static asset caching
- SPA routing support (fallback to index.html)
- Security headers
