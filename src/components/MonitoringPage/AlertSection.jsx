import React from 'react';
import { FaExclamationTriangle, FaExclamationCircle, FaCheckCircle } from 'react-icons/fa';

const AlertSection = ({ predictionResult, parameters }) => {
  if (!predictionResult) {
    return (
      <div className="alert safe">
        <div className="alert-header">
          <div className="alert-icon">
            <FaCheckCircle />
          </div>
          <div className="alert-title">Analysis Result</div>
        </div>
        <div className="alert-description">Click "Analyze Driver Behavior" to get prediction results</div>
      </div>
    );
  }

  const { riskLevel, title, description } = predictionResult;
  
  const getIcon = () => {
    switch(riskLevel) {
      case 'danger': return <FaExclamationTriangle />;
      case 'moderate': return <FaExclamationCircle />;
      default: return <FaCheckCircle />;
    }
  };

  return (
    <div className={`alert ${riskLevel} ${riskLevel === 'danger' ? 'alert-pulsing' : ''}`}>
      <div className="alert-header">
        <div className="alert-icon">
          {getIcon()}
        </div>
        <div className="alert-title">{title}</div>
      </div>
      <div className="alert-description">{description}</div>
      <div className="badge-group">
        <span className="badge"><i className="fas fa-tachometer-alt"></i> Speed: {parameters.speed} km/h</span>
        <span className="badge"><i className="fas fa-heart"></i> HR: {parameters.heartRate} bpm</span>
        <span className="badge"><i className="fas fa-brain"></i> Stress: {parameters.stress}/10</span>
      </div>
    </div>
  );
};

export default AlertSection;