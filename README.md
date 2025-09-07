# 🏫 School Payment Dashboard

A comprehensive school payment management system built with modern web technologies. This application allows schools to manage student payments, track transactions, and handle payment processing efficiently.

## 🚀 Live Demo

- **Frontend Application**: [https://school-payment-dashboard.netlify.app](https://school-payment-dashboard.netlify.app)
- **GitHub Repository**: [https://github.com/yourusername/school-payment-dashboard](https://github.com/yourusername/school-payment-dashboard)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [Page Documentation](#page-documentation)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

## ✨ Features

### 🎯 Core Features
- **User Authentication** - Secure login/register system with JWT tokens
- **Dashboard Overview** - Real-time payment statistics and recent transactions
- **Transaction Management** - Complete transaction listing with search and filters
- **Payment Processing** - Create and process school fee payments
- **Transaction Status Tracking** - Real-time payment status updates
- **Webhook Integration** - Automated payment status updates from payment gateway

### 🎨 UI/UX Features
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Mode** - Toggle between dark and light themes
- **Professional Interface** - Clean, modern design following best practices
- **Real-time Updates** - Live transaction status updates
- **Interactive Tables** - Sortable, searchable, and filterable data tables

### 🔐 Security Features
- **JWT Authentication** - Secure token-based authentication
- **Password Encryption** - Bcrypt password hashing
- **Role-based Access** - Different access levels for users
- **Input Validation** - Comprehensive form validation and sanitization

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Router** - Client-side routing for SPA navigation
- **TanStack Query** - Powerful data fetching and state management
- **React Hook Form** - Performant forms with easy validation

### Backend
- **NestJS** - Progressive Node.js framework built with TypeScript
- **MongoDB Atlas** - Cloud-hosted NoSQL database
- **Mongoose** - MongoDB object modeling for Node.js
- **Passport JWT** - Authentication middleware for Node.js
- **Bcrypt** - Password hashing library
- **Class Validator** - Decorator-based validation library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git**
- **MongoDB Atlas account** (for database)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/school-payment-dashboard.git
cd school-payment-dashboard
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your MongoDB Atlas connection string
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_payment_db
# JWT_SECRET=your-super-secret-jwt-key
# PORT=3001

# Start the development server
npm run start:dev
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your API URL
# VITE_API_URL=http://localhost:3001/api

# Start the development server
npm run dev
```

## 📁 Project Structure

```
school-payment-dashboard/
├── backend/                    # NestJS Backend API
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   ├── payment/           # Payment processing
│   │   ├── transactions/      # Transaction management
│   │   ├── webhook/           # Webhook handling
│   │   ├── schemas/           # MongoDB schemas
│   │   └── main.ts           # Application entry point
│   ├── package.json
│   └── .env.example
├── frontend/                  # React Frontend Application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── contexts/         # React contexts
│   │   ├── services/         # API service functions
│   │   └── types/            # TypeScript type definitions
│   ├── package.json
│   └── .env.example
├── screenshots/               # Application screenshots
├── README.md
└── .gitignore
```

## 📖 Page Documentation

### 🏠 Dashboard (`/dashboard`)
**Purpose**: Main overview page showing payment statistics and recent transactions

**Features**:
- **Statistics Cards**: Total Revenue, Total Transactions, Pending Payments, Failed Payments
- **Recent Transactions Table**: Latest 5 transactions with quick view
- **Quick Actions**: Links to create payments and view all transactions

### 📋 Transactions List (`/transactions`)
**Purpose**: Comprehensive view of all transactions with advanced filtering

**Features**:
- **Advanced Search**: Search by Order ID, Student Name, Institute Name
- **Status Filtering**: Filter by Success, Pending, Failed status
- **Date Range Filtering**: Filter transactions by date range
- **Sortable Columns**: Sort by any column (Date, Amount, Status, etc.)
- **Pagination**: Navigate through large datasets
- **Export Functionality**: Export filtered results

### 💳 Create Payment (`/create-payment`)
**Purpose**: Form to create new payment orders for school fees

**Features**:
- **Multi-section Form**: Institute Details, Student Information, Parent Details, Payment Information
- **Form Validation**: Comprehensive validation for all required fields
- **Dynamic Calculations**: Auto-calculate total amounts with fees
- **Payment Methods**: Support for multiple payment methods

### 🔍 Transaction Status (`/transaction-status`)
**Purpose**: Quick lookup tool to check payment status by Order ID

**Features**:
- **Order ID Search**: Enter Order ID to get transaction details
- **Real-time Status**: Live status updates from payment gateway
- **Transaction Timeline**: View payment processing steps

## 🔌 API Documentation

### Authentication Endpoints
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
```

### Payment Endpoints
```
POST /api/payment/create-payment           # Create new payment
GET  /api/payment/status/:customOrderId    # Get payment status
```

### Transaction Endpoints
```
GET  /api/transactions                     # Get all transactions
GET  /api/transactions/school/:schoolId    # Get school transactions
```

### Webhook Endpoints
```
POST /api/webhook          # Payment gateway webhook
```

## 🌍 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_payment_db
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
PORT=3001
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=School Payment Dashboard
```

## 🚀 Deployment

### Frontend Deployment (Netlify)

1. **Build the application**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Add environment variables in Netlify dashboard

### Backend Deployment (Railway/Render)

1. **Prepare for deployment**:
   ```bash
   cd backend
   npm run build
   ```

2. **Deploy to Railway**:
   - Connect your GitHub repository to Railway
   - Set start command: `npm run start:prod`
   - Add environment variables in Railway dashboard

## 📸 Screenshots

### Dashboard Overview
![Dashboard](./screenshots/dashboard.png)
*Main dashboard showing payment statistics and recent transactions*

### Transactions List
![Transactions](./screenshots/transactions.png)
*Comprehensive transaction listing with filters and search*

### Create Payment
![Create Payment](./screenshots/create-payment.png)
*Payment creation form with multiple sections*

### Transaction Status
![Transaction Status](./screenshots/transaction-status.png)
*Transaction status lookup and tracking*

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- **Edviron** - For the assessment requirements and payment gateway integration
- **React Team** - For the amazing React framework
- **NestJS Team** - For the powerful backend framework
- **Tailwind CSS** - For the utility-first CSS framework

---

⭐ If you found this project helpful, please give it a star on GitHub!
