import React, { useState, useEffect } from 'react';
import { getLiftData } from '../api/api';
import { TrendingUp, Zap } from 'lucide-react';

const LiftHeatmap = ({ segment }) => {
  const [liftData, setLiftData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLiftData = async () => {
      try {
        const data = await getLiftData();
        setLiftData(data);
      } catch (error) {
        console.error('Error loading lift data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLiftData();
  }, []);

  const getSegmentData = () => {
    if (!segment || liftData.length === 0) return null;
    
    return liftData.find(item => item.segment_name === segment);
  };

  const getHeatmapColor = (value) => {
    if (value > 1.05) return 'bg-green-500 text-white';
    if (value > 1.0) return 'bg-green-400 text-white';
    if (value > 0.95) return 'bg-yellow-400 text-gray-900';
    if (value > 0.90) return 'bg-orange-400 text-white';
    return 'bg-red-400 text-white';
  };

  const getLiftInterpretation = (value) => {
    if (value > 1.05) return 'Very High Lift';
    if (value > 1.0) return 'High Lift';
    if (value > 0.95) return 'Moderate Lift';
    if (value > 0.90) return 'Low Lift';
    return 'Very Low Lift';
  };

  if (loading) {
    return (
      <div className="chart-container h-80 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const segmentData = getSegmentData();
  if (!segmentData) {
    return (
      <div className="chart-container h-80 flex items-center justify-center">
        <p className="text-gray-500">No lift data available</p>
      </div>
    );
  }

  const categories = ['Accessories', 'Clothing', 'Footwear', 'Outerwear'];
  const heatmapData = categories.map(category => ({
    category,
    value: parseFloat(segmentData[category]) || 0,
    interpretation: getLiftInterpretation(parseFloat(segmentData[category]) || 0)
  }));

  const maxValue = Math.max(...heatmapData.map(item => item.value));
  const minValue = Math.min(...heatmapData.map(item => item.value));

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <TrendingUp className="h-6 w-6 text-purple-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-900">Category Lift Analysis</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Zap className="h-4 w-4 text-yellow-500" />
          <span className="text-sm text-gray-600">Lift values vs baseline</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {heatmapData.map((item, index) => (
          <div 
            key={index} 
            className={`heatmap-cell ${getHeatmapColor(item.value)} rounded-lg p-4 cursor-pointer`}
            title={`${item.category}: ${item.value.toFixed(3)} (${item.interpretation})`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-sm">{item.category}</span>
              <span className="text-xs opacity-75">{item.interpretation}</span>
            </div>
            <div className="text-2xl font-bold">{item.value.toFixed(3)}</div>
            <div className="mt-2 bg-white bg-opacity-20 rounded-full h-2">
              <div 
                className="bg-white bg-opacity-60 h-2 rounded-full"
                style={{ 
                  width: `${((item.value - minValue) / (maxValue - minValue)) * 100}%` 
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-700 mb-3">Lift Interpretation Guide</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-600">Very High (&gt;1.05)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-400 rounded"></div>
            <span className="text-gray-600">High (&gt;1.0)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
            <span className="text-gray-600">Moderate (&gt;0.95)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-orange-400 rounded"></div>
            <span className="text-gray-600">Low (&gt;0.90)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-400 rounded"></div>
            <span className="text-gray-600">Very Low (≤0.90)</span>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-700 mb-2">Key Insights</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          {heatmapData
            .filter(item => item.value > 1.0)
            .map((item, index) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                <span>{item.category} shows strong lift performance ({item.value.toFixed(3)})</span>
              </li>
            ))}
          {heatmapData
            .filter(item => item.value < 0.95)
            .map((item, index) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                <span>{item.category} needs improvement ({item.value.toFixed(3)})</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default LiftHeatmap;
