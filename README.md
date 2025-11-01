# Ghost Photo App 👻

A Halloween-themed Progressive Web App (PWA) that lets you take photos and add spooky Slimer ghost overlays! Perfect for Halloween parties.

## ✨ Features

- 📸 **Camera Access**: Use your device camera to take photos
- 👻 **Automatic Ghost Overlay**: Slimer automatically appears in your photos (randomly positioned in top corners)
- 🚀 **Native Share**: Share photos using Android's native share sheet (Instagram, Facebook, etc.)
- 💬 **WhatsApp Share**: Quick share directly to WhatsApp
- 💾 **Download**: Save photos to your device
- 📱 **Installable PWA**: Install as a standalone app on Android
- 🔌 **Works Offline**: Service worker caching for offline functionality
- 🎨 **Mobile-First Design**: Optimized for smartphone screens

## 🚀 Quick Start for Android Installation

**Want to install this on your Android phone?**

👉 **See [INSTALL.md](INSTALL.md) for complete step-by-step instructions**

Quick summary:
1. Generate app icons using `generate-icons.html`
2. Deploy using GitHub Pages, Netlify, or local network
3. Open in Chrome on Android
4. Tap "Add to Home Screen"

## 🛠️ Development Setup

### Prerequisites
- Python 3 (for local server)
- Modern web browser (Chrome recommended)
- `slimer.png` image file (already included)

### Running Locally

```bash
cd /Users/macair/Code/PhotoApp
python -m http.server 8000
```

Then visit: `http://localhost:8000`

#### Option C: Deploy to a hosting service

For Android device access, deploy to:
- **GitHub Pages** (free, HTTPS enabled)
- **Netlify** (free, HTTPS enabled)
- **Vercel** (free, HTTPS enabled)

### 4. Install on Android

1. Open the app URL in Chrome on your Android device
2. Tap the menu (three dots) and select "Add to Home Screen" or "Install App"
3. The app will now work like a native app!

## How to Use

1. **Upload Ghost Image**: Tap the "Upload Ghost Image" button and select your transparent ghost PNG
2. **Allow Camera Access**: Grant camera permissions when prompted
3. **Take Photo**: Position your subject and tap "Take Photo"
4. **Share**: Use the "Share on WhatsApp" button to share your spooky creation
5. **Retake**: Tap "Take Another" to capture a new photo

## Camera Permissions

The app requires camera access to function. If denied:
- On Android: Go to Settings > Apps > Chrome > Permissions > Camera > Allow
- Then reload the app

## Troubleshooting

### Camera not working
- Ensure you've granted camera permissions
- Make sure you're accessing via HTTPS or localhost
- Try using Chrome browser (best PWA support)

### Share not working
- If native share doesn't work, the app will download the image and open WhatsApp
- You can then manually attach the downloaded image

### Ghost image not appearing
- Ensure you uploaded a PNG file with transparency
- Check that the file isn't corrupted
- Try a different ghost image

## File Structure

```
PhotoApp/
├── index.html          # Main HTML file
├── style.css           # Styling
├── app.js             # Main JavaScript logic
├── manifest.json      # PWA manifest
├── service-worker.js  # Offline functionality
├── icon-192.png       # App icon (192x192) - TO BE ADDED
├── icon-512.png       # App icon (512x512) - TO BE ADDED
└── README.md          # This file
```

## Customization

### Adjust Ghost Size
In `app.js` around line 105, modify:
```javascript
const ghostWidth = photoImg.width * 0.3; // Change 0.3 to adjust size (0.1 to 1.0)
```

### Adjust Ghost Position
In `app.js` around line 109-110:
```javascript
const ghostX = photoImg.width * 0.6;  // Horizontal position (0 to 1)
const ghostY = (photoImg.height - ghostHeight) / 2; // Vertical position
```

### Adjust Ghost Opacity
In `app.js` around line 113:
```javascript
ctx.globalAlpha = 0.7; // Change from 0.0 (transparent) to 1.0 (opaque)
```

## Browser Compatibility

- **Best**: Chrome/Edge on Android
- **Good**: Safari on iOS (some PWA limitations)
- **Desktop**: Works but designed for mobile

## License

Free to use for your Halloween party!
