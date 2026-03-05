# Deployment Guide for Portfolio Website

## Overview
Your portfolio has two parts:
- **Frontend (Client)**: React application
- **Backend (Server)**: Node.js/Express API

## Free Hosting Options

### Option 1: Vercel (Recommended for Frontend)

#### Deploy Frontend to Vercel:
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

#### Add Custom Domain (prins.com):
1. Go to Project Settings → Domains
2. Add `prins.com` and `www.prins.com`
3. Update your domain DNS settings at your domain registrar:
   - **A Record**: `76.76.21.21` (Vercel IP)
   - **CNAME**: `cname.vercel-dns.com`
4. Wait for DNS propagation (5-30 minutes)

---

### Option 2: Netlify (Alternative for Frontend)

#### Deploy Frontend to Netlify:
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
6. Click "Deploy site"

#### Add Custom Domain:
1. Go to Site Settings → Domain Management
2. Click "Add custom domain"
3. Enter `prins.com`
4. Update DNS at your domain registrar:
   - **A Record**: `75.2.60.5` (Netlify IP)
   - **CNAME for www**: `your-site-name.netlify.app`

---

### Deploy Backend (Server)

#### Option A: Render (Free Tier)
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name**: portfolio-backend
   - **Root Directory**: `server`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - Click "Environment" tab
   - Add your MongoDB connection string and other env vars
7. Click "Create Web Service"
8. Copy the deployed URL (e.g., `https://portfolio-backend.onrender.com`)

#### Option B: Railway (Alternative)
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Configure root directory to `server`
6. Add environment variables
7. Deploy

---

### Update Frontend API URL

After deploying the backend, update the API URL in your frontend:

**File**: `client/src/pages/Contact.jsx`

Replace:
```javascript
const res = await fetch("http://localhost:5000/api/contact", {
```

With:
```javascript
const res = await fetch("https://your-backend-url.onrender.com/api/contact", {
```

Then redeploy the frontend.

---

## Quick Deploy Commands

### Build Frontend Locally (Test):
```bash
cd client
npm install
npm run build
```

### Test Backend Locally:
```bash
cd server
npm install
npm start
```

---

## Free Domain Options

If you don't own `prins.com` yet:

1. **Buy Domain** (Paid):
   - Namecheap: ~$10/year
   - GoDaddy: ~$12/year
   - Google Domains: ~$12/year

2. **Free Subdomain**:
   - Use Vercel/Netlify free subdomain: `prins.vercel.app` or `prins.netlify.app`
   - Freenom: Free domains (.tk, .ml, .ga, .cf, .gq)

---

## Environment Variables for Backend

Create these on Render/Railway:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=production
```

---

## DNS Configuration Summary

For `prins.com` to work:

### At Your Domain Registrar (Namecheap, GoDaddy, etc.):

**For Vercel:**
- Type: A, Name: @, Value: 76.76.21.21
- Type: CNAME, Name: www, Value: cname.vercel-dns.com

**For Netlify:**
- Type: A, Name: @, Value: 75.2.60.5
- Type: CNAME, Name: www, Value: your-site.netlify.app

---

## Troubleshooting

1. **Build fails**: Check Node version compatibility
2. **API not working**: Verify CORS settings in backend
3. **Domain not working**: Wait 24-48 hours for DNS propagation
4. **404 errors**: Ensure vercel.json or netlify.toml is configured

---

## Support

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Render Docs: https://render.com/docs
