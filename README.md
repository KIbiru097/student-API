# 🏥 Hospital Appointment System

A full-stack Server-Side Rendered (SSR) web application built with **Node.js + Express + EJS + PostgreSQL** for managing hospital appointments.

## 📋 Table of Contents
- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Security Features](#security-features)
- [Group Members](#group-members)
- [License](#license)

## ✨ Features

### Patient Features
- ✅ Register account with detailed profile
- ✅ Login/Logout with session management
- ✅ Forgot/Reset Password
- ✅ View and update profile
- ✅ Search doctors by name/specialization
- ✅ Book appointments with preferred doctors
- ✅ View appointment history
- ✅ Cancel pending appointments
- ✅ Receive appointment status updates

### Doctor Features
- ✅ Login/Logout
- ✅ View and update profile
- ✅ View all appointments
- ✅ Approve/Reject appointments
- ✅ Mark appointments as completed
- ✅ View patient information

### Admin Features
- ✅ Login/Logout
- ✅ Dashboard with analytics
- ✅ Manage doctors (Add, Edit, Delete)
- ✅ Manage patients (View, Edit, Delete)
- ✅ Manage all appointments
- ✅ Filter appointments by status, doctor, patient
- ✅ Generate reports (via dashboard stats)

## 🛠 Technologies

- **Backend**: Node.js, Express.js
- **Frontend**: EJS (Embedded JavaScript), Tailwind CSS
- **Database**: PostgreSQL
- **Security**: Helmet, express-rate-limit, bcrypt, express-validator, express-session
- **Other**: connect-flash, connect-pg-simple (session store)

## 🚀 Installation

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd hospital-appointment-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
```bash
cp .env.example .env
```
Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospital_db
DB_USER=postgres
DB_PASSWORD=your_password
SESSION_SECRET=your_super_secret_key_here
JWT_SECRET=your_jwt_secret_here
PORT=5000
NODE_ENV=development
```

### Step 4: Initialize Database
```bash
npm run init-db
```

### Step 5: Start the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:5000`

### Default Admin Credentials
- **Email**: admin@hospital.com
- **Password**: admin123
> ⚠️ Change the default admin password after first login!

## 🗄 Database Setup

The database schema includes:
- `users` - Authentication and role management
- `patients` - Patient profiles
- `doctors` - Doctor profiles
- `appointments` - Appointment records
- `password_resets` - Password reset tokens
- `user_sessions` - Session storage (auto-created)

## 📁 Project Structure

```
hospital-appointment-system/
├── app.js                    # Main application entry
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── SECURITY.md               # Security documentation
│
├── config/
│   └── db.js                 # Database configuration
│
├── controllers/
│   ├── authController.js     # Authentication (login, register, password reset)
│   ├── patientController.js  # Patient operations
│   ├── doctorController.js   # Doctor operations
│   ├── adminController.js    # Admin operations
│   └── mainController.js     # Public pages
│
├── middleware/
│   ├── security.js           # Security middleware (Helmet, rate limiting, validation)
│   ├── authMiddleware.js     # Authentication & authorization
│   └── logger.js             # Request logging & attack detection
│
├── models/
│   ├── UserModel.js          # User operations
│   ├── PatientModel.js       # Patient operations
│   ├── DoctorModel.js        # Doctor operations
│   ├── AppointmentModel.js   # Appointment operations
│   └── PasswordResetModel.js # Password reset operations
│
├── routes/
│   ├── authRoutes.js         # Authentication routes
│   ├── patientRoutes.js      # Patient routes
│   ├── doctorRoutes.js       # Doctor routes
│   ├── adminRoutes.js        # Admin routes
│   └── mainRoutes.js         # Public routes
│
├── views/                    # EJS templates
│   ├── partials/             # Reusable components (header, nav, sidebar, footer)
│   ├── auth/                 # Login, Register, Forgot/Reset Password
│   ├── patient/              # Dashboard, Profile, Search, Book, Appointments
│   ├── doctor/               # Dashboard, Profile, Appointments, Patient Info
│   ├── admin/                # Dashboard, Doctors, Patients, Appointments
│   ├── home.ejs              # Homepage
│   ├── about.ejs             # About page
│   ├── contact.ejs           # Contact page
│   └── error.ejs             # Error page
│
├── public/                   # Static assets (CSS, JS, images)
│
└── scripts/
    └── initDatabase.js       # Database initialization script
```

## 🔒 Security Features

See [SECURITY.md](SECURITY.md) for detailed security documentation.

**Key Security Measures:**
- **SQL Injection Prevention**: All database queries use parameterized queries
- **XSS Protection**: Helmet CSP headers, input sanitization, output escaping
- **DDoS Prevention**: Rate limiting on all routes (general, auth, API)
- **SSRF Prevention**: URL validation middleware blocks internal requests
- **Password Security**: bcrypt hashing with 12 rounds, strong password requirements
- **Session Security**: PostgreSQL-backed sessions, httpOnly cookies, SameSite strict
- **CSRF Protection**: SameSite cookie policy, session-based authentication
- **Input Validation**: express-validator for all form inputs
- **Security Headers**: Helmet with CSP, HSTS, X-Frame-Options, X-Content-Type-Options
- **Request Logging**: Attack pattern detection and logging

## 👥 Group Members

| Name | Role | Contributions |
|------|------|---------------|
| **Kibruyesfa** | Project Lead | Database setup, Patient/Doctor controllers, Public pages, Project architecture |
| **Nebyu** | Security Lead | Security middleware (Helmet, rate limiting, XSS, SSRF), Admin controller, Routes |
| **Tewobstya** | Database Lead | All models (User, Patient, Doctor, Appointment, PasswordReset), Routes, Patient views |
| **Wengel** | UI/UX Lead | EJS partials, app.js configuration, Doctor views, Frontend design |
| **Yihune** | Testing Lead | Authentication controller, Authentication views, Admin views, Testing & validation |

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ by the MediCare Team
