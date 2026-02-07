import React, { useState, useEffect } from 'react';
import { getPersonaBySegment } from '../api/api';
import { User, AlertTriangle } from 'lucide-react';

const PersonaCard = ({ segment }) => {
  const [persona, setPersona] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPersona = async () => {
      if (segment) {
        try {
          const data = await getPersonaBySegment(segment);
          setPersona(data);
        } catch (error) {
          console.error('Error loading persona:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadPersona();
  }, [segment]);

  if (loading) {
    return (
      <div className="glass-card p-6 h-64 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!persona) {
    return (
      <div className="glass-card p-6 h-64 flex items-center justify-center">
        <p className="text-gray-500">No persona data available</p>
      </div>
    );
  }

  const getRiskColor = (risk) => {
    if (risk.toLowerCase().includes('churn')) return 'status-high';
    if (risk.toLowerCase().includes('low')) return 'status-low';
    if (risk.toLowerCase().includes('brand')) return 'status-medium';
    return 'status-medium';
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <User className="h-5 w-5 text-blue-600 mr-3" />
          <h3 className="text-lg font-semibold text-gray-900">Persona Profile</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(persona.risk)}`}>
          {persona.risk}
        </span>
      </div>

      <div className="space-y-4">
        <div className="text-center pb-4 border-b border-gray-200">
          <h4 className="text-xl font-bold text-gray-900 mb-1">{persona.persona_title}</h4>
          <p className="text-sm text-gray-500">{persona.segment_name}</p>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <div className="flex items-center mb-2">
            <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
            <span className="font-medium text-slate-700 text-sm">Core Motivation</span>
          </div>
          <p className="text-slate-600 text-sm">{persona.core_motivation}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <div className="w-4 h-4 bg-gray-600 rounded mr-2"></div>
            <span className="font-medium text-slate-700 text-sm">Key Traits</span>
          </div>
          <p className="text-slate-600 text-sm">{persona.key_traits}</p>
        </div>

        <div className="bg-emerald-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <div className="w-4 h-4 bg-emerald-600 rounded mr-2"></div>
            <span className="font-medium text-slate-700 text-sm">Buying Trigger</span>
          </div>
          <p className="text-slate-600 text-sm">{persona.buying_trigger}</p>
        </div>

        <div className="bg-amber-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 mr-2" />
            <span className="font-medium text-slate-700 text-sm">Category Behavior</span>
          </div>
          <p className="text-slate-600 text-sm">{persona.category_behavior}</p>
        </div>
      </div>
    </div>
  );
};

export default PersonaCard;
