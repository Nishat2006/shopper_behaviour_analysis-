import React, { useState, useEffect } from 'react';
import { getDashboardSummary, getSegments } from './api/api';
import SegmentSelector from './components/SegmentSelector';
import PersonaCard from './components/PersonaCard';
import SegmentMetrics from './components/SegmentMetrics';
import SpendChart from './components/SpendChart';
import LiftHeatmap from './components/LiftHeatmap';
import MerchActions from './components/MerchActions';
import { Users, DollarSign, Package, Brain } from 'lucide-react';

function App() {
  const [selectedSegment, setSelectedSegment] = useState('');
  const [segments, setSegments] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [segmentsData, dashboardSummary] = await Promise.all([
          getSegments(),
          getDashboardSummary()
        ]);
        setSegments(segmentsData);
        setDashboardData(dashboardSummary);
        if (segmentsData.length > 0) {
          setSelectedSegment(segmentsData[0]);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="modern-bg min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-6"></div>
          <p className="text-white text-xl font-medium">Loading Dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modern-bg min-h-screen">
      {/* Header */}
      <header className="glass-card border-0 border-b border-slate-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-slate-700 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Shopper Intelligence</h1>
                <p className="text-slate-300 text-sm">Customer Analytics Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              {dashboardData && (
                <>
                  <div className="text-center">
                    <p className="text-slate-400 text-xs uppercase tracking-wide">Segments</p>
                    <p className="text-white text-xl font-bold">{dashboardData.total_segments}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-400 text-xs uppercase tracking-wide">Avg Spend</p>
                    <p className="text-white text-xl font-bold">${dashboardData.avg_spend}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-400 text-xs uppercase tracking-wide">Categories</p>
                    <p className="text-white text-xl font-bold">{dashboardData.total_categories}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Segment Selector */}
        <div className="mb-8 fade-in">
          <SegmentSelector
            segments={segments}
            selectedSegment={selectedSegment}
            onSegmentSelect={setSelectedSegment}
          />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="fade-in" style={{animationDelay: '0.1s'}}>
            <PersonaCard segment={selectedSegment} />
          </div>
          <div className="fade-in" style={{animationDelay: '0.2s'}}>
            <SegmentMetrics segment={selectedSegment} />
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="fade-in" style={{animationDelay: '0.3s'}}>
            <SpendChart segment={selectedSegment} />
          </div>
          <div className="fade-in" style={{animationDelay: '0.4s'}}>
            <LiftHeatmap segment={selectedSegment} />
          </div>
        </div>

        {/* Merchant Actions */}
        <div className="fade-in" style={{animationDelay: '0.5s'}}>
          <MerchActions segment={selectedSegment} />
        </div>
      </main>

      {/* Footer */}
      <footer className="glass-card border-0 border-t border-black/10 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center">
          <p className="text-black-100"> 2024 Shopper Intelligence Platform</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
