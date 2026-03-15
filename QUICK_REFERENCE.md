# Quick Reference Guide

## 🚀 Quick Start Commands

### Start Both Servers (Windows)
```bash
# Double-click start.bat in project root
# OR run in terminal:
start.bat
```

### Start Both Servers (Linux/Mac)
```bash
chmod +x start.sh
./start.sh
```

### Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 🔑 Test Credentials

Use these for testing:

**Account 1:**
- Email: john@example.com
- Password: password123

**Account 2:**
- Email: jane@example.com
- Password: password123

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 📡 API Endpoints

### Auth (No Token Required)
```
POST http://localhost:5000/api/auth/signup
POST http://localhost:5000/api/auth/login
```

### Account (Token Required)
```
GET  http://localhost:5000/api/account/balance
GET  http://localhost:5000/api/account/statement
POST http://localhost:5000/api/account/transfer
GET  http://localhost:5000/api/account/users
```

**Header Format:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 💰 Default Values

- Initial balance on signup: **₹10,000**
- Minimum transfer: **₹1**
- Maximum transfer: **Current balance**

## 🔍 Common Issues

### "Cannot connect to backend"
```bash
# Check if backend is running
cd backend
npm run dev
```

### "Invalid token"
```javascript
// Clear localStorage in browser console
localStorage.clear();
location.reload();
```

### "Port already in use"
```bash
# Windows - Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Linux/Mac - Kill process on port
lsof -ti:5000 | xargs kill -9
```

## 📝 Environment Variables

Create `backend/.env` with:
```env
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
JWT_SECRET=change_this_secret
```

## 🗄️ Database Setup

Run this SQL in Supabase SQL Editor:
```sql
-- Copy contents from backend/database-schema.sql
```

## 🧪 Quick Test Flow

1. **Start servers** → Run `start.bat` or `./start.sh`
2. **Open browser** → Go to http://localhost:3000
3. **Create Account 1** → Signup as John (john@example.com)
4. **Create Account 2** → Logout, Signup as Jane (jane@example.com)
5. **Transfer money** → Login as John, send ₹5000 to jane@example.com
6. **Verify** → Check statement, logout
7. **Check receiver** → Login as Jane, verify balance is ₹15,000

## 🎨 UI Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | User authentication |
| Signup | `/signup` | Create new account |
| Dashboard | `/dashboard` | View balance & actions |
| Send Money | `/send-money` | Transfer funds |
| Statement | `/statement` | Transaction history |

## 🛠️ Tech Stack Quick Ref

**Frontend:**
- React 18 + Vite
- React Router DOM
- Context API
- Axios

**Backend:**
- Node.js + Express
- Supabase (PostgreSQL)
- JWT + bcrypt

## 📦 Package Managers

```bash
# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd frontend && npm install

# Install both
npm install --prefix backend && npm install --prefix frontend
```

## 🔒 Security Checklist

- [x] Passwords hashed with bcrypt
- [x] JWT tokens expire after 7 days
- [x] Protected routes require valid token
- [x] Input validation on frontend and backend
- [x] CORS configured
- [x] Environment variables for secrets
- [x] SQL injection prevention (parameterized queries)

## 📊 File Locations

```
Project Root: account-management-system/
├── Backend config: backend/.env
├── Database schema: backend/database-schema.sql
├── Frontend pages: frontend/src/pages/
├── Backend routes: backend/routes/
└── Documentation: README.md, SETUP.md
```

## ⌨️ VS Code Extensions Recommended

- ESLint
- Prettier
- Thunder Client (API testing)
- GitLens
- Auto Rename Tag

## 🌟 Sample API Requests

### Signup Request (using curl)
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login Request
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Balance (with token)
```bash
curl http://localhost:5000/api/account/balance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🎯 Success Indicators

✅ Backend starts without errors
✅ Frontend loads at http://localhost:3000
✅ Can create new accounts
✅ Login works and persists after refresh
✅ Balance shows ₹10,000 for new accounts
✅ Can transfer money between accounts
✅ Transactions appear in statement
✅ Credit shown in green, debit in red
✅ Logout clears session
✅ Protected routes redirect to login when not authenticated

## 📞 Need Help?

1. **Setup issues?** → See SETUP.md
2. **Testing help?** → See TESTING.md
3. **General info?** → See README.md
4. **Architecture details?** → See PROJECT_SUMMARY.md

---

**Quick Reference - Your Go-To Guide!** 🚀
