# Account Management System 💳

A full-stack web application for managing accounts and transferring money between users. Built with React, Node.js, Express, and Supabase.

![Account Management System](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![Database](https://img.shields.io/badge/Database-Supabase-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🌟 Features

### User Authentication
- ✅ Secure signup and login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes and API endpoints
- ✅ Initial balance of ₹10,000 on signup

### Account Dashboard
- ✅ Real-time balance display
- ✅ Quick access to send money
- ✅ Transaction history overview
- ✅ Responsive design

### Money Transfer
- ✅ Instant money transfer to registered users
- ✅ Balance validation before transfer
- ✅ Quick recipient selection
- ✅ Real-time transaction updates

### Account Statement
- ✅ Detailed transaction history
- ✅ Color-coded transactions (Green: Credit, Red: Debit)
- ✅ Transaction summary with totals
- ✅ Date and time stamps

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router DOM** - Routing
- **Context API** - State management
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Supabase** - PostgreSQL database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
account-management-system/
├── backend/
│   ├── config/
│   │   └── supabaseClient.js      # Supabase configuration
│   ├── controllers/
│   │   ├── authController.js       # Auth logic (signup/login)
│   │   └── accountController.js    # Account operations
│   ├── middlewares/
│   │   └── authMiddleware.js       # JWT verification
│   ├── routes/
│   │   ├── authRoutes.js           # Auth endpoints
│   │   └── accountRoutes.js        # Account endpoints
│   ├── utils/
│   │   └── generateToken.js        # JWT token generation
│   ├── .env                        # Environment variables
│   ├── .env.example                # Environment template
│   ├── database-schema.sql         # Database schema
│   ├── package.json                # Dependencies
│   └── server.js                   # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx          # Navigation bar
    │   │   └── ProtectedRoute.jsx  # Route protection
    │   ├── context/
    │   │   ├── AuthContext.jsx     # Auth state management
    │   │   └── api.js              # Axios instance
    │   ├── pages/
    │   │   ├── Login.jsx           # Login page
    │   │   ├── Signup.jsx          # Signup page
    │   │   ├── Dashboard.jsx       # Main dashboard
    │   │   ├── SendMoney.jsx       # Transfer page
    │   │   └── Statement.jsx       # Transaction history
    │   ├── App.jsx                 # Main component
    │   ├── main.jsx                # Entry point
    │   └── index.css               # Global styles
    ├── index.html                  # HTML template
    ├── package.json                # Dependencies
    └── vite.config.js              # Vite configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm
- Supabase account

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/account-management-system.git
cd account-management-system
```

### 2. Set Up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings → API
3. Run the SQL from `backend/database-schema.sql` in Supabase SQL Editor

### 3. Configure Backend
```bash
cd backend
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```env
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

Install dependencies and start:
```bash
npm install
npm run dev
```

### 4. Configure Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

### 5. Access the Application
Open your browser and go to: **http://localhost:3000**

#### Quick Start (Windows)
Double-click `start.bat` in the project root to start both servers automatically.

#### Quick Start (Linux/Mac)
Run `./start.sh` from the project root to start both servers.

## 📖 Usage Guide

### Creating Accounts
1. Click "Sign Up" on the login page
2. Fill in your name, email, and password
3. You'll receive ₹10,000 as initial balance
4. Create at least 2 accounts to test transfers

### Transferring Money
1. Login to your account
2. Navigate to "Send Money"
3. Enter recipient's email or select from quick recipients
4. Enter amount and confirm transfer
5. View transaction in "Statement"

### Testing the System
1. Create User A account (gets ₹10,000)
2. Logout and create User B account (gets ₹10,000)
3. Login as User A
4. Send ₹5,000 to User B's email
5. Check User A's statement (shows debit)
6. Logout and login as User B
7. Check User B's statement (shows credit)

## 🔐 API Endpoints

### Authentication Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create new user |
| POST | `/api/auth/login` | Login user |

### Account Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/account/balance` | Get current balance |
| GET | `/api/account/statement` | Get transaction history |
| POST | `/api/account/transfer` | Transfer money |
| GET | `/api/account/users` | Get all users |

**Authentication Header:**
```
Authorization: Bearer <your-jwt-token>
```

## 🗄️ Database Schema

### Users Table
- `id` (UUID, primary key)
- `name` (TEXT)
- `email` (TEXT, unique)
- `password` (TEXT, hashed)
- `balance` (NUMERIC, default: 10000)
- `created_at` (TIMESTAMP)

### Transactions Table
- `id` (UUID, primary key)
- `sender_id` (UUID, foreign key)
- `receiver_id` (UUID, foreign key)
- `amount` (NUMERIC)
- `transaction_type` (TEXT: 'credit' or 'debit')
- `created_at` (TIMESTAMP)

## ✨ Key Features Explained

### Security
- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens expire after 7 days
- Protected routes require valid token
- Input validation on both frontend and backend

### Transaction Logic
When money is transferred:
1. Sender's balance is verified
2. Amount deducted from sender (debit entry)
3. Amount added to receiver (credit entry)
4. Two transaction records created
5. Balances updated atomically

### UI/UX Features
- Responsive design for all devices
- Real-time balance updates
- Loading states and error handling
- Color-coded transactions
- Quick recipient selection
- Transaction summary dashboard

## 🎨 Screenshots

### Dashboard
Shows current balance with quick action cards

### Send Money
Transfer form with recipient selection

### Account Statement
Transaction history with color coding

## 🔧 Development

### Running in Production

**Backend:**
```bash
cd backend
npm install
NODE_ENV=production npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm run build
npm run preview
```

### Environment Variables

**Backend (.env):**
- `PORT` - Server port (default: 5000)
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_ANON_KEY` - Supabase anon key
- `JWT_SECRET` - Secret for JWT tokens

## 🐛 Troubleshooting

See [SETUP.md](SETUP.md) for detailed troubleshooting guide.

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ using React, Node.js, and Supabase

## 🙏 Acknowledgments

- React team for the amazing library
- Supabase for the database platform
- Express.js community

---

**Happy Coding!** 🚀
