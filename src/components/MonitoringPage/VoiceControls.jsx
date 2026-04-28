import React from 'react';
import { FaBullhorn, FaVolumeUp, FaVolumeMute, FaPlay } from 'react-icons/fa';

const VoiceControls = ({ isVoiceEnabled, onToggleVoice, onTestVoice }) => {
  return (
    <div className="voice-controls">
      <h4><FaBullhorn /> Voice Alerts</h4>
      <div className="voice-controls-buttons">
        <button 
          className={`btn ${isVoiceEnabled ? 'btn-success' : 'btn-secondary'}`} 
          onClick={onToggleVoice}
        >
          {isVoiceEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
          {isVoiceEnabled ? ' Voice On' : ' Voice Off'}
        </button>
        <button className="btn btn-warning" onClick={onTestVoice}>
          <FaPlay /> Test Voice
        </button>
        <span className="voice-info">
          Get spoken warnings for dangerous driving conditions like high speed, stress, and heart rate.
        </span>
      </div>
    </div>
  );
};

export default VoiceControls;