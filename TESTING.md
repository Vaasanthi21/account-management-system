# Testing Guide - Account Management System

## Quick Test Procedure

### Step 1: Start the Backend Server

Open a terminal and run:
```bash
cd backend
npm run dev
```

You should see: `Server is running on port 5000`

### Step 2: Start the Frontend

Open another terminal and run:
```bash
cd frontend
npm run dev
```

You should see: Local URL at `http://localhost:3000`

### Step 3: Create Test Accounts

#### Account 1 - Test User A
1. Open http://localhost:3000
2. Click "Sign Up" (if not automatically redirected)
3. Fill in:
   - **Name:** John Doe
   - **Email:** john@example.com
   - **Password:** password123
   - **Confirm Password:** password123
4. Click "Sign Up"
5. You should be redirected to Dashboard
6. Note the balance: ₹10,000.00
7. Click "Logout" in the navbar

#### Account 2 - Test User B
1. Click "Sign Up" again
2. Fill in:
   - **Name:** Jane Smith
   - **Email:** jane@example.com
   - **Password:** password123
   - **Confirm Password:** password123
3. Click "Sign Up"
4. You should be redirected to Dashboard
5. Note the balance: ₹10,000.00

### Step 4: Test Money Transfer

#### As John Doe (Sender)
1. Logout from Jane's account
2. Login with:
   - **Email:** john@example.com
   - **Password:** password123
3. On Dashboard, verify balance is ₹10,000.00
4. Click "Send Money" in navbar
5. In the form:
   - **Receiver Email:** jane@example.com
   - **Amount:** 5000
6. Click "Transfer Money"
7. You should see success message
8. Check that your new balance is ₹5,000.00
9. Click "Statement" in navbar
10. You should see a transaction:
    - **Type:** Debit (Red badge)
    - **Amount:** -₹5,000
    - **From:** John Doe
    - **To:** Jane Smith

#### As Jane Smith (Receiver)
1. Logout from John's account
2. Login with:
   - **Email:** jane@example.com
   - **Password:** password123
3. On Dashboard, verify balance is ₹15,000.00 (₹10,000 + ₹5,000)
4. Click "Statement" in navbar
5. You should see a transaction:
   - **Type:** Credit (Green badge)
   - **Amount:** +₹5,000
   - **From:** John Doe
   - **To:** Jane Smith

## Test Cases to Verify

### ✅ Authentication Tests

**Test 1: Successful Signup**
- [ ] Can create new user
- [ ] Receives ₹10,000 initial balance
- [ ] Gets JWT token
- [ ] Redirected to dashboard

**Test 2: Successful Login**
- [ ] Can login with correct credentials
- [ ] Token stored in localStorage
- [ ] User data persisted

**Test 3: Failed Login**
- [ ] Wrong email shows error
- [ ] Wrong password shows error
- [ ] Empty fields show validation error

**Test 4: Duplicate Email**
- [ ] Cannot signup with existing email
- [ ] Shows appropriate error message

### ✅ Money Transfer Tests

**Test 5: Successful Transfer**
- [ ] Sender balance decreases
- [ ] Receiver balance increases
- [ ] Two transaction entries created (debit & credit)
- [ ] Transaction appears in both accounts' statements

**Test 6: Insufficient Balance**
- [ ] Cannot send more than available balance
- [ ] Shows "Insufficient balance" error
- [ ] No transaction created

**Test 7: Self Transfer**
- [ ] Cannot send money to yourself
- [ ] Shows error message

**Test 8: Invalid Receiver**
- [ ] Cannot send to non-existent email
- [ ] Shows "Receiver not found" error

**Test 9: Invalid Amount**
- [ ] Cannot send zero amount
- [ ] Cannot send negative amount
- [ ] Shows validation errors

### ✅ Dashboard Tests

**Test 10: Balance Display**
- [ ] Current balance shown correctly
- [ ] Refresh button updates balance
- [ ] Format is ₹X,XXX.XX

