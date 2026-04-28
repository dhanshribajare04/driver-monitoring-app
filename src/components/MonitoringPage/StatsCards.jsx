import React from 'react';
import { FaTachometerAlt, FaHeart, FaBrain, FaShieldAlt } from 'react-icons/fa';

const StatsCards = ({ parameters, safetyScore }) => {
  const getScoreClass = () => {
    if (safetyScore >= 80) return 'score-high';
    if (safetyScore >= 60) return 'score-medium';
    return 'score-low';
  };

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon">
          <FaTachometerAlt />
        </div>
        <div className="stat-value">{parameters.speed}</div>
        <div className="stat-label">Speed (km/h)</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">
          <FaHeart />
        </div>
        <div className="stat-value">{parameters.heartRate}</div>
        <div className="stat-label">Heart Rate (bpm)</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">
          <FaBrain />
        </div>
        <div className="stat-value">{parameters.stress}</div>
        <div className="stat-label">Stress Level (/10)</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">
          <FaShieldAlt />
        </div>
        <div className={`stat-value ${getScoreClass()}`}>{safetyScore}</div>
        <div className="stat-label">Safety Score</div>
      </div>
    </div>
  );
};

export default StatsCards;