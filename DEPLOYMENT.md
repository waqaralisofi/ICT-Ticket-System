# Web Hosting & Deployment Guide

This full-stack application includes a **Vite + React (Tailwind CSS)** frontend and an **Express + Gemini AI** backend. It is packaged to run in production via `node dist/server.cjs` (which serves the pre-built React SPA and all API endpoints).

---

## 1. Quick Deploy to Cloud Hosts (Recommended)

### Option A: Render.com
1. Create an account at [render.com](https://render.com).
2. Click **New +** → **Web Service**.
3. Connect your Git repository (GitHub / GitLab).
4. Configure:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start` (or `node dist/server.cjs`)
5. In **Environment Variables**, add:
   - `NODE_ENV`: `production`
   - `GEMINI_API_KEY`: *(Your Google AI Studio Gemini API Key)*
6. Click **Deploy Web Service**.

---

### Option B: Railway.app
1. Create an account at [railway.app](https://railway.app).
2. Click **New Project** → **Deploy from GitHub repo**.
3. Railway will auto-detect the Node.js app and `Dockerfile` or `package.json`.
4. Add the environment variable:
   - `GEMINI_API_KEY`: *(Your API Key)*
5. Click **Generate Domain** in the service settings to get a public URL (e.g. `your-app.up.railway.app`).

---

### Option C: Google Cloud Run / DigitalOcean App Platform / Fly.io
Deploy directly using the included `Dockerfile`:
```bash
# Build Docker image
docker build -t smart-level-app .

# Run locally or in any container host
docker run -p 3000:3000 -e GEMINI_API_KEY="your_api_key_here" smart-level-app
```

---

## 2. Deploy to a Linux VPS (Ubuntu / Debian with Nginx & PM2)

If you have a VPS (DigitalOcean, Linode, AWS EC2, Hetzner, Contabo, Vultr):

### Step 1: Install Node.js & PM2 on the server
```bash
# Install Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx git

# Install PM2 globally
sudo npm install -g pm2
```

### Step 2: Clone and Build the Application
```bash
cd /var/www
git clone <your-git-repo-url> smart-level
cd smart-level

# Install dependencies and build production files
npm install
npm run build

# Create .env file with your production secrets
cat <<EOF > .env
NODE_ENV=production
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
EOF
```

### Step 3: Start with PM2
```bash
# Start via ecosystem file
pm2 start ecosystem.config.cjs

# Save PM2 process list and configure auto-restart on boot
pm2 save
pm2 startup
```

### Step 4: Configure Nginx Reverse Proxy & SSL
Edit `/etc/nginx/sites-available/smartlevel`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Enable the site and obtain free SSL via Let's Encrypt:
```bash
sudo ln -s /etc/nginx/sites-available/smartlevel /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Free SSL Certificate
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 3. Deploy to cPanel (Setup Node.js App)

1. Upload the project files to your cPanel directory (e.g. `public_html/app` or a subdomain folder).
2. Go to **Setup Node.js App** in cPanel.
3. Click **Create Application**:
   - **Node.js version**: 18.x or 20.x+
   - **Application mode**: Production
   - **Application root**: `app` (your folder)
   - **Application startup file**: `dist/server.cjs`
4. Open the cPanel Terminal or SSH:
   ```bash
   cd ~/app
   npm install
   npm run build
   ```
5. In the cPanel Node.js interface, add your `GEMINI_API_KEY` under **Environment Variables**.
6. Click **Restart Application**.

---

## 4. Production Build Summary

- **Build Output**:
  - `dist/` contains the static React single-page application and assets.
  - `dist/server.cjs` is a self-contained CommonJS bundled server that handles API routes and serves the static files.
- **Port**: Listens on the port specified by the host's `PORT` environment variable (default: `3000`).
- **Health Check Endpoint**: `GET /api/health`
