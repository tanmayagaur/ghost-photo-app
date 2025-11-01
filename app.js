// App State
let stream = null;
let ghostImage = null;
let capturedPhoto = null;

// DOM Elements
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const resultCanvas = document.getElementById('resultCanvas');
const cameraView = document.getElementById('cameraView');
const resultView = document.getElementById('resultView');
const captureBtn = document.getElementById('captureBtn');
const shareNativeBtn = document.getElementById('shareNativeBtn');
const downloadBtn = document.getElementById('downloadBtn');
const shareWhatsAppBtn = document.getElementById('shareWhatsAppBtn');
const retakeBtn = document.getElementById('retakeBtn');
const loadingStatus = document.getElementById('loadingStatus');
const statusText = document.getElementById('statusText');
const errorMsg = document.getElementById('errorMsg');

// Initialize the app
async function init() {
    // Load Slimer ghost image
    loadGhostImage();

    try {
        // Request camera access
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'environment', // Use back camera by default
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            },
            audio: false
        });

        video.srcObject = stream;
        hideError();
    } catch (err) {
        showError('Camera access denied. Please allow camera permissions.');
        console.error('Camera error:', err);
    }
}

// Show error message
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}

// Hide error message
function hideError() {
    errorMsg.style.display = 'none';
}

// Load Slimer ghost image automatically
function loadGhostImage() {
    statusText.textContent = 'Loading Slimer ghost...';
    loadingStatus.classList.add('loading');

    const img = new Image();
    img.onload = () => {
        ghostImage = img;
        statusText.textContent = '✅ Slimer ghost ready!';
        loadingStatus.classList.remove('loading');
        loadingStatus.classList.add('loaded');
        hideError();
    };
    img.onerror = () => {
        statusText.textContent = '❌ Failed to load ghost';
        loadingStatus.classList.remove('loading');
        showError('Failed to load slimer.png. Please ensure the file exists.');
    };
    img.src = 'slimer.png';
}

// Capture photo
captureBtn.addEventListener('click', () => {
    if (!ghostImage) {
        showError('Slimer ghost is still loading. Please wait...');
        return;
    }

    // Set canvas to video dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Store the captured photo
    capturedPhoto = canvas.toDataURL('image/png');

    // Composite the ghost on the photo
    compositeGhostImage();
});

// Composite ghost image on photo
function compositeGhostImage() {
    if (!capturedPhoto || !ghostImage) {
        showError('Missing photo or ghost image!');
        return;
    }

    const photoImg = new Image();
    photoImg.onload = () => {
        // Set result canvas size to match photo
        resultCanvas.width = photoImg.width;
        resultCanvas.height = photoImg.height;

        const ctx = resultCanvas.getContext('2d');

        // Draw the captured photo
        ctx.drawImage(photoImg, 0, 0);

        // Calculate ghost dimensions (30% of photo width)
        const ghostWidth = photoImg.width * 0.3;
        const ghostHeight = (ghostImage.height / ghostImage.width) * ghostWidth;

        // Randomly choose left or right side (0 = left, 1 = right)
        const isRight = Math.random() < 0.5;

        // Position ghost in top-left or top-right corner
        let ghostX, ghostY;

        if (isRight) {
            // Top-right: Position near the right edge
            ghostX = photoImg.width - ghostWidth - (photoImg.width * 0.05);
        } else {
            // Top-left: Position near the left edge
            ghostX = photoImg.width * 0.05;
        }

        // Position in the top area (10% down from top)
        ghostY = photoImg.height * 0.1;

        // Draw the ghost with transparency
        ctx.globalAlpha = 0.7; // Adjust opacity if needed
        ctx.drawImage(ghostImage, ghostX, ghostY, ghostWidth, ghostHeight);
        ctx.globalAlpha = 1.0;

        // Switch to result view
        cameraView.style.display = 'none';
        resultView.style.display = 'block';

        hideError();
    };
    photoImg.src = capturedPhoto;
}

