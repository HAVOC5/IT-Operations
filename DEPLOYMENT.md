# IT/IS Command Board - Internal Hosting Guide

## Overview

This guide covers everything needed to deploy the IT/IS Command Board on POLYWOOD's internal infrastructure.

---

## Prerequisites

- Node.js 18+ (for building)
- Web server (Nginx, Apache, or IIS)
- SSO provider (Google Workspace, Okta, Azure AD, or similar)
- Internal DNS entry (e.g., `itis-board.polywood.internal`)

---

## Quick Start

```bash
# 1. Extract the package
unzip itis-command-board.zip
cd itis-command-board

# 2. Install dependencies
npm install

# 3. Build for production
npm run build

# 4. Deploy the dist/ folder to your web server
```

---

## File Structure

```
itis-command-board/
├── src/
│   ├── ITISCommandBoard.jsx   # Main application (edit for SSO)
│   ├── App.jsx                # Storage shim (localStorage)
│   ├── main.jsx               # Entry point
│   └── index.css              # Tailwind styles
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

After build:
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── favicon.svg
```

---

## Step 1: Configure SSO Integration

**Before building**, edit `src/ITISCommandBoard.jsx` to connect to your SSO.

Find this section (around line 57):

```javascript
// ============================================================
// SSO INTEGRATION POINT - Replace this block with your SSO
// ============================================================
```

### Option A: Google Workspace SSO

If using Google Workspace with a login page that sets user info:

```javascript
// Your SSO login callback should set this before redirecting to the app
// Example: After Google OAuth, your callback page does:
// window.ssoUser = { email: googleUser.getBasicProfile().getEmail() };

const ssoEmail = window.ssoUser?.email;

if (!ssoEmail) {
  // Redirect to login
  window.location.href = 'https://your-sso-login-page.polywood.com';
  return;
}
```

### Option B: Azure AD / Okta with MSAL

```javascript
// If using MSAL or similar library
import { msalInstance } from './authConfig'; // Your MSAL config

const account = msalInstance.getActiveAccount();
const ssoEmail = account?.username;

if (!ssoEmail) {
  msalInstance.loginRedirect();
  return;
}
```

### Option C: Reverse Proxy Auth (Recommended for Internal)

If using a reverse proxy that handles auth (OAuth2 Proxy, Authelia, Keycloak Gatekeeper):

1. Create a small API endpoint that reads the auth header:

```javascript
// backend/server.js (Node.js example)
const express = require('express');
const app = express();

app.get('/api/auth/me', (req, res) => {
  // Header name depends on your proxy config
  const email = req.headers['x-forwarded-user'] || 
                req.headers['x-auth-request-email'] ||
                req.headers['remote-user'];
  
  if (email) {
    res.json({ email });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

app.listen(3001);
```

2. Update the SSO block in ITISCommandBoard.jsx:

```javascript
try {
  const authResponse = await fetch('/api/auth/me');
  if (!authResponse.ok) {
    setCurrentUser({ unauthorized: true, email: 'Not authenticated' });
    return;
  }
  const ssoData = await authResponse.json();
  const ssoEmail = ssoData.email;
  
  // ... rest of user lookup logic
} catch (e) {
  setCurrentUser({ unauthorized: true, email: 'Auth error' });
}
```

### Option D: Windows Integrated Auth (IIS)

If using IIS with Windows Authentication:

```javascript
// IIS sets the REMOTE_USER server variable
// You'll need a small backend endpoint to expose this

const authResponse = await fetch('/api/auth/me');
const ssoData = await authResponse.json();
// ssoData.email will be DOMAIN\username - you may need to map this
const ssoEmail = ssoData.email.split('\\')[1] + '@polywood.com';
```

---

## Step 2: Set Default Admin

Edit `src/ITISCommandBoard.jsx` around line 50:

```javascript
const defaultUsers = [
  { 
    id: 1, 
    email: 'kelly.bello@polywood.com',  // <-- Your first admin
    name: 'Kelly Bello', 
    role: 'admin', 
    department: 'IT/IS', 
    active: true 
  }
];
```

---

## Step 3: Build the Application

```bash
npm install
npm run build
```

This creates the `dist/` folder with production-ready files.

---

## Step 4: Deploy to Web Server

### Option 1: Nginx (Linux)

1. Copy dist/ to web server:
```bash
sudo mkdir -p /var/www/itis-board
sudo cp -r dist/* /var/www/itis-board/
sudo chown -R www-data:www-data /var/www/itis-board
```

2. Create Nginx config `/etc/nginx/sites-available/itis-board`:
```nginx
server {
    listen 80;
    server_name itis-board.polywood.internal;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name itis-board.polywood.internal;
    
    # SSL certificates
    ssl_certificate /etc/ssl/certs/polywood-internal.crt;
    ssl_certificate_key /etc/ssl/private/polywood-internal.key;
    
    root /var/www/itis-board;
    index index.html;
    
    # SPA routing - all routes serve index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # If using reverse proxy auth, proxy /api to backend
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_set_header X-Forwarded-User $remote_user;
    }
}
```

3. Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/itis-board /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Option 2: IIS (Windows)

1. Create new IIS site pointing to dist/ folder

2. Add `web.config` to dist/:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="SPA Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/index.html" />
        </rule>
      </rules>
    </rewrite>
    <staticContent>
      <mimeMap fileExtension=".json" mimeType="application/json" />
    </staticContent>
  </system.webServer>
