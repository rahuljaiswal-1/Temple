# Temple & Ashram Booking System

Multi-temple booking and payment management system with Razorpay integration.

## Features
- Multi-temple/ashram management (Shiv, Hanuman, Mataji, Sheepnadi, Moni Baba Ashram)
- Event creation and recurring events
- Booking slot management
- Razorpay payment integration (UPI, Cards, NetBanking)
- Webhook handling with signature verification
- SMS/Email notifications
- PDF receipts generation
- Admin dashboard with reconciliation
- Food count management for Saturday bhajan
- Chaturmas stay request approvals
- Donation page
- CSV export reports
- Role-based authentication
- Multilingual (Hindi primary, English)

## Tech Stack
- Frontend: React 18 + Vite + Tailwind CSS + i18next
- Backend: Node.js + Express
- Database: MongoDB
- Payment: Razorpay
- Auth: JWT
- Notifications: Nodemailer, Twilio

## Quick Start

See **QUICKSTART.md** for detailed setup instructions.

### Prerequisites
- Node.js 18+
- MongoDB
- Razorpay account (test/live keys)

### Installation
```bash
npm run install-all
cd backend && node scripts/seedTemples.js && node scripts/createAdmin.js
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000

Default admin: admin@temple.com / admin123

## Documentation
- **QUICKSTART.md** - Setup and installation guide
- **PROJECT_STRUCTURE.md** - Project architecture and file structure
- **DEPLOYMENT.md** - Production deployment instructions
- **USER_MANUAL.md** - User and admin guide

## Project Overview

This is a complete temple and ashram booking system with:
- 5 temples/ashrams (Shiv, Hanuman, Mataji, Sheepnadi, Moni Baba)
- Event management with recurring events
- Razorpay payment integration with webhook handling
- Admin dashboard with reports and reconciliation
- Multilingual support (Hindi primary, English)
- Mobile-responsive design
- Role-based access control
- SMS/Email notifications
- PDF receipts and CSV exports
