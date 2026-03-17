# QuickMove Express - Auto Rickshaw Delivery App 🚚

A beautiful, animated mobile web application for auto rickshaw delivery services. Built with React, TypeScript, Tailwind CSS, and Motion (Framer Motion).

## 📱 Features

### 🎨 Animated Splash Screen
- Beautiful gradient background with floating animations
- Truck logo with rotation animation
- Loading indicators
- Feature highlights

### 🔐 Login System
- Dual login (Driver/Customer)
- Animated background elements
- Smooth form animations
- Quick demo access

### 👨‍✈️ Driver Dashboard
- Real-time delivery tracking
- Earnings overview
- Active orders management
- Rating system
- Quick actions menu
- Bottom navigation
- **🆕 GPS live tracking with maps**

### 🛒 Customer Booking
- Item type selection (TV, Refrigerator, Furniture, etc.)
- Pickup and drop-off locations
- Date and time scheduling
- Price estimation
- Recent bookings history
- Support contact
- **🆕 Track driver in real-time**

### 📍 GPS Tracking (NEW!)
- Live map with driver location
- Real-time position updates
- ETA and distance calculation
- Current speed display
- Route visualization
- Pickup/drop-off markers
- Call driver/customer button
- Start/stop tracking
- GPS coordinates display
- Animated delivery progress

## 🚀 How to Run

### Option 1: In Figma Make (Current Environment)
The app is already running! Just use the preview.

### Option 2: On Your Android Phone
1. Click "Share" or "Publish" button in Figma Make
2. Copy the link
3. Open the link in Chrome on your Android phone
4. Tap menu (3 dots) → "Add to Home Screen"
5. Now you have an app icon! 🎉

### Option 3: Run Locally on Computer

#### Prerequisites
- Node.js (v18 or higher) - Download from https://nodejs.org
- A code editor (VS Code recommended)

#### Installation Steps
1. Download/clone this project
2. Open terminal/command prompt in project folder
3. Run these commands:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

4. Open browser and go to: `http://localhost:5173`

#### Test on Phone (Same WiFi)
1. Find your computer's IP address:
   - Windows: `ipconfig` in CMD
   - Mac: System Preferences → Network
2. On phone browser, open: `http://YOUR_IP:5173`

## 📂 Project Structure

```
/
├── App.tsx                          # Main application entry
├── components/                       # All React components
│   ├── SplashScreen.tsx             # Animated splash screen
│   ├── LoginPage.tsx                # Login with animations
│   ├── DriverDashboard.tsx          # Driver's main dashboard
│   ├── CustomerBooking.tsx          # Customer booking interface
│   ├── MapTracking.tsx              # 🆕 GPS tracking with live map
│   └── figma/
│       └── ImageWithFallback.tsx    # Image component
├── styles/
│   └── globals.css                  # Global styles and Tailwind config
├── package.json                     # Project dependencies
├── README.md                        # This file
├── GPS_TRACKING_GUIDE.md            # 🆕 GPS feature documentation
├── INSTALLATION_GUIDE.md            # Setup instructions
└── PROJECT_STRUCTURE.md             # File structure guide
```

## 🎨 Customization

### Change Colors
Edit `/styles/globals.css` to modify the color scheme.

### Modify Content
- **Driver Info**: Edit `/components/DriverDashboard.tsx`
- **Booking Options**: Edit `/components/CustomerBooking.tsx`
- **Login Screen**: Edit `/components/LoginPage.tsx`
- **Splash Screen**: Edit `/components/SplashScreen.tsx`

### Add Features
All components are in the `/components` folder. Create new components and import them in `App.tsx`.

## 🌐 Deploy Online (Free)

### Netlify (Easiest)
1. Go to https://netlify.com
2. Drag and drop your project folder
3. Get instant free hosting!

### Vercel
1. Go to https://vercel.com
2. Import your project
3. Deploy with one click

### GitHub Pages
1. Push code to GitHub
2. Enable GitHub Pages in settings
3. Your site is live!

## 📦 Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Motion (Framer Motion)** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## 💡 Tips

1. **Add to Home Screen** on Android for app-like experience
2. Use in **Chrome browser** for best performance
3. Works **offline** after first load
4. **Portrait mode** recommended for best experience

## 🆘 Need Help?

### Common Issues

**App not loading?**
- Make sure you have Node.js installed
- Try `npm install` again
- Clear browser cache

**Can't access on phone?**
- Ensure phone and computer are on same WiFi
- Check firewall settings
- Try using computer's IP address

**Want to modify?**
- Edit the component files in `/components`
- Changes auto-reload in development mode
- Ask me for specific customizations!

## 📝 License

Free to use for your auto rickshaw delivery business!

## 🤝 Support

Need modifications or help? Just ask! I can:
- Add new features
- Change colors and design
- Add more animations
- Customize for your specific needs

---

**Made with ❤️ for Auto Rickshaw Delivery Services**

🚚 Fast • 💪 Reliable • ⚡ Easy to Use
