import React, { useState } from 'react';
import TimeSeriesChart from '../Charts/TimeSeriesChart';
import PerformanceChart from '../Charts/PerformanceChart';
import RiskChart from '../Charts/RiskChart';
import { FaChartLine, FaChartBar, FaExclamationTriangle } from 'react-icons/fa';

const TabsSection = ({ parameters }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: 'Real-time Metrics', icon: FaChartLine },
    { id: 1, label: 'Performance', icon: FaChartBar },
    { id: 2, label: 'Risk Assessment', icon: FaExclamationTriangle }
  ];

  return (
    <div className="tabs-section">
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon /> {tab.label}
          </button>
        ))}
      </div>
      
      <div className="tab-content" style={{ display: activeTab === 0 ? 'block' : 'none' }}>
        <div className="chart-container">
          <h3><FaChartLine /> Real-time Metrics Over Time</h3>
          <TimeSeriesChart parameters={parameters} />
        </div>
      </div>
      
      <div className="tab-content" style={{ display: activeTab === 1 ? 'block' : 'none' }}>
        <div className="chart-container">
          <h3><FaChartBar /> Driver Performance Metrics</h3>
          <PerformanceChart parameters={parameters} />
        </div>
      </div>
      
      <div className="tab-content" style={{ display: activeTab === 2 ? 'block' : 'none' }}>
        <div className="chart-container">
          <h3><FaExclamationTriangle /> Risk Level Assessment</h3>
          <RiskChart parameters={parameters} />
        </div>
      </div>
    </div>
  );
};

export default TabsSection;