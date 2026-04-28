import React, { useState, useEffect, useRef } from 'react';
import MonitoringHeader from './MonitoringHeader';
import StatsCards from './StatsCards';
import CameraSection from './CameraSection';
import ParametersGrid from './ParametersGrid';
import AlertSection from './AlertSection';
import VoiceControls from './VoiceControls';
import TabsSection from './TabsSection';
import QuickActions from './QuickActions';
import ActivityFeed from './ActivityFeed';
import { useParameters } from '../../hooks/useParameters';
import { useActivityFeed } from '../../hooks/useActivityFeed';
import audioService from '../../services/audioService';
import voiceService from '../../services/voiceService';
import './MonitoringPage.css';

const MonitoringPage = ({ onBack, isMuted, isCalmingAudioPlaying, setIsCalmingAudioPlaying }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [safetyScore, setSafetyScore] = useState(87);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  
  const { parameters, updateParameter, updateStats } = useParameters();
  const { activities, addActivity } = useActivityFeed();
  
  const cameraRef = useRef(null);
  const uploadedImageRef = useRef(null);

  // Initialize services
  useEffect(() => {
    audioService.initialize();
    voiceService.initialize();
    
    addActivity('System initialized successfully', 'success');
    
    return () => {
      audioService.cleanup();
      voiceService.cleanup();
    };
  }, [addActivity]);

  // Update time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Handle calming audio
  useEffect(() => {
    if (isCalmingAudioPlaying) {
      audioService.playCalmingAudio();
    } else {
      audioService.stopCalmingAudio();
    }
  }, [isCalmingAudioPlaying]);

  // Update safety score
  useEffect(() => {
    const newScore = updateStats(parameters);
    setSafetyScore(newScore);
  }, [parameters, updateStats]);

  const handleAnalyzeDriver = async () => {
    setIsAnalyzing(true);
    addActivity('Analyzing driver behavior...', 'info');
    
    // Simulate analysis delay
    setTimeout(() => {
      const speedRisk = parameters.speed > 80 ? 2 : parameters.speed > 60 ? 1 : 0;
      const heartRateRisk = parameters.heartRate > 100 ? 2 : parameters.heartRate > 85 ? 1 : 0;
      const stressRisk = parameters.stress > 7 ? 2 : parameters.stress > 4 ? 1 : 0;
      const totalRisk = speedRisk + heartRateRisk + stressRisk;
      
      let riskLevel, title, description;
      
      if (totalRisk >= 4) {
        riskLevel = 'danger';
        title = '🚨 CRITICAL - Driver Drowsiness Detected';
        description = 'High-risk driving behavior detected! Immediate action required. Please pull over and rest.';
        voiceService.speakAlert('danger', 'Driver drowsiness detected. Please pull over immediately.');
        audioService.playAlertSound('danger');
      } else if (totalRisk >= 2) {
        riskLevel = 'moderate';
        title = '⚠ WARNING - Risky Behavior Detected';
        description = 'Driver showing concerning signs. Consider taking a short break.';
        voiceService.speakAlert('moderate', 'Risky behavior detected. Consider taking a break.');
        audioService.playAlertSound('moderate');
      } else {
        riskLevel = 'safe';
        title = '✅ SAFE - Driver Alert';
        description = 'Driver behavior is within normal parameters.';
      }
      
      setPredictionResult({ riskLevel, title, description });
      addActivity(`Analysis complete: ${title}`, riskLevel);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleGenerateReport = () => {
    const reportData = {
      parameters,
      safetyScore,
      activities,
      predictionResult,
      timestamp: new Date()
    };
    
    // Generate report (you can implement this)
    addActivity('Comprehensive driver report generated', 'success');
    voiceService.speak('Driver behavior report generated successfully.', 'normal');
  };

  const handleEmergencyStop = () => {
    if (window.confirm('Are you sure you want to initiate emergency stop?')) {
      audioService.playAlertSound('danger');
      addActivity('EMERGENCY STOP activated', 'danger');
      voiceService.speakAlert('danger', 'Emergency stop initiated. Activating safety protocols.');
      
      document.body.style.backgroundColor = '#ff4444';
      setTimeout(() => {
        document.body.style.backgroundColor = '';
      }, 1000);
    }
  };

  const handleTakeBreak = () => {
    audioService.playAlertSound('moderate');
    addActivity('Break suggested to driver', 'warning');
    voiceService.speak('Break suggested. Rest is important for safety.', 'high');
    
    setTimeout(() => {
      if (window.confirm('Would you like to play calming sounds?')) {
        setIsCalmingAudioPlaying(true);
      }
    }, 1500);
  };

  const handleCalmDriver = () => {
    setIsCalmingAudioPlaying(true);
    addActivity('Calming audio activated for driver relaxation', 'success');
    voiceService.speak('Calming sounds activated to help you relax.', 'calm');
  };

  const handleToggleVoice = () => {
    const newState = voiceService.toggleEnabled();
    setIsVoiceEnabled(newState);
  };

  const handleTestVoice = () => {
    voiceService.speak('This is a voice alert test. The system is working properly.', 'normal');
  };

  return (
    <div className="monitoring-container">
      <MonitoringHeader onBack={onBack} />
      
      <div className="current-time">
        <i className="fas fa-clock"></i> {currentTime.toLocaleTimeString()} | {currentTime.toLocaleDateString()}
      </div>
      
      <StatsCards parameters={parameters} safetyScore={safetyScore} />
      
      <VoiceControls 
        isVoiceEnabled={isVoiceEnabled}
        onToggleVoice={handleToggleVoice}
        onTestVoice={handleTestVoice}
      />
      
      <div className="main-grid">
        <div className="main-content">
          <CameraSection 
            cameraRef={cameraRef}
            uploadedImageRef={uploadedImageRef}
            onAnalyze={handleAnalyzeDriver}
            onGenerateReport={handleGenerateReport}
            isAnalyzing={isAnalyzing}
          />
          
          <ParametersGrid 
            parameters={parameters}
            onParameterChange={updateParameter}
          />
          
          <AlertSection 
            predictionResult={predictionResult}
            parameters={parameters}
          />
          
          <TabsSection parameters={parameters} />
        </div>
        
        <div className="sidebar">
          <QuickActions 
            onEmergencyStop={handleEmergencyStop}
            onTakeBreak={handleTakeBreak}
            onCalmDriver={handleCalmDriver}
          />
          
          <ActivityFeed activities={activities} />
        </div>
      </div>
    </div>
  );
};

export default MonitoringPage;