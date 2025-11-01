# Ghost Photo App - Installation Guide for Android

This guide will help you install the Ghost Photo App as a Progressive Web App (PWA) on your Android phone.

## Step 1: Generate App Icons

1. Open `generate-icons.html` in your Chrome browser
2. Click "Download icon-192.png" and save it to the PhotoApp folder
3. Click "Download icon-512.png" and save it to the PhotoApp folder
4. You should now have both icon files in your PhotoApp directory

## Step 2: Choose a Deployment Method

You need to make the app accessible from your Android phone over HTTP/HTTPS. Choose ONE of the methods below:

---

### Method A: Local Network (Easiest - No Internet Required)

**On your Mac:**

1. Open Terminal and navigate to the PhotoApp folder:
   ```bash
   cd /Users/macair/Code/PhotoApp
   python -m http.server 8000
   ```

2. Find your Mac's local IP address:
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```
   You'll see something like: `inet 192.168.1.100`

**On your Android phone:**

3. Make sure your Android phone is on the **same WiFi network** as your Mac
4. Open Chrome on your Android
5. Go to: `http://YOUR_MAC_IP:8000` (e.g., `http://192.168.1.100:8000`)
6. The app should load - proceed to **Step 3: Install the PWA**

**Note:** Your Mac must be running the Python server for the app to work with this method.

---

### Method B: GitHub Pages (Best - Free & Always Available)

1. Create a GitHub account at https://github.com if you don't have one

2. Create a new repository:
   - Go to https://github.com/new
   - Repository name: `ghost-photo-app`
   - Make it Public
   - Click "Create repository"

3. Upload your files:
   - Click "uploading an existing file"
   - Drag and drop ALL files from your PhotoApp folder:
     - index.html
     - style.css
     - app.js
     - manifest.json
     - service-worker.js
     - slimer.png
     - icon-192.png
     - icon-512.png
   - Click "Commit changes"

4. Enable GitHub Pages:
   - Go to repository Settings > Pages
   - Under "Source", select "main" branch
   - Click Save
   - Wait 1-2 minutes

5. Access your app:
   - Your app will be at: `https://YOUR_USERNAME.github.io/ghost-photo-app/`
   - Open this URL on your Android phone in Chrome
   - Proceed to **Step 3: Install the PWA**

---

### Method C: Netlify (Alternative - Free & Easy)

1. Go to https://app.netlify.com/drop

2. Drag and drop your entire PhotoApp folder onto the page

3. Netlify will give you a URL like: `https://random-name-123.netlify.app`

4. Open this URL on your Android phone in Chrome

5. Proceed to **Step 3: Install the PWA**

---

## Step 3: Install the PWA on Android

Once you have the app open in Chrome on your Android:

1. **Look for the install prompt:**
   - You may see a banner at the bottom saying "Add Ghost Photo App to Home screen"
   - OR tap the three-dot menu (⋮) in Chrome

2. **Install the app:**
   - Tap "Add to Home screen" or "Install app"
   - Confirm by tapping "Add" or "Install"

3. **Launch the app:**
   - Find the "GhostPhoto" icon on your home screen
   - Tap it to open the app
   - It will run in full-screen mode like a native app!

4. **Grant camera permission** when prompted

## Step 4: Using the App

1. **Wait for Slimer to load** (you'll see "✅ Slimer ghost ready!")
2. **Point camera** at your subject
3. **Tap "📸 Take Photo"**
4. **Slimer appears** randomly in top-left or top-right corner
5. **Share or download** your spooky photo!

## Troubleshooting

### "Slimer ghost failed to load"
- Make sure `slimer.png` is in the same folder as all other files
- Hard refresh: Settings > Site settings > Clear & reset

### "Camera access denied"
- Go to Android Settings > Apps > Chrome > Permissions > Camera > Allow

### Download/Share not working
- Make sure you're accessing via HTTP (not opening HTML file directly)
- Try using the "🚀 Share" button instead

### App won't install
- Make sure you're using Chrome browser (not Firefox or others)
- You must access via HTTPS or localhost
- Check that icon files exist and manifest.json is correct

### App works but won't work offline
- Open the app at least once while online
- The service worker needs to cache files first
- Check Chrome DevTools > Application > Service Workers

## Updating the App

If you make changes to the code:

1. Update the version in `service-worker.js`:
   ```javascript
   const CACHE_NAME = 'ghost-photo-v3'; // Increment version
   ```

2. Redeploy using your chosen method
3. On Android: Clear the app data and reinstall, or wait for automatic update

## Uninstalling

To remove the app from your Android:

1. Long-press the app icon
2. Tap "App info"
3. Tap "Uninstall"

---

**Need Help?**

- Check the browser console for errors (Chrome DevTools on desktop)
- Make sure all files are in the same directory
- Verify you have both icon files generated
- Ensure slimer.png is in the PhotoApp folder

Enjoy your spooky photos! 👻