**Test 11: Navigation**
- [ ] All navbar links work
- [ ] Active page highlighted
- [ ] Logout works correctly

### ✅ Statement Tests

**Test 10: Transaction History**
- [ ] All transactions displayed
- [ ] Credit transactions in green
- [ ] Debit transactions in red
- [ ] Date and time shown correctly
- [ ] Summary shows correct totals

**Test 11: Empty State**
- [ ] New account shows "No Transactions Yet"
- [ ] Empty state icon displayed
- [ ] Appropriate message shown

## Expected Results Checklist

After completing all tests:

### Database State
- [ ] 2 users in `users` table
- [ ] John's balance: ₹5,000
- [ ] Jane's balance: ₹15,000
- [ ] 2 transactions in `transactions` table (1 debit, 1 credit)

### Frontend State
- [ ] Token in localStorage
- [ ] User data in localStorage
- [ ] All pages accessible
- [ ] No console errors

### API Responses
All API calls should return proper JSON with:
```json
{
  "success": true/false,
  "message": "...",
  "data": { ... }
}
```

## Common Issues & Solutions

### Issue: "Cannot connect to backend"
**Solution:** 
- Ensure backend is running on port 5000
- Check terminal for errors
- Verify `.env` file has correct Supabase credentials

### Issue: "Invalid token"
**Solution:**
- Clear browser localStorage
- Logout and login again
- Check JWT_SECRET in .env

### Issue: "Transaction not appearing"
**Solution:**
- Check Supabase dashboard to verify data
- Refresh the statement page
- Check browser console for errors

### Issue: "Balance not updating"
**Solution:**
- Click refresh button on dashboard
- Logout and login again
- Check network tab for API responses

## Browser Console Commands for Testing

Open DevTools Console (F12) and run:

```javascript
// Check if user is logged in
console.log(localStorage.getItem('token'));
console.log(localStorage.getItem('user'));

// Clear auth data (to test logout)
localStorage.removeItem('token');
localStorage.removeItem('user');
location.reload();

// Get current user balance
const user = JSON.parse(localStorage.getItem('user'));
console.log('Current Balance:', user?.balance);
```

## Network Tab Testing

In Chrome/Edge DevTools (F12) → Network tab:

1. **Signup Request**
   - URL: `http://localhost:5000/api/auth/signup`
   - Method: POST
   - Status: 201 or 200

2. **Login Request**
   - URL: `http://localhost:5000/api/auth/login`
   - Method: POST
   - Status: 200

3. **Balance Request**
   - URL: `http://localhost:5000/api/account/balance`
   - Method: GET
   - Headers: Authorization: Bearer <token>
   - Status: 200

4. **Transfer Request**
   - URL: `http://localhost:5000/api/account/transfer`
   - Method: POST
   - Headers: Authorization: Bearer <token>
   - Status: 200

## Performance Testing

### Page Load Times (should be under):
- [ ] Dashboard: 2 seconds
- [ ] Send Money: 2 seconds
- [ ] Statement: 3 seconds (with many transactions)

### API Response Times (should be under):
- [ ] Login: 500ms
- [ ] Balance fetch: 300ms
- [ ] Transfer: 1 second
- [ ] Statement: 500ms

## Security Testing

### Test These Scenarios:
- [ ] Access protected route without token (should fail)
- [ ] Use expired token (should fail)
- [ ] Modify token manually (should fail)
- [ ] Try SQL injection in email field (should be prevented)
- [ ] XSS attempts in name field (should be sanitized)

## Success Criteria

✅ All tests pass
✅ No console errors
✅ Smooth user experience
✅ Data persists after refresh
✅ Transactions are accurate
✅ Balances are correct
✅ Error messages are clear
✅ Loading states work properly

---

**Testing Complete!** 🎉

If all checkboxes are checked, your Account Management System is working perfectly!
