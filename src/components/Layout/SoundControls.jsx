import React from 'react';
import { FaVolumeUp, FaVolumeMute, FaSpa } from 'react-icons/fa';
import './Layout.css';

const SoundControls = ({ isMuted, setIsMuted, isCalmingAudioPlaying, setIsCalmingAudioPlaying }) => {
  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleCalmingAudio = () => {
    setIsCalmingAudioPlaying(!isCalmingAudioPlaying);
  };

  return (
    <div className="sound-controls">
      <button 
        className={`sound-btn ${isMuted ? 'muted' : ''}`} 
        onClick={toggleMute}
        title="Toggle Sound"
      >
        {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
      </button>
      <button 
        className={`sound-btn ${isCalmingAudioPlaying ? 'playing' : ''}`} 
        onClick={toggleCalmingAudio}
        title="Play Calming Sounds"
      >
        <FaSpa />
      </button>
    </div>
  );
};

export default SoundControls;