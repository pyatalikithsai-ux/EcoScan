import React, { useState } from 'react';
import { Camera, Upload, Eye, Brain, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { classifyWasteWithAzureVision } from '../services/azureVisionService';

const VisionAPIDemo = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setAnalysisResult(null);
      setError(null);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Call the Azure Computer Vision API service
      const result = await classifyWasteWithAzureVision(selectedImage);
      
      // Transform the result to match the expected format
      const analysisResult = {
        labels: result.detectedLabels || [],
        objects: result.detectedObjects || [],
        wasteType: {
          type: result.type || 'Unknown',
          category: result.category || 'Uncategorized',
          confidence: result.confidence || 0,
          points: result.points || 0,
          solution: result.solution || 'Unable to provide specific disposal instructions.'
        }
      };

      setAnalysisResult(analysisResult);
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <h1 className="text-3xl font-bold flex items-center">
            <Brain className="w-8 h-8 mr-3" />
            Microsoft Azure Vision API Demo
          </h1>
          <p className="mt-2 text-blue-100">
            Experience enhanced waste detection with Microsoft AI-powered visual recognition
          </p>
        </div>

        <div className="p-6">
          {/* Upload Section */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              Upload Waste Image
            </h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              {!selectedImage ? (
                <div>
                  <Camera className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-4">
                    Upload an image of a waste item to analyze
                  </p>
                  <label className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer transition-colors">
                    Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div>
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt="Selected waste item"
                    className="max-h-64 mx-auto rounded-lg shadow-lg"
                  />
                  <p className="mt-4 text-sm text-gray-600">
                    {selectedImage.name}
                  </p>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="mt-2 text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove Image
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Analysis Button */}
          {selectedImage && !analysisResult && (
            <div className="text-center mb-8">
              <button
                onClick={analyzeImage}
                disabled={isAnalyzing}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center mx-auto"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Eye className="w-5 h-5 mr-2" />
                    Analyze with Microsoft Azure Vision
                  </>
                )}
              </button>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-red-700">{error}</span>
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="space-y-6">
              {/* Waste Classification */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2" />
                  Waste Classification
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-green-700 mb-1">Type</p>
                    <p className="font-semibold text-green-800">{analysisResult.wasteType.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-green-700 mb-1">Category</p>
                    <p className="font-semibold text-green-800">{analysisResult.wasteType.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-green-700 mb-1">Confidence</p>
                    <p className="font-semibold text-green-800">
                      {Math.round(analysisResult.wasteType.confidence * 100)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-green-700 mb-1">Points Earned</p>
                    <p className="font-semibold text-green-800">+{analysisResult.wasteType.points}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-green-700 mb-1">Handling Instructions</p>
                  <p className="text-green-800">{analysisResult.wasteType.solution}</p>
                </div>
              </div>

              {/* Detected Labels */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                  <Brain className="w-6 h-6 mr-2" />
                  AI Detected Labels
                </h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {analysisResult.labels.map((label, index) => (
                    <div key={index} className="bg-blue-100 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-blue-800">{label.description}</span>
                        <span className="text-sm text-blue-600">
                          {Math.round(label.score * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detected Objects */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-purple-800 mb-4 flex items-center">
                  <Zap className="w-6 h-6 mr-2" />
                  Object Detection
                </h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {analysisResult.objects.map((obj, index) => (
                    <div key={index} className="bg-purple-100 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-purple-800">{obj.name}</span>
                        <span className="text-sm text-purple-600">
                          {Math.round(obj.score * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              <div className="text-center">
                <button
                  onClick={() => {
                    setSelectedImage(null);
                    setAnalysisResult(null);
                    setError(null);
                  }}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Analyze Another Image
                </button>
              </div>
            </div>
          )}

          {/* Features Overview */}
          <div className="mt-12 bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Microsoft Azure Vision API Features
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Category Detection</h4>
                <p className="text-sm text-gray-600">
                  Categorizes objects into predefined classes with high accuracy
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Tag Recognition</h4>
                <p className="text-sm text-gray-600">
                  Identifies specific objects, materials, and concepts in images
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h4 className="font-semibold text-gray-800 mb-2">Description Generation</h4>
                <p className="text-sm text-gray-600">
                  Generates natural language descriptions of image contents
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionAPIDemo;
