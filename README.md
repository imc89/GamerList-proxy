# GamerList CORS Proxy

Serverless CORS proxy for IGDB API deployed on Vercel.

## Endpoints

- `POST /api/twitch-token` - Proxy for Twitch OAuth token
- `POST /api/igdb-games` - Proxy for IGDB game search

## Deployment

### Option 1: Deploy with Vercel Dashboard (Recommended)

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import this repository from GitHub
4. Click "Deploy"
5. Done! Your proxy will be available at `https://your-project.vercel.app`

### Option 2: Deploy with Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## Local Development

```bash
# Install Vercel CLI
npm install -g vercel

# Run locally
vercel dev
```

The proxy will be available at `http://localhost:3000`

## Usage

Once deployed, update your frontend to use the proxy URL:

```javascript
const PROXY_URL = 'https://your-project.vercel.app';
const AUTH_URL = `${PROXY_URL}/api/twitch-token`;
const API_URL = `${PROXY_URL}/api/igdb-games`;
```

## Free Tier Limits

Vercel free tier includes:
- 100GB bandwidth/month
- 100GB-hours compute time
- Unlimited deployments
- Automatic HTTPS

This is more than enough for personal projects!
