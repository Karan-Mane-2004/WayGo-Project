# Troubleshooting Guide

## Common Issues and Solutions

### ❌ Error: "Invalid credentials" on Login

**Problem**: Demo accounts not found in the backend database.

**Solution**:
The backend now automatically initializes demo accounts on startup. If you're still getting this error:

1. **Wait for Backend Initialization** (5-10 seconds after app starts)
   - The server creates demo accounts automatically on first run
   - Check the browser console for messages like "✅ Created demo customer: customer@demo.com"

2. **Manual Initialization** (if automatic doesn't work)
   - Open browser console (F12)
   - Run this command:
   ```javascript
   fetch('https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-47828790/init', {
     method: 'POST',
     headers: { 'Authorization': 'Bearer YOUR_ANON_KEY' }
   }).then(r => r.json()).then(console.log)
   ```

3. **Use localStorage Fallback**
   - If backend is unavailable, the app automatically falls back to localStorage
   - Demo accounts are already initialized in localStorage
   - You can login even without backend connection

### ✅ Demo Accounts

```
Customer Account:
Email: customer@demo.com
Password: password

Driver Account:
Email: driver@demo.com
Password: password

Admin Account:
Email: admin@demo.com
Password: password
```

### 🔄 Backend Not Responding

**Symptoms**: 
- Console shows "Backend status: ⚠️ Offline - Using localStorage"
- All features work but data doesn't persist after refresh

**Solutions**:
1. Check if Supabase project is running
2. Verify `projectId` and `publicAnonKey` in `/utils/supabase/info.tsx`
3. The app will work perfectly with localStorage fallback
4. Data will sync to backend once connection is restored

### 📱 Address Not Showing on Home Screen

**Problem**: Default address shows "Select delivery address" instead of actual address.

**Solution**:
1. Go to Profile → Saved Addresses
2. Add or edit an address
3. Make sure to set one address as "Default" (star icon)
4. The home screen will immediately show the default address

### 🔄 Order Status Not Updating in Real-Time

**Problem**: Customer doesn't see status changes when driver updates order.

**Solution**:
The app polls every 5 seconds for updates. If not working:
1. Check that you're logged in as a customer
2. Wait up to 5 seconds for the next update cycle
3. Check browser console for API errors
4. If backend is offline, status updates work locally but won't sync between users

### 📝 Profile Changes Not Saving

**Problem**: Profile edits don't persist.

**Solution**:
1. Make sure you're clicking "Save" button (not just closing the modal)
2. Check console for API errors
3. If backend is offline, changes save to localStorage
4. Changes will sync to backend when connection is restored

### 👤 Driver Dashboard Not Showing Orders

**Problem**: Available orders tab is empty.

**Solution**:
1. Make sure driver is "Online" (toggle the status button)
2. Customer must create an order first
3. Refresh the page or wait 10 seconds for auto-refresh
4. Check console for API errors

### 🔐 Can't Create New Account

**Problem**: Registration fails or shows error.

**Solution**:
1. Make sure all fields are filled
2. Use a unique email (not demo accounts)
3. Check if backend is running (or use localStorage fallback)
4. Password must be at least 4 characters (for demo purposes)

### 💡 Backend vs localStorage

**How the System Works**:

1. **Backend Available** ✅
   - All data stored in Supabase KV store
   - Real-time updates work between users
   - Data persists across devices
   - Multi-user functionality works perfectly

2. **Backend Unavailable** ⚠️
   - Automatic fallback to localStorage
   - Single-device functionality
   - Data persists on same browser
   - Perfect for development and testing
   - No multi-user real-time updates

### 🔍 Debugging Tips

1. **Open Browser Console** (F12 or Cmd+Option+J on Mac)
   - Check for error messages
   - Look for API call logs
   - See backend connection status

2. **Check Network Tab**
   - See if API calls are being made
   - Check response status codes
   - View request/response data

3. **Backend Logs** (if you have Supabase access)
   - Check Edge Function logs for server errors
   - Look for initialization messages
   - Verify demo accounts were created

### 📊 Data Flow Check

To verify everything is working:

1. **Login as Customer**
   - Add an address → Check if it shows on home screen
   - Create an order → Check if it appears in order history
   - Check console for "Order created successfully" message

2. **Login as Driver** (different browser/incognito)
   - Go online
   - Check if customer's order appears in Available Orders
   - Accept order
   - Update status to "Delivered"

3. **Login as Customer Again**
   - Check order history
   - Status should show "Delivered" (wait up to 5 seconds for polling)
   - You can now rate the order

If all these steps work, your backend and database are fully connected! 🎉

### 🆘 Still Having Issues?

1. Clear browser cache and localStorage:
   ```javascript
   localStorage.clear();
   location.reload();
   ```

2. Try in incognito/private mode

3. Check console for specific error messages and search this guide

4. Verify Supabase project is active and edge functions are deployed

### ✅ Quick Health Check

Run this in console to check system status:
```javascript
console.log('=== DeliverEase Health Check ===');
console.log('Users in localStorage:', JSON.parse(localStorage.getItem('deliverease_users') || '[]').length);
console.log('Orders in localStorage:', JSON.parse(localStorage.getItem('deliverease_orders') || '[]').length);
fetch('https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-47828790/health')
  .then(r => r.json())
  .then(d => console.log('Backend status:', d))
  .catch(e => console.log('Backend offline:', e.message));
```

Replace `YOUR_PROJECT_ID` with your actual Supabase project ID.

---

## Everything Working? 🎉

If you can:
- ✅ Login with demo accounts
- ✅ See addresses on home screen
- ✅ Create and track orders
- ✅ See real-time status updates
- ✅ Edit profile and addresses

**Congratulations! Your full-stack delivery app is fully functional!** 🚀

Perfect for your college final year project submission. All backend integration, database persistence, and real-time features are working correctly.
