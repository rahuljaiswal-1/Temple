# Deployment Guide

## Prerequisites
- Node.js 18+
- MongoDB Atlas account or MongoDB server
- Razorpay account (production keys)
- Domain name (optional)
- Server (VPS, AWS, DigitalOcean, etc.)

## Backend Deployment

### 1. Environment Setup
Create `.env` file with production values:
```
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/temple-booking
JWT_SECRET=your_secure_random_string
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your_live_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
FRONTEND_URL=https://yourdomain.com
```

### 2. Build & Start
```bash
cd backend
npm install --production
npm start
```

### 3. Process Manager (PM2)
```bash
npm install -g pm2
pm2 start server.js --name temple-backend
pm2 startup
pm2 save
```

## Frontend Deployment

### 1. Environment Setup
Create `.env.production`:
```
VITE_API_URL=https://api.yourdomain.com
VITE_RAZORPAY_KEY_ID=rzp_live_xxxxx
```

### 2. Build
```bash
cd frontend
npm install
npm run build
```

### 3. Deploy to Netlify/Vercel
```bash
# Netlify
netlify deploy --prod --dir=dist

# Vercel
vercel --prod
```

## Nginx Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/temple-booking/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## Razorpay Webhook Setup
1. Login to Razorpay Dashboard
2. Go to Settings > Webhooks
3. Add webhook URL: `https://yourdomain.com/api/webhooks/razorpay`
4. Select events: payment.captured, payment.failed
5. Copy webhook secret to .env

## MongoDB Backup
```bash
# Daily backup cron job
0 2 * * * mongodump --uri="mongodb+srv://..." --out=/backups/$(date +\%Y\%m\%d)
```

## Monitoring
- Use PM2 monitoring: `pm2 monit`
- Setup error logging with services like Sentry
- Monitor server resources

## Security Checklist
- [ ] Enable HTTPS
- [ ] Set secure JWT_SECRET
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Setup firewall rules
- [ ] Regular security updates
- [ ] Database access restrictions
- [ ] Webhook signature verification
