import React, { useState, useEffect } from 'react';
import { getAnalyticsBySegment } from '../api/api';
import { DollarSign, TrendingUp, Users, ShoppingCart, Target, AlertCircle } from 'lucide-react';

const SegmentMetrics = ({ segment }) => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      if (segment) {
        try {
          const data = await getAnalyticsBySegment(segment);
          setAnalytics(data);
        } catch (error) {
          console.error('Error loading analytics:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadAnalytics();
  }, [segment]);

  if (loading) {
    return (
      <div className="metric-card rounded-xl shadow-lg p-6 h-64 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="metric-card rounded-xl shadow-lg p-6 h-64 flex items-center justify-center">
        <p className="text-gray-500">No analytics data available</p>
      </div>
    );
  }

  const metrics = [
    {
      title: 'Average Spend',
      value: `$${analytics.avg_spend}`,
      icon: <DollarSign className="h-5 w-5 text-green-600" />,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Price Sensitivity',
      value: analytics.price_sensitivity === 1.0 ? 'High' : 'Low',
      icon: <TrendingUp className="h-5 w-5 text-blue-600" />,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Exploration Score',
      value: analytics.exploration_score.toFixed(2),
      icon: <Users className="h-5 w-5 text-purple-600" />,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Loyalty Score',
      value: analytics.loyalty_score.toFixed(2),
      icon: <ShoppingCart className="h-5 w-5 text-orange-600" />,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const getScoreColor = (score, type) => {
    if (type === 'exploration') {
      if (score > 0.7) return 'text-green-600';
      if (score > 0.3) return 'text-yellow-600';
      return 'text-red-600';
    }
    if (type === 'loyalty') {
      if (score > 0.7) return 'text-green-600';
      if (score > 0.3) return 'text-yellow-600';
      return 'text-red-600';
    }
    return 'text-gray-600';
  };

  return (
    <div className="metric-card rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Target className="h-6 w-6 text-purple-600 mr-2" />
        <h3 className="text-xl font-bold text-gray-900">Segment Analytics</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className={`${metric.bgColor} rounded-lg p-4 hover-scale`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">{metric.title}</span>
              {metric.icon}
            </div>
            <div className={`text-2xl font-bold ${
              metric.title === 'Exploration Score' ? getScoreColor(metric.value, 'exploration') :
              metric.title === 'Loyalty Score' ? getScoreColor(metric.value, 'loyalty') :
              'text-gray-900'
            }`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-4">
        <div className="flex items-center mb-3">
          <AlertCircle className="h-4 w-4 text-purple-600 mr-2" />
          <span className="font-semibold text-gray-700">Recommended Action</span>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{analytics.recommended_action}</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-medium text-gray-600">Expected Spend (No Discount)</span>
            <div className="text-xl font-bold text-gray-900">
              ${analytics.expected_spend_no_discount}
            </div>
          </div>
          {analytics.expected_spend_no_discount > 0 && (
            <div className="text-right">
              <span className="text-sm font-medium text-gray-600">Current Avg Spend</span>
              <div className="text-xl font-bold text-green-600">
                ${analytics.avg_spend}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SegmentMetrics;
