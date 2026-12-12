# Google Vision API Setup Guide

This guide will help you set up Google Vision API for enhanced waste detection in the Eco-Scan app.

## Prerequisites

1. A Google Cloud Platform account
2. A project in Google Cloud Console
3. Billing enabled on your project (Google Vision API requires billing)

## Setup Steps

### 1. Enable Google Vision API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project or create a new one
3. Navigate to "APIs & Services" > "Library"
4. Search for "Vision API"
5. Click on "Cloud Vision API" and click "Enable"

### 2. Create API Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key
4. (Optional) Restrict the API key to only work with Vision API for security

### 3. Configure Environment Variables

Create a `.env` file in the project root with the following content:

```env
# Google Vision API Configuration
VITE_GOOGLE_VISION_API_KEY=your_actual_api_key_here

# Optional: Custom AI Model URL for TensorFlow.js
VITE_WASTE_MODEL_URL=your_custom_model_url_here

# Optional: Custom waste classification labels
VITE_WASTE_LABELS=plastic,paper,cardboard,glass,metal,organic,food waste,ewaste,battery,phone,charger,electronics,textiles,clothes,fabric,shoes,hazardous,paint,chemical,medical,sharps,mixed,general trash,residual
```

### 4. Install Dependencies

```bash
npm install @google-cloud/vision
```

### 5. Test the Integration

1. Start the development server: `npm run dev`
2. Go to the "Scan Waste" section
3. Enable "Enhanced AI Detection" toggle
4. Upload an image or use the camera
5. Check the console for any API errors

## Features

With Google Vision API enabled, the app provides:

- **Enhanced Accuracy**: Better waste classification using Google's advanced AI
- **Detailed Labels**: Shows detected objects and labels with confidence scores
- **Environmental Impact**: Detailed information about waste types and their environmental impact
- **Recycling Guidance**: Precise instructions for proper waste disposal
- **Fun Facts**: Educational information about waste and recycling

## Fallback Mode

If the Google Vision API is not configured or fails, the app automatically falls back to the basic mock classification system.

## Security Notes

- Never commit your API key to version control
- Consider implementing the Vision API calls on your backend for production use
- Set up API key restrictions in Google Cloud Console
- Monitor your API usage to avoid unexpected charges

## Cost Considerations

Google Vision API pricing (as of 2024):
- First 1,000 units per month: Free
- 1,001 to 5,000,000 units: $1.50 per 1,000 units
- Over 5,000,000 units: $0.60 per 1,000 units

Each image analysis counts as 1 unit.

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Verify the API key is correct
   - Check if Vision API is enabled in your project
   - Ensure billing is enabled

2. **CORS Errors**
   - The current implementation uses the REST API endpoint
   - For production, consider implementing on the backend

3. **Rate Limiting**
   - Google Vision API has rate limits
   - Implement proper error handling and retry logic

### Error Messages

- "Google Vision API key not provided" - Set up the environment variable
- "Vision API request failed" - Check your API key and billing
- "CORS error" - Consider backend implementation for production

## Alternative Implementations

For production applications, consider:

1. **Backend Implementation**: Move API calls to your server
2. **Serverless Functions**: Use Cloud Functions or similar
3. **Caching**: Implement caching to reduce API calls
4. **Batch Processing**: Process multiple images in a single request

## Support

For issues with Google Vision API:
- [Google Cloud Vision API Documentation](https://cloud.google.com/vision/docs)
- [Google Cloud Support](https://cloud.google.com/support)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/google-cloud-vision-api)