</configuration>
```

3. Enable Windows Authentication in IIS if using that method

### Option 3: Docker

1. Create `Dockerfile` in project root:
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. Create `nginx.conf`:
```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

3. Build and run:
```bash
docker build -t itis-command-board .
docker run -d -p 80:80 --name itis-board itis-command-board
```

---

## Step 5: DNS Configuration

Add internal DNS entry:
```
itis-board.polywood.internal  ->  [web server IP]
```

Or add to hosts file for testing:
```
192.168.x.x  itis-board.polywood.internal
```

---

## Data Storage Options

### Default: Browser localStorage

The app uses localStorage by default. This means:
- Data persists per browser/device
- Data is NOT shared between users
- Each user sees their own view of schedules, incidents, etc.

**This is fine for a single-user dashboard** but problematic if multiple people need to see the same data.

### Recommended: Shared Backend Database

For shared data across all users, replace the storage shim in `src/App.jsx`:

```javascript
// Replace localStorage shim with API calls
window.storage = {
  async get(key) {
    const response = await fetch(`/api/storage/${key}`);
    if (response.ok) {
      const data = await response.json();
      return { value: JSON.stringify(data) };
    }
    return null;
  },
  
  async set(key, value) {
    await fetch(`/api/storage/${key}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: value
    });
    return { key, value };
  },
  
  async delete(key) {
    await fetch(`/api/storage/${key}`, { method: 'DELETE' });
    return { key, deleted: true };
  },
  
  async list(prefix = '') {
    const response = await fetch(`/api/storage?prefix=${prefix}`);
    const keys = await response.json();
    return { keys, prefix };
  }
};
```

Backend example (Node.js + SQLite):
```javascript
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('itis-board.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS storage (
    key TEXT PRIMARY KEY,
    value TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(express.json());

app.get('/api/storage/:key', (req, res) => {
  const row = db.prepare('SELECT value FROM storage WHERE key = ?').get(req.params.key);
  if (row) {
    res.json(JSON.parse(row.value));
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.put('/api/storage/:key', (req, res) => {
  const value = JSON.stringify(req.body);
  db.prepare(`
    INSERT INTO storage (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = ?, updated_at = CURRENT_TIMESTAMP
  `).run(req.params.key, value, value);
  res.json({ success: true });
});

app.delete('/api/storage/:key', (req, res) => {
  db.prepare('DELETE FROM storage WHERE key = ?').run(req.params.key);
  res.json({ success: true });
});

app.get('/api/storage', (req, res) => {
  const prefix = req.query.prefix || '';
  const rows = db.prepare('SELECT key FROM storage WHERE key LIKE ?').all(prefix + '%');
  res.json(rows.map(r => r.key));
});

app.listen(3001);
```

---

## Post-Deployment Setup

1. **First Login**
   - Access the app with your admin account (the email you configured)
   - You'll land on the SITREP dashboard

2. **Add Users (Admin Console)**
   - Click ADMIN tab
   - Add IT/IS team members with Ops role
   - Add stakeholders (Manufacturing managers, etc.) with Stakeholder role

3. **Configure IC Schedule**
   - Go to DUTY ROSTER tab
   - Set up IC rotation for the month

4. **Configure On-Call**
   - Add on-call schedules for each team

5. **Add Planned Work**
   - Go to OPS CALENDAR tab
   - Add any upcoming maintenance windows

6. **Update Quick Links**
   - Edit the code to point to your actual Jira, OpsGenie, NetData URLs
   - Search for "Quick Links" in ITISCommandBoard.jsx

---

## Customization Checklist

Before deploying, update these in `src/ITISCommandBoard.jsx`:

| Item | Location | Action |
|------|----------|--------|
| Default admin email | Line ~50 | Change `admin@polywood.com` |
| SSO integration | Line ~57-80 | Replace with your SSO |
| Quick links URLs | ~Line 524 | Update Jira, OpsGenie, etc. |
| Google Chat spaces | ~Line 693 | Update space names |
| External contacts | ~Line 800 | Update NOC/vendor numbers |

---

## Troubleshooting

### "Not authenticated" error
- SSO is not providing email
- Check browser console for errors
- Verify SSO callback is setting the user

### Blank page
- Check browser console for JavaScript errors
- Verify all assets loaded (Network tab)
- Check web server SPA routing config

### Data not persisting
- localStorage may be disabled
- Check browser console for storage errors
- If using shared backend, check API connectivity

### 404 on refresh
- SPA routing not configured
- All routes need to serve index.html
- Check web server config

---

## Storage Keys Reference

| Key | Contents |
|-----|----------|
| `itis-users` | User accounts and roles |
| `itis-teams` | Team definitions and members |
| `itis-oncall` | On-call schedules |
| `itis-ic` | IC (Incident Commander) schedule |
| `itis-planned` | Planned work items |
| `itis-incidents` | Active and resolved incidents |
| `itis-aars` | After Action Reviews |
| `itis-handoff` | Shift handoff notes |

---

## Security Considerations

1. **Always use HTTPS** in production
2. **SSO is the only authentication** - the app trusts the SSO-provided email
3. **Role-based access** is enforced client-side - sensitive operations should have backend validation if using shared storage
4. **localStorage data** is accessible to any JavaScript on the page - use shared backend for sensitive data

---

## Support

Contact IT/IS team for deployment assistance.
