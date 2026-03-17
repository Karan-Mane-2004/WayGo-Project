# 📱 Installation & Setup Guide

## 🎯 Quick Start (Easiest - No Installation)

### For Users (Your Customers & Drivers)

**On Android Phone:**
1. ✅ Open the app link in **Chrome browser**
2. ✅ Tap **menu (3 dots)** at top right
3. ✅ Select **"Add to Home Screen"**
4. ✅ Type app name: **"QuickMove"**
5. ✅ Tap **"Add"**
6. ✅ **Done!** Icon appears on home screen 🎉

**Benefits:**
- Works like a native app
- No Play Store needed
- No installation required
- Updates automatically
- Takes 30 seconds!

---

## 💻 For Developers (To Modify Code)

### Step 1: Install Required Software

#### Install Node.js
1. Go to: https://nodejs.org
2. Download **LTS version** (recommended)
3. Run installer
4. Click "Next" → "Next" → "Finish"
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

#### Install Code Editor (VS Code)
1. Go to: https://code.visualstudio.com
2. Download and install
3. Open VS Code

### Step 2: Get the Code

**Option A: From Figma Make**
1. Click **"Export"** or **"Download"** button
2. Save the ZIP file
3. Extract/unzip the folder

**Option B: From This Folder**
- Copy all files to a new folder on your computer

### Step 3: Install Dependencies

1. **Open Terminal/Command Prompt:**
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type `terminal`, press Enter

2. **Navigate to project folder:**
   ```bash
   cd path/to/your/project/folder
   ```
   Example (Windows):
   ```bash
   cd C:\Users\YourName\Desktop\quickmove-app
   ```
   Example (Mac):
   ```bash
   cd ~/Desktop/quickmove-app
   ```

3. **Install packages:**
   ```bash
   npm install
   ```
   ⏳ Wait 2-3 minutes (downloads required files)

### Step 4: Run the App

```bash
npm run dev
```

✅ You'll see something like:
```
  VITE v5.4.11  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.5:5173/
```

### Step 5: Open in Browser

- Open Chrome/Firefox
- Go to: `http://localhost:5173`
- 🎉 App is running!

---

## 📱 Test on Your Android Phone

### Same WiFi Method

1. **Make sure:**
   - Phone and computer are on **same WiFi**
   - App is running on computer (`npm run dev`)

2. **Find your computer's IP:**
   
   **Windows:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address": `192.168.x.x`

   **Mac/Linux:**
   ```bash
   ifconfig
   ```
   Look for "inet": `192.168.x.x`

3. **On your phone:**
   - Open Chrome browser
   - Type: `http://YOUR_IP:5173`
   - Example: `http://192.168.1.5:5173`

4. **Add to home screen** (see Quick Start above)

---

## 🌐 Deploy Online (Make it Public)

### Option 1: Netlify (Recommended - Easiest)

1. **Go to:** https://netlify.com
2. **Sign up** (free) with email/Google
3. **Drag & drop** your project folder
4. ✅ **Done!** Get link like: `yourapp.netlify.app`

**OR Use Netlify CLI:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

### Option 2: Vercel (Also Easy)

1. **Go to:** https://vercel.com
2. **Sign up** (free)
3. **Click:** "Import Project"
4. **Select** your folder
5. **Click:** "Deploy"
6. ✅ Get link like: `yourapp.vercel.app`

### Option 3: GitHub Pages (Free)

1. **Create GitHub account:** https://github.com
2. **Create new repository**
3. **Upload your code**
4. **Go to:** Settings → Pages
5. **Enable** GitHub Pages
6. ✅ Get link like: `yourusername.github.io/app`

---

## 🔧 Making Changes

### Change Colors
1. Open `/styles/globals.css`
2. Find color codes (e.g., `#FF6B00`)
3. Replace with your colors
4. Save file
5. ✅ Changes appear automatically!

### Change Text
1. Open component file (e.g., `/components/LoginPage.tsx`)
2. Find text in quotes: `"Welcome Back!"`
3. Change to: `"Your New Text!"`
4. Save file
5. ✅ Updates instantly!

### Add New Feature
1. Create new file: `/components/YourFeature.tsx`
2. Write component code
3. Import in `App.tsx`:
   ```typescript
   import { YourFeature } from './components/YourFeature';
   ```
4. Add to page:
   ```typescript
   <YourFeature />
   ```
5. ✅ Feature added!

---

## 📂 File Structure Explanation

```
quickmove-app/
│
├── 📄 App.tsx                    # Main app - controls which screen shows
├── 📄 package.json               # Lists all dependencies
├── 📄 README.md                  # Project documentation
├── 📄 INSTALLATION_GUIDE.md      # This file
│
├── 📁 components/                # All UI components
│   ├── SplashScreen.tsx         # First screen with animation
│   ├── LoginPage.tsx            # Login screen
│   ├── DriverDashboard.tsx      # Driver's main screen
│   ├── CustomerBooking.tsx      # Customer booking screen
│   └── figma/
│       └── ImageWithFallback.tsx # Image handler
│
├── 📁 styles/
│   └── globals.css              # All styling and colors
│
└── 📁 node_modules/             # Downloaded packages (auto-created)
```

---

## ❓ Troubleshooting

### "npm not found" error
- **Solution:** Install Node.js first (see Step 1)

### "Permission denied" error
- **Windows:** Run CMD as Administrator
- **Mac/Linux:** Use `sudo npm install`

### App not updating after changes
- **Solution:** 
  1. Stop the server (Ctrl + C)
  2. Run `npm run dev` again
  3. Hard refresh browser (Ctrl + Shift + R)

### Can't access on phone
- **Check:** Both devices on same WiFi
- **Check:** Firewall not blocking port 5173
- **Try:** Turn off Windows Firewall temporarily

### Build errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📞 Next Steps

1. ✅ **Test app** on your phone
2. ✅ **Customize** colors and text
3. ✅ **Add your logo** and branding
4. ✅ **Deploy online** (Netlify/Vercel)
5. ✅ **Share link** with customers
6. ✅ **Get feedback** and improve

---

## 💡 Pro Tips

1. **Keep it running:** Use `npm run dev` while developing
2. **Save often:** Changes update automatically
3. **Test on phone:** Always check mobile experience
4. **Use Chrome:** Best browser for development
5. **Backup code:** Save copy before making big changes

---

## 🆘 Need More Help?

**Common Questions:**

**Q: How to change app name?**
A: Edit text in `/components/SplashScreen.tsx` and `LoginPage.tsx`

**Q: How to add more delivery items?**
A: Edit the `itemTypes` array in `/components/CustomerBooking.tsx`

**Q: How to change prices?**
A: Modify price values in `/components/CustomerBooking.tsx`

**Q: How to add payment gateway?**
A: Tell me and I can add integration code!

**Q: Want native Android app?**
A: You'll need Android Studio and Java/Kotlin developer

---

## ✅ Checklist

Before sharing with users:

- [ ] Test all features
- [ ] Test on multiple phones
- [ ] Change default text to your business name
- [ ] Add your contact number
- [ ] Deploy online
- [ ] Test deployed version
- [ ] Create app icon on home screen
- [ ] Share link with first customers!

---

**🎉 You're all set! Your delivery app is ready to use!**

For customizations or help, just ask! 🚀
