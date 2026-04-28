import React from 'react';
import { FaStopCircle, FaCoffee, FaSpa, FaBolt } from 'react-icons/fa';

const QuickActions = ({ onEmergencyStop, onTakeBreak, onCalmDriver }) => {
  return (
    <div className="chart-container">
      <h3><FaBolt /> Quick Actions</h3>
      <div className="quick-actions">
        <button className="btn btn-danger" onClick={onEmergencyStop}>
          <FaStopCircle /> Emergency Stop
        </button>
        <button className="btn btn-warning" onClick={onTakeBreak}>
          <FaCoffee /> Suggest Break
        </button>
        <button className="btn btn-success" onClick={onCalmDriver}>
          <FaSpa /> Calm Driver
        </button>
      </div>
    </div>
  );
};

export default QuickActions;