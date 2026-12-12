// Quick test for smartphone classification
import { classifyWasteWithGoogleVision } from './src/services/googleVisionService.js';

// Test function
async function testSmartphoneClassification() {
  console.log('🧪 Testing Smartphone Classification...');
  
  // Test 1: File with smartphone in name
  const mockSmartphoneFile = {
    name: 'smartphone.jpg',
    size: 150000
  };
  
  try {
    const result1 = await classifyWasteWithGoogleVision(mockSmartphoneFile);
    console.log('✅ Test 1 - File named "smartphone.jpg":', result1.type);
    
    // Test 2: File with phone in name
    const mockPhoneFile = {
      name: 'my_phone.jpg',
      size: 120000
    };
    
    const result2 = await classifyWasteWithGoogleVision(mockPhoneFile);
    console.log('✅ Test 2 - File named "my_phone.jpg":', result2.type);
    
    // Test 3: String input
    const result3 = await classifyWasteWithGoogleVision('smartphone');
    console.log('✅ Test 3 - String input "smartphone":', result3.type);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Run test
testSmartphoneClassification();