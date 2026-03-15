# Account Management System - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm (comes with Node.js)
- Git
- A Supabase account (https://supabase.com)

## Step 1: Set Up Supabase Database

1. **Create a Supabase Project**
   - Go to https://supabase.com
   - Sign up or log in
   - Click "New Project"
   - Fill in project details and create

2. **Get Your Supabase Credentials**
   - In your Supabase dashboard, go to Settings → API
   - Copy the following:
     - Project URL
     - anon/public key

3. **Set Up Database Tables**
   - In your Supabase dashboard, go to SQL Editor
   - Copy the contents of `backend/database-schema.sql`
   - Paste and run it in the SQL Editor
   - This will create the `users` and `transactions` tables

## Step 2: Configure Backend

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Create .env File**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```

3. **Update .env File**
   Open `.env` and fill in your credentials:
   ```env
   PORT=5000
   SUPABASE_URL=your_supabase_project_url_here
   SUPABASE_ANON_KEY=your_supabase_anon_key_here
   JWT_SECRET=your_super_secret_jwt_key_change_this
   ```

4. **Install Dependencies**
   ```bash
   npm install
   ```

5. **Start Backend Server**
   ```bash
   npm run dev
   ```
   
   The server should start on http://localhost:5000

## Step 3: Configure Frontend

1. **Open a New Terminal** and navigate to frontend directory
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   The frontend should start on http://localhost:3000

## Step 4: Test the Application

1. **Open Your Browser**
   - Go to http://localhost:3000

2. **Create Accounts**
   - Click "Sign Up"
   - Create your first account (e.g., User 1)
   - You'll receive ₹10,000 as initial balance
   - Logout and create another account (e.g., User 2)

3. **Test Money Transfer**
   - Login to User 1 account
   - Go to "Send Money"
   - Enter User 2's email
   - Transfer some money
   - Check the transaction in "Statement"

4. **Verify Receiver Side**
   - Logout from User 1
   - Login to User 2
   - Check balance - it should reflect the received amount
   - View statement to see the credit transaction

## Features Implemented

### ✅ User Authentication
- Sign Up with name, email, password
- Login with email and password
- JWT token-based authentication
- Protected routes
- Initial balance of ₹10,000

### ✅ Account Dashboard
- View current balance
- Quick actions for transfers
- Navigate to different sections

### ✅ Send Money
- Transfer money to registered users
- Real-time balance validation
- Quick recipient selection
- Transaction confirmation

### ✅ Account Statement
- View all transactions (credit/debit)
- Color-coded transactions (Green for credit, Red for debit)
- Transaction summary
- Date and time stamps

## Project Structure

```
account-management-system/
├── backend/
│   ├── config/
│   │   └── supabaseClient.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── accountController.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── accountRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env
│   ├── .env.example
│   ├── database-schema.sql
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.css
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── api.js
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── SendMoney.jsx
    │   │   ├── Statement.jsx
    │   │   └── *.css
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user

### Account (Protected Routes)
- `GET /api/account/balance` - Get current balance
- `GET /api/account/statement` - Get transaction history
- `POST /api/account/transfer` - Transfer money
- `GET /api/account/users` - Get all users (for recipients list)

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation
- CORS enabled
- Environment variables for sensitive data

## Troubleshooting

### Backend Issues

**Error: Missing Supabase configuration**
- Make sure your `.env` file exists in the backend folder
- Verify SUPABASE_URL and SUPABASE_ANON_KEY are correct

**Error: Cannot connect to database**
- Check your Supabase project is active
- Verify database tables were created using the SQL schema

**Port 5000 already in use**
- Change PORT in `.env` file
- Update frontend proxy in `vite.config.js` if needed

### Frontend Issues

**Cannot connect to backend**
- Ensure backend is running on port 5000
- Check console for CORS errors
- Verify API URL in `src/context/api.js`

**Login/Signup not working**
- Check network tab in browser DevTools
- Verify backend is running
- Check if Supabase credentials are correct

## Testing Tips

1. **Create Multiple Test Accounts**
   - Use different email addresses
   - Test with at least 2-3 accounts

2. **Test Edge Cases**
   - Try sending more than your balance
   - Try sending to yourself (should fail)
   - Try sending to non-existent email
   - Test with zero or negative amounts

3. **Check Data Persistence**
   - Refresh the page after transactions
   - Logout and login again
   - Verify balances remain consistent

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use strong JWT_SECRET
3. Deploy to services like Railway, Render, or Heroku
4. Set environment variables on hosting platform

### Frontend
1. Build for production: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update API URL to production backend URL

## Technologies Used

### Backend
- Node.js
- Express.js
- Supabase (PostgreSQL)
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios
- Context API for state management
- Vite for build tooling

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review error messages in console
3. Verify all environment variables are set correctly
4. Ensure database schema was properly created

Happy Coding! 🚀
