import React, { useState, useEffect } from 'react';
import { getSpendData } from '../api/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign } from 'lucide-react';

const SpendChart = ({ segment }) => {
  const [spendData, setSpendData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSpendData = async () => {
      try {
        const data = await getSpendData();
        setSpendData(data);
      } catch (error) {
        console.error('Error loading spend data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSpendData();
  }, []);

  const getSegmentData = () => {
    if (!segment || spendData.length === 0) return [];
    
    const segmentData = spendData.find(item => item.segment_name === segment);
    if (!segmentData) return [];

    const categories = ['Accessories', 'Clothing', 'Footwear', 'Outerwear'];
    return categories.map(category => ({
      category,
      spend: parseFloat(segmentData[category]) || 0
    }));
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{label}</p>
          <p className="text-green-600 font-medium">
            ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="chart-container h-80 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const data = getSegmentData();
  if (data.length === 0) {
    return (
      <div className="chart-container h-80 flex items-center justify-center">
        <p className="text-gray-500">No spend data available</p>
      </div>
    );
  }

  const totalSpend = data.reduce((sum, item) => sum + item.spend, 0);
  const avgSpend = totalSpend / data.length;

  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <DollarSign className="h-6 w-6 text-green-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-900">Category Spend Analysis</h3>
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="text-center">
            <p className="text-gray-500">Total Spend</p>
            <p className="font-bold text-green-600">${totalSpend.toFixed(2)}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500">Average</p>
            <p className="font-bold text-blue-600">${avgSpend.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="category" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
            label={{ value: 'Spend ($)', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="spend" 
            fill="url(#colorGradient)" 
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="100%" stopColor="#059669" stopOpacity={0.6}/>
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {data.map((item, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">{item.category}</span>
              <span className="text-sm font-bold text-green-600">${item.spend.toFixed(2)}</span>
            </div>
            <div className="mt-1 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                style={{ width: `${(item.spend / totalSpend) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpendChart;
