import React from 'react';
import { Users } from 'lucide-react';

const SegmentSelector = ({ segments, selectedSegment, onSegmentSelect }) => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center mb-6">
        <Users className="h-5 w-5 text-blue-600 mr-3" />
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Customer Segments</h2>
          <p className="text-sm text-gray-600">Select a segment to analyze</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {segments.map((segment) => (
          <button
            key={segment}
            onClick={() => onSegmentSelect(segment)}
            className={`segment-btn p-4 text-white font-medium transition-all ${
              selectedSegment === segment ? 'active' : ''
            }`}
          >
            <div className="text-center">
              <div className="text-xs opacity-80 mb-1">SEGMENT</div>
              <div className="font-semibold">{segment}</div>
            </div>
          </button>
        ))}
      </div>

      {selectedSegment && (
        <div className="mt-6 p-4 bg-slate-100 rounded-lg border border-slate-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Currently Selected</p>
              <p className="text-lg font-bold text-black">{selectedSegment}</p>
            </div>
            <div className="w-3 h-3 bg-emerald-500 rounded-full pulse-dot"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SegmentSelector;
