import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage/LandingPage';
import MonitoringPage from './components/MonitoringPage/MonitoringPage';
import SoundControls from './components/Layout/SoundControls';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isMuted, setIsMuted] = useState(false);
  const [isCalmingAudioPlaying, setIsCalmingAudioPlaying] = useState(false);

  const showLandingPage = () => setCurrentPage('landing');
  const showMonitoringPage = () => setCurrentPage('monitoring');

  return (
    <div className="app">
      <SoundControls 
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        isCalmingAudioPlaying={isCalmingAudioPlaying}
        setIsCalmingAudioPlaying={setIsCalmingAudioPlaying}
      />
      
      {currentPage === 'landing' && (
        <LandingPage onStartMonitoring={showMonitoringPage} />
      )}
      
      {currentPage === 'monitoring' && (
        <MonitoringPage 
          onBack={showLandingPage}
          isMuted={isMuted}
          isCalmingAudioPlaying={isCalmingAudioPlaying}
          setIsCalmingAudioPlaying={setIsCalmingAudioPlaying}
        />
      )}
    </div>
  );
}

export default App;