# Quick Start Guide

## Installation

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup Environment Variables

**Backend** - Create `backend/.env`:
```bash
cp backend/.env.example backend/.env
```
Edit with your values (MongoDB URI, Razorpay keys, etc.)

**Frontend** - Create `frontend/.env`:
```bash
cp frontend/.env.example frontend/.env
```
Add your Razorpay key ID

### 3. Setup Database

Start MongoDB, then seed initial data:
```bash
cd backend
node scripts/seedTemples.js
node scripts/createAdmin.js
```

Default admin credentials:
- Email: admin@temple.com
- Password: admin123

### 4. Start Development Servers

From root directory:
```bash
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Razorpay Setup

1. Create account at https://razorpay.com
2. Get test keys from Dashboard > Settings > API Keys
3. Add to backend/.env:
   - RAZORPAY_KEY_ID
   - RAZORPAY_KEY_SECRET
4. Add key ID to frontend/.env:
   - VITE_RAZORPAY_KEY_ID
5. Setup webhook (for production):
   - URL: https://yourdomain.com/api/webhooks/razorpay
   - Events: payment.captured, payment.failed
   - Copy webhook secret to RAZORPAY_WEBHOOK_SECRET

## Testing Payment Flow

1. Register a user account
2. Browse events
3. Book an event
4. Use Razorpay test cards:
   - Card: 4111 1111 1111 1111
   - CVV: Any 3 digits
   - Expiry: Any future date
   - OTP: 123456 (for test mode)

## Project Structure

```
temple-booking-system/
├── backend/
│   ├── config/         # Database, Razorpay config
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth, error handling
│   ├── utils/          # Helpers (PDF, notifications)
│   └── scripts/        # Seed scripts
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   ├── store/      # Zustand state management
│   │   └── utils/      # API client, helpers
│   └── public/
└── docs/               # Documentation
```

## Key Features Implemented

✅ Multi-temple management (5 temples/ashrams)
✅ Event CRUD with recurring events
✅ Booking system with slot management
✅ Razorpay payment integration
✅ Webhook handling with signature verification
✅ Role-based authentication (user, admin, super_admin)
✅ Admin dashboard with reports
✅ Food count for Saturday bhajan
✅ Chaturmas stay approval workflow
✅ Donation page
✅ CSV export
✅ Multilingual (Hindi/English)
✅ Mobile responsive UI
✅ Email/SMS notifications (configured)
✅ PDF receipt generation

## Next Steps

1. Configure email (Gmail SMTP) and SMS (Twilio)
2. Customize temple information
3. Add temple images
4. Create initial events
5. Test complete booking flow
6. Setup production deployment

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env

**Razorpay Payment Not Working:**
- Verify API keys are correct
- Check browser console for errors
- Ensure Razorpay script is loaded

**Port Already in Use:**
- Change PORT in backend/.env
- Update proxy in frontend/vite.config.js

## Support

For issues or questions, refer to:
- USER_MANUAL.md - User guide
- DEPLOYMENT.md - Production deployment
- README.md - Project overview
