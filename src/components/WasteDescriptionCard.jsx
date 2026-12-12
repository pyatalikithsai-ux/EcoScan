import React, { useState, useEffect } from 'react';
import { 
  Recycle, 
  Leaf, 
  Info, 
  Lightbulb, 
  Globe, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react';

const WasteDescriptionCard = ({ wasteInfo, isVisible, onClose }) => {
  const [detailedInfo, setDetailedInfo] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (wasteInfo && wasteInfo.isWaste) {
      // Simulate loading detailed information
      const loadDetailedInfo = async () => {
        // In a real implementation, this would fetch from the service
        const mockDetailedInfo = {
          environmentalImpact: getEnvironmentalImpact(wasteInfo.type),
          recyclingProcess: getRecyclingProcess(wasteInfo.type),
          alternatives: getAlternatives(wasteInfo.type),
          funFact: getFunFact(wasteInfo.type),
          decompositionTime: getDecompositionTime(wasteInfo.type),
          carbonFootprint: getCarbonFootprint(wasteInfo.type)
        };
        setDetailedInfo(mockDetailedInfo);
      };
      
      loadDetailedInfo();
    }
  }, [wasteInfo]);

  const getEnvironmentalImpact = (type) => {
    const impacts = {
      'Plastic': 'Plastic can take 450-1000 years to decompose in landfills and releases microplastics into the environment.',
      'Paper': 'Paper production requires significant water and energy resources, contributing to deforestation.',
      'Glass': 'Glass is 100% recyclable and can be recycled indefinitely without quality loss.',
      'Metal': 'Metal mining causes significant environmental damage, but recycling is highly efficient.',
      'Food Waste': 'Food waste in landfills produces methane, a potent greenhouse gas 25 times stronger than CO2.',
      'Electronic': 'E-waste contains toxic materials like lead and mercury that can leach into soil and water.',
      'Textiles': 'Textile production uses vast amounts of water and chemicals, contributing to pollution.',
      'Hazardous': 'Improper disposal can contaminate soil, water, and air, posing serious health risks.'
    };
    return impacts[type] || 'Proper disposal helps protect the environment and public health.';
  };

  const getRecyclingProcess = (type) => {
    const processes = {
      'Plastic': 'Sorted by resin type, cleaned, melted, and reformed into new plastic products or fibers.',
      'Paper': 'Pulped, de-inked, and reformed into new paper products or cardboard.',
      'Glass': 'Crushed, melted at high temperatures, and molded into new glass containers.',
      'Metal': 'Melted and reformed into new metal products, saving 95% of energy compared to mining.',
      'Food Waste': 'Composted to create nutrient-rich soil amendment for gardens and farms.',
      'Electronic': 'Disassembled, materials separated, and hazardous components safely disposed of.',
      'Textiles': 'Sorted by fiber type, cleaned, and processed into new fabrics or insulation.',
      'Hazardous': 'Specialized treatment facilities neutralize or stabilize hazardous components.'
    };
    return processes[type] || 'Follow local guidelines for proper disposal and recycling.';
  };

  const getAlternatives = (type) => {
    const alternatives = {
      'Plastic': 'Use reusable containers, glass bottles, bamboo products, or biodegradable alternatives.',
      'Paper': 'Use digital documents, recycled paper, or bamboo-based products.',
      'Glass': 'Glass is already an excellent choice - use refillable glass containers when possible.',
      'Metal': 'Use stainless steel containers or aluminum alternatives for better durability.',
      'Food Waste': 'Plan meals to reduce waste, use food scraps for composting, or donate excess food.',
      'Electronic': 'Repair devices when possible, donate working electronics, or buy refurbished items.',
      'Textiles': 'Buy second-hand clothing, choose sustainable fabrics, or donate unwanted items.',
      'Hazardous': 'Use eco-friendly alternatives, buy only what you need, and store properly.'
    };
    return alternatives[type] || 'Consider reusable or biodegradable alternatives when possible.';
  };

  const getFunFact = (type) => {
    const facts = {
      'Plastic': 'Recycling one plastic bottle saves enough energy to power a 60W light bulb for 3 hours.',
      'Paper': 'Recycling one ton of paper saves 17 trees and 7,000 gallons of water.',
      'Glass': 'Glass bottles can be recycled into new bottles with no loss in quality.',
      'Metal': 'Recycling aluminum uses 95% less energy than producing new aluminum from ore.',
      'Food Waste': 'Composting food waste can reduce household waste by up to 30%.',
      'Electronic': 'One million laptops recycled saves energy equivalent to powering 3,657 homes for a year.',
      'Textiles': 'The average person throws away 70 pounds of clothing per year.',
      'Hazardous': 'Proper disposal of hazardous waste prevents contamination of water sources.'
    };
    return facts[type] || 'Every small action towards proper waste management makes a difference.';
  };

  const getDecompositionTime = (type) => {
    const times = {
      'Plastic': '450-1000 years',
      'Paper': '2-6 weeks',
      'Glass': '1 million years',
      'Metal': '50-500 years',
      'Food Waste': '2-6 weeks',
      'Electronic': '1000+ years',
      'Textiles': '2-5 years',
      'Hazardous': 'Varies (can be permanent)'
    };
    return times[type] || 'Varies by material';
  };

  const getCarbonFootprint = (type) => {
    const footprints = {
      'Plastic': 'High - 6kg CO2 per kg of plastic',
      'Paper': 'Medium - 2.5kg CO2 per kg of paper',
      'Glass': 'High - 1.2kg CO2 per kg of glass',
      'Metal': 'Very High - 8.5kg CO2 per kg of aluminum',
      'Food Waste': 'Very High - 3.3kg CO2 per kg (methane emissions)',
      'Electronic': 'Very High - 10-15kg CO2 per kg',
      'Textiles': 'High - 27kg CO2 per kg of cotton',
      'Hazardous': 'Varies - depends on treatment method'
    };
    return footprints[type] || 'Varies by material and disposal method';
  };

  if (!isVisible || !wasteInfo) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-400 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-4xl">{wasteInfo.icon}</div>
              <div>
                <h2 className="text-2xl font-bold">{wasteInfo.type}</h2>
                <p className="text-green-100">Waste Analysis Complete</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-green-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Recycle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-800">Category</span>
              </div>
              <p className="text-green-700">{wasteInfo.category}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Points Earned</span>
              </div>
              <p className="text-blue-700">+{wasteInfo.points}</p>
            </div>
          </div>

          {/* Confidence Score */}
          {wasteInfo.confidence && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800">Detection Confidence</span>
                <span className="text-sm text-gray-600">
                  {Math.round(wasteInfo.confidence * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${wasteInfo.confidence * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Handling Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <span className="font-semibold text-yellow-800">How to Handle</span>
            </div>
            <p className="text-yellow-700 text-sm leading-relaxed">
              {wasteInfo.solution}
            </p>
          </div>

          {/* Detected Labels */}
          {wasteInfo.detectedLabels && wasteInfo.detectedLabels.length > 0 && (
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Info className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-800">AI Detected Labels</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {wasteInfo.detectedLabels.map((label, index) => (
                  <span
                    key={index}
                    className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm"
                  >
                    {label.description} ({Math.round(label.score * 100)}%)
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Information Toggle */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full bg-gray-100 hover:bg-gray-200 rounded-lg p-4 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-800">
                {showDetails ? 'Hide' : 'Show'} Detailed Information
              </span>
              <svg
                className={`w-5 h-5 text-gray-600 transition-transform ${showDetails ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          {/* Detailed Information */}
          {showDetails && detailedInfo && (
            <div className="space-y-4">
              {/* Environmental Impact */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Globe className="w-5 h-5 text-red-600" />
                  <span className="font-semibold text-red-800">Environmental Impact</span>
                </div>
                <p className="text-red-700 text-sm">{detailedInfo.environmentalImpact}</p>
              </div>

              {/* Decomposition Time */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <span className="font-semibold text-orange-800">Decomposition Time</span>
                </div>
                <p className="text-orange-700 text-sm font-medium">{detailedInfo.decompositionTime}</p>
              </div>

              {/* Carbon Footprint */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <span className="font-semibold text-indigo-800">Carbon Footprint</span>
                </div>
                <p className="text-indigo-700 text-sm">{detailedInfo.carbonFootprint}</p>
              </div>

              {/* Recycling Process */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Recycle className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800">Recycling Process</span>
                </div>
                <p className="text-green-700 text-sm">{detailedInfo.recyclingProcess}</p>
              </div>

              {/* Alternatives */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Leaf className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">Eco-Friendly Alternatives</span>
                </div>
                <p className="text-blue-700 text-sm">{detailedInfo.alternatives}</p>
              </div>

              {/* Fun Fact */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-yellow-800">Did You Know?</span>
                </div>
                <p className="text-yellow-700 text-sm">{detailedInfo.funFact}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Got it!
            </button>
            <button
              onClick={() => {
                // In a real app, this would share the information
                navigator.clipboard.writeText(`Found: ${wasteInfo.type} (${wasteInfo.category}) - ${wasteInfo.solution}`);
                alert('Information copied to clipboard!');
              }}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Share Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteDescriptionCard;
