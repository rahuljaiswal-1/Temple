# Project Structure

```
temple-booking-system/
│
├── backend/                          # Node.js + Express Backend
│   ├── config/
│   │   ├── db.js                    # MongoDB connection
│   │   └── razorpay.js              # Razorpay instance
│   │
│   ├── middleware/
│   │   ├── auth.js                  # JWT authentication & authorization
│   │   └── errorHandler.js          # Global error handler
│   │
│   ├── models/                      # MongoDB Schemas
│   │   ├── User.js                  # User model with roles
│   │   ├── Temple.js                # Temple/Ashram model
│   │   ├── Event.js                 # Event model with recurring support
│   │   ├── Booking.js               # Booking model
│   │   ├── Payment.js               # Payment tracking model
│   │   └── Donation.js              # Donation model
│   │
│   ├── routes/                      # API Routes
│   │   ├── auth.js                  # Login, register, me
│   │   ├── temples.js               # Temple CRUD
│   │   ├── events.js                # Event CRUD
│   │   ├── bookings.js              # Booking management
│   │   ├── payments.js              # Payment creation & verification
│   │   ├── donations.js             # Donation handling
│   │   ├── reports.js               # Reports & CSV export
│   │   └── webhooks.js              # Razorpay webhook handler
│   │
│   ├── utils/
│   │   ├── notifications.js         # Email & SMS helpers
│   │   └── pdfGenerator.js          # Receipt PDF generation
│   │
│   ├── scripts/
│   │   ├── seedTemples.js           # Seed 5 temples
│   │   └── createAdmin.js           # Create admin user
│   │
│   ├── .env.example                 # Environment variables template
│   ├── package.json
│   └── server.js                    # Express app entry point
│
├── frontend/                        # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx           # Main layout wrapper
│   │   │   ├── Navbar.jsx           # Navigation with language toggle
│   │   │   ├── Footer.jsx           # Footer component
│   │   │   └── ProtectedRoute.jsx   # Route guard
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Temples.jsx          # Temple listing
│   │   │   ├── Events.jsx           # Event listing with filters
│   │   │   ├── EventDetail.jsx      # Event detail & booking
│   │   │   ├── Bookings.jsx         # User bookings
│   │   │   ├── Donations.jsx        # Donation form
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Registration page
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx    # Admin dashboard
│   │   │       ├── Events.jsx       # Event management
│   │   │       ├── Bookings.jsx     # Booking approvals
│   │   │       └── Reports.jsx      # Reports & exports
│   │   │
│   │   ├── store/
│   │   │   └── authStore.js         # Zustand auth state
│   │   │
│   │   ├── utils/
│   │   │   └── api.js               # Axios instance with interceptors
│   │   │
│   │   ├── App.jsx                  # Main app with routes
│   │   ├── main.jsx                 # React entry point
│   │   ├── i18n.js                  # i18next configuration
│   │   └── index.css                # Tailwind CSS
│   │
│   ├── index.html                   # HTML template with Razorpay script
│   ├── vite.config.js               # Vite config with proxy
│   ├── tailwind.config.js           # Tailwind configuration
│   ├── postcss.config.js            # PostCSS config
│   ├── .env.example                 # Environment variables template
│   └── package.json
│
├── docs/                            # Documentation
│   ├── README.md                    # Project overview
│   ├── QUICKSTART.md                # Setup guide
│   ├── DEPLOYMENT.md                # Deployment instructions
│   ├── USER_MANUAL.md               # User & admin guide
│   └── PROJECT_STRUCTURE.md         # This file
│
├── .gitignore                       # Git ignore rules
└── package.json                     # Root package.json for scripts

```

## Key Technologies

### Backend
- **Express.js** - Web framework
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **Razorpay SDK** - Payment processing
- **Nodemailer** - Email notifications
- **Twilio** - SMS notifications
- **PDFKit** - PDF generation
- **csv-writer** - CSV exports

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **i18next** - Internationalization
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## API Endpoints

### Public
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/temples` - List temples
- `GET /api/events` - List events
- `POST /api/donations` - Create donation

### Protected (User)
- `GET /api/auth/me` - Get current user
- `GET /api/bookings` - User bookings
- `POST /api/bookings` - Create booking
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

### Protected (Admin)
- `POST /api/temples` - Create temple
- `POST /api/events` - Create event
- `PUT /api/bookings/:id/approve` - Approve booking
- `GET /api/reports/bookings` - Booking reports
- `GET /api/reports/payments` - Payment reports
- `POST /api/reports/export/bookings` - Export CSV

### Webhooks
- `POST /api/webhooks/razorpay` - Razorpay webhook

## Database Schema

### User
- name, email, phone, password (hashed)
- role: user | admin | super_admin
- templeAccess: [Temple IDs]
- isActive: boolean

### Temple
- name, nameHindi
- type: temple | ashram
- description, descriptionHindi
- address, phone, email, image
- settings: { allowBookings, maxBookingsPerSlot }

### Event
- temple: Temple ID
- title, titleHindi
- eventType: puja | bhajan | chaturmas | special
- date, startTime, endTime
- isRecurring, recurringPattern
- maxAttendees, currentAttendees
- price, foodCount, requiresApproval

### Booking
- user, event, temple
- bookingType: event | chaturmas_stay
- attendees, foodCount
- status: pending | confirmed | cancelled
- paymentStatus: pending | paid | failed
- approvalStatus: pending | approved | rejected

### Payment
- user, booking, donation, temple
- amount, currency
- razorpayOrderId, razorpayPaymentId
- status: created | captured | failed | refunded
- reconciled: boolean

### Donation
- user, temple
- donorName, email, phone
- amount, purpose
- isAnonymous: boolean
- paymentStatus: pending | paid | failed

## Features Checklist

✅ Multi-temple management (5 temples)
✅ Event CRUD with recurring events
✅ Booking system with slot management
✅ Razorpay integration (UPI, Cards, NetBanking)
✅ Webhook handling with signature verification
✅ Role-based authentication
✅ Admin dashboard
✅ Food count for Saturday bhajan
✅ Chaturmas stay approvals
✅ Donation page
✅ Reports and CSV exports
✅ Multilingual (Hindi/English)
✅ Mobile responsive UI
✅ Email/SMS notifications
✅ PDF receipts
✅ Payment reconciliation
