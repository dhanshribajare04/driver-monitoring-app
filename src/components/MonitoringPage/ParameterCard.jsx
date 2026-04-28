import React from 'react';
import { FaTachometerAlt, FaCar, FaHeart, FaBrain } from 'react-icons/fa';

const iconMap = {
  FaTachometerAlt: FaTachometerAlt,
  FaCar: FaCar,
  FaHeart: FaHeart,
  FaBrain: FaBrain
};

const ParameterCard = ({ name, label, icon, min, max, unit, value, onChange, color }) => {
  const IconComponent = iconMap[icon];
  
  const handleChange = (e) => {
    onChange(name, parseInt(e.target.value));
  };

  const getDisplayValue = () => {
    if (name === 'stress') return `${value}/10`;
    if (name === 'steering') return `${value}°`;
    if (name === 'heartRate') return `${value} bpm`;
    return `${value} km/h`;
  };

  return (
    <div className="parameter-card">
      <div className="parameter-header">
        <h3>
          {IconComponent && <IconComponent style={{ color }} />}
          {label}
        </h3>
      </div>
      <input 
        type="range" 
        className="parameter-input"
        min={min} 
        max={max} 
        value={value} 
        onChange={handleChange}
        style={{ accentColor: color }}
      />
      <div className="parameter-value" style={{ color }}>
        {getDisplayValue()}
      </div>
    </div>
  );
};

export default ParameterCard;