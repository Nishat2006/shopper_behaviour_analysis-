import React, { useState, useEffect } from 'react';
import { getMerchPlaybook, getPersonaBySegment } from '../api/api';
import { ShoppingCart, Target, Lightbulb, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const MerchActions = ({ segment }) => {
  const [playbook, setPlaybook] = useState([]);
  const [persona, setPersona] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (segment) {
        try {
          const [playbookData, personaData] = await Promise.all([
            getMerchPlaybook(),
            getPersonaBySegment(segment)
          ]);
          setPlaybook(playbookData);
          setPersona(personaData);
        } catch (error) {
          console.error('Error loading data:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadData();
  }, [segment]);

  const getSegmentActions = () => {
    if (!segment || playbook.length === 0) return [];
    
    return playbook.filter(item => 
      item.segment_name && item.segment_name.toLowerCase() === segment.toLowerCase()
    );
  };

  const getActionIcon = (actionType) => {
    switch (actionType?.toLowerCase()) {
      case 'discount':
      case 'promotion':
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case 'campaign':
      case 'marketing':
        return <Target className="h-5 w-5 text-blue-600" />;
      case 'strategy':
      case 'recommendation':
        return <Lightbulb className="h-5 w-5 text-yellow-600" />;
      case 'warning':
      case 'risk':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return <ShoppingCart className="h-5 w-5 text-purple-600" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'border-red-200 bg-red-50';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50';
      case 'low':
        return 'border-green-200 bg-green-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="metric-card rounded-xl shadow-lg p-6 h-64 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const segmentActions = getSegmentActions();
  const recommendedAction = persona?.recommended_action;

  return (
    <div className="metric-card rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <ShoppingCart className="h-6 w-6 text-purple-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-900">Merchant Actions & Playbook</h3>
        </div>
        <span className="text-sm text-gray-500">
          {segmentActions.length} actions available
        </span>
      </div>

      {/* Primary Recommendation */}
      {recommendedAction && (
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg p-4 mb-6">
          <div className="flex items-center mb-2">
            <CheckCircle className="h-5 w-5 mr-2" />
            <h4 className="font-bold text-lg">Primary Recommendation</h4>
          </div>
          <p className="text-white leading-relaxed">{recommendedAction}</p>
        </div>
      )}

      {/* Action Items */}
      {segmentActions.length > 0 ? (
        <div className="space-y-4">
          {segmentActions.map((action, index) => (
            <div 
              key={index} 
              className={`border-l-4 rounded-lg p-4 hover-scale ${getPriorityColor(action.priority)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="mt-1">
                    {getActionIcon(action.action_type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">
                        {action.action_title || action.action || `Action ${index + 1}`}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(action.priority)}`}>
                        {action.priority || 'Medium'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-2">
                      {action.description || action.action_description || 'No description available'}
                    </p>
                    
                    {/* Additional Details */}
                    {action.expected_impact && (
                      <div className="bg-white bg-opacity-60 rounded p-2 text-sm">
                        <span className="font-medium text-gray-700">Expected Impact:</span>
                        <span className="text-gray-600 ml-2">{action.expected_impact}</span>
                      </div>
                    )}
                    
                    {action.timeline && (
                      <div className="bg-white bg-opacity-60 rounded p-2 text-sm mt-1">
                        <span className="font-medium text-gray-700">Timeline:</span>
                        <span className="text-gray-600 ml-2">{action.timeline}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No specific merchant actions available for this segment</p>
          <p className="text-sm text-gray-400 mt-1">Check the primary recommendation above</p>
        </div>
      )}

      {/* Quick Actions Summary */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-700 mb-3">Quick Actions Summary</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600">Target: {segment}</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="text-gray-600">Actions: {segmentActions.length}</span>
          </div>
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 text-purple-600" />
            <span className="text-gray-600">Risk: {persona?.risk || 'Unknown'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchActions;
