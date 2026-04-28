import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';

const MonitoringHeader = ({ onBack }) => {
  return (
    <div className="monitoring-header">
      <div className="header-left">
        <h2>Driver Behavior Monitoring Dashboard</h2>
        <p>Real-time analysis and safety monitoring</p>
      </div>
      <div className="status-indicator">
        <div className="status-dot"></div>
        <span>System Active</span>
      </div>
      <button className="back-button" onClick={onBack}>
        <FaArrowLeft /> Back to Home
      </button>
    </div>
  );
};

export default MonitoringHeader;