// Native Share - Opens Android share sheet with all apps
shareNativeBtn.addEventListener('click', async () => {
    try {
        const dataUrl = resultCanvas.toDataURL('image/png');

        fetch(dataUrl)
            .then(res => res.blob())
            .then(async (blob) => {
                const file = new File([blob], 'ghost-photo.png', { type: 'image/png' });

                // Check if Web Share API is available
                if (navigator.share) {
                    try {
                        // Check if files can be shared
                        if (navigator.canShare && navigator.canShare({ files: [file] })) {
                            await navigator.share({
                                files: [file],
                                title: 'Ghost Photo',
                                text: 'Check out this spooky ghost photo! 👻'
                            });
                        } else {
                            // Fallback to text-only share
                            await navigator.share({
                                title: 'Ghost Photo',
                                text: 'Check out this spooky ghost photo! 👻'
                            });
                            // Then trigger download
                            downloadImage(blob);
                        }
                    } catch (err) {
                        if (err.name !== 'AbortError') {
                            console.error('Share error:', err);
                            showError('Share cancelled or failed. Try download instead.');
                        }
                    }
                } else {
                    showError('Share not supported. Use download button instead.');
                }
            })
            .catch(err => {
                console.error('Share error:', err);
                showError('Failed to create image for sharing.');
            });
    } catch (err) {
        console.error('Canvas export error:', err);
        if (err.name === 'SecurityError') {
            showError('Security error: Please run the app via HTTP server.');
        } else {
            showError('Failed to share image.');
        }
    }
});

// Download button - Downloads the image to device
downloadBtn.addEventListener('click', () => {
    try {
        // Try using toDataURL as fallback for CORS issues
        const dataUrl = resultCanvas.toDataURL('image/png');

        // Convert data URL to blob
        fetch(dataUrl)
            .then(res => res.blob())
            .then(blob => {
                downloadImage(blob);
            })
            .catch(err => {
                console.error('Download error:', err);
                showError('Download failed. Make sure you are running the app via HTTP server (e.g., python -m http.server 8000), not opening the HTML file directly.');
            });
    } catch (err) {
        console.error('Canvas export error:', err);
        if (err.name === 'SecurityError') {
            showError('Security error: Please run the app via HTTP server (python -m http.server 8000) instead of opening the file directly.');
        } else {
            showError('Failed to export image. Error: ' + err.message);
        }
    }
});

// Download helper function
function downloadImage(blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ghost-photo-${Date.now()}.png`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();

    // Delay cleanup to ensure download starts (especially important for Chrome macOS)
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 100);

    // Show success message briefly
    errorMsg.style.background = 'rgba(76, 175, 80, 0.2)';
    errorMsg.style.borderColor = '#4CAF50';
    errorMsg.style.color = '#4CAF50';
    errorMsg.textContent = '✅ Image downloaded successfully!';
    errorMsg.style.display = 'block';

    setTimeout(() => {
        errorMsg.style.display = 'none';
        errorMsg.style.background = 'rgba(255, 0, 0, 0.2)';
        errorMsg.style.borderColor = '#ff0000';
        errorMsg.style.color = '#ff6b6b';
    }, 3000);
}

// Share to WhatsApp specifically
shareWhatsAppBtn.addEventListener('click', async () => {
    try {
        const dataUrl = resultCanvas.toDataURL('image/png');

        fetch(dataUrl)
            .then(res => res.blob())
            .then(async (blob) => {
                const file = new File([blob], 'ghost-photo.png', { type: 'image/png' });

                // Try native share first on Android
                if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                    try {
                        await navigator.share({
                            files: [file],
                            title: 'Ghost Photo',
                            text: 'Check out this spooky ghost photo! 👻'
                        });
                    } catch (err) {
                        if (err.name !== 'AbortError') {
                            console.error('Share error:', err);
                            fallbackWhatsAppShare(blob);
                        }
                    }
                } else {
                    // Fallback for browsers that don't support file sharing
                    fallbackWhatsAppShare(blob);
                }
            })
            .catch(err => {
                console.error('Share error:', err);
                showError('Failed to create image for sharing.');
            });
    } catch (err) {
        console.error('Canvas export error:', err);
        if (err.name === 'SecurityError') {
            showError('Security error: Please run the app via HTTP server.');
        } else {
            showError('Failed to share to WhatsApp.');
        }
    }
});

// Fallback WhatsApp share method
function fallbackWhatsAppShare(blob) {
    // Download the image first
    downloadImage(blob);

    // Then open WhatsApp with a message
    setTimeout(() => {
        const whatsappUrl = 'https://wa.me/?text=' + encodeURIComponent('Check out this spooky ghost photo! 👻');
        window.open(whatsappUrl, '_blank');
    }, 500);
}

// Retake photo
retakeBtn.addEventListener('click', () => {
    resultView.style.display = 'none';
    cameraView.style.display = 'block';
    capturedPhoto = null;
    hideError();
});

// Register service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(err => {
                console.log('ServiceWorker registration failed:', err);
            });
    });
}

// Initialize app on load
init();
