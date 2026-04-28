import React, { useState } from 'react';
import ParameterCard from './ParameterCard';

const ParametersGrid = ({ parameters, onParameterChange }) => {
  const [bloodPressure, setBloodPressure] = useState('');

  const handleBloodPressureUpdate = () => {
    if (bloodPressure) {
      onParameterChange('bloodPressure', bloodPressure);
    }
  };

  const parameterConfigs = [
    { name: 'speed', label: 'Speed', icon: 'FaTachometerAlt', min: 0, max: 120, unit: 'km/h', color: '#4361ee' },
    { name: 'steering', label: 'Steering Angle', icon: 'FaCar', min: -45, max: 45, unit: '°', color: '#4cc9f0' },
    { name: 'heartRate', label: 'Heart Rate', icon: 'FaHeart', min: 60, max: 120, unit: 'bpm', color: '#e63946' },
    { name: 'stress', label: 'Stress Level', icon: 'FaBrain', min: 1, max: 10, unit: '/10', color: '#f72585' }
  ];

  return (
    <div className="parameters-grid">
      {parameterConfigs.map(config => (
        <ParameterCard
          key={config.name}
          {...config}
          value={parameters[config.name]}
          onChange={onParameterChange}
        />
      ))}
      
      <div className="parameter-card" style={{ gridColumn: '1 / -1' }}>
        <div className="parameter-header">
          <h3><i className="fas fa-heartbeat"></i> Blood Pressure</h3>
        </div>
        <input 
          type="text" 
          className="blood-pressure-input" 
          placeholder="e.g., 120/80"
          value={bloodPressure}
          onChange={(e) => setBloodPressure(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleBloodPressureUpdate} style={{ marginTop: '10px' }}>
          <i className="fas fa-save"></i> Update Blood Pressure
        </button>
      </div>
    </div>
  );
};

export default ParametersGrid;