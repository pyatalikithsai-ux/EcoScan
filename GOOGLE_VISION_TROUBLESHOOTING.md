# Google Vision API Troubleshooting Guide

## 🚨 Current Status: Google Vision API Not Working

### **Problem Identified:**
The Google Vision API is not working because the API key is set to a placeholder value `your_actual_api_key_here` instead of a real API key.

### **Current Behavior:**
- ✅ App is running (fallback mode works)
- ❌ Google Vision API calls fail
- ✅ Mock classification system is used as fallback
- ⚠️ You see console warnings about missing API key

---

## 🔧 Quick Fix Options

### **Option 1: Use Mock Classification (No API Key Needed)**
**Best for:** Testing, development, or when you don't want to use Google Cloud services.

**What happens:** The app will continue to work using the enhanced mock classification system that analyzes images based on file names and provides realistic waste categorization.

**Action Required:** None! The app already works with the fallback system.

---

### **Option 2: Set Up Real Google Vision API (Recommended for Production)**
**Best for:** Production use, maximum accuracy, real AI-powered image recognition.

#### **Step 1: Google Cloud Setup**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Create a new project or select existing one
4. **Important:** Enable billing (Google Vision API requires a billing account)

#### **Step 2: Enable Vision API**
1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Vision API"
3. Click on "Cloud Vision API"
4. Click "Enable"

#### **Step 3: Create API Key**
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key (something like: `AIzaSyD8aBcDE...`)

#### **Step 4: Update Your .env File**
Replace the line in your `.env` file:
```bash
# Change this:
VITE_GOOGLE_VISION_API_KEY=your_actual_api_key_here

# To this (with your real API key):
VITE_GOOGLE_VISION_API_KEY=AIzaSyD8aBcDEfGhI9jKlMnOpQrStUvWxYz1234
```

#### **Step 5: Restart Your Development Server**
```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

---

## 🧪 Testing the Integration

### **With Mock Classification (Current):**
1. Open your browser to the running app
2. Go to the Vision API Demo section
3. Upload any image
4. Click "Analyze with Google Vision API"
5. You'll see mock results with a note about API fallback

### **With Real Google Vision API:**
1. Complete the setup steps above
2. Upload an image of a waste item
3. Click "Analyze with Google Vision API"
4. You'll see real AI analysis results with confidence scores

---

## 💰 Cost Information

### **Free Tier:**
- First 1,000 API calls per month: **FREE**
- Perfect for testing and small applications

### **Paid Tier:**
- 1,001 to 5,000,000 calls: $1.50 per 1,000 calls
- Over 5,000,000 calls: $0.60 per 1,000 calls

### **Cost Example:**
- 100 images analyzed = $0.00 (free tier)
- 2,000 images analyzed = $1.50 total
- 10,000 images analyzed = $15.00 total

---

## 🐛 Common Issues & Solutions

### **Issue: "API key not working"**
**Solution:** 
- Make sure you enabled Vision API in Google Cloud Console
- Check that billing is enabled on your project
- Verify the API key is correctly copied (no extra spaces)

### **Issue: "CORS errors"**
**Solution:** This is expected when running locally. For production, consider implementing the API calls on your backend server.

### **Issue: "Rate limiting"**
**Solution:** Google Vision API has rate limits. If you hit them, wait a few minutes or implement retry logic.

---

## 🎯 Recommendation

**For Development/Testing:**
Use the current mock system - it works well and doesn't require any setup.

**For Production:**
Set up the real Google Vision API for maximum accuracy and professional features.

**For Learning:**
Try both! Start with mock, then upgrade to real API to see the difference.

---

## 🔍 How to Check Which Mode You're Using

Open your browser's developer console (F12) and look for these messages:

**Mock Mode:**
```
Google Vision API key not provided or using placeholder value, falling back to enhanced mock classification
To use Google Vision API: Set VITE_GOOGLE_VISION_API_KEY in your .env file
```

**Real API Mode:**
```
Vision API analysis completed with confidence: 85%
```

---

## 📞 Need Help?

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key is correct
3. Make sure Vision API is enabled in Google Cloud
4. Ensure billing is set up in Google Cloud Console

The app will continue to work with mock data even if Google Vision API fails, so you always have a working fallback!