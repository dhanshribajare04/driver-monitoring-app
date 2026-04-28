import React, { useState, useEffect, useRef } from 'react';
import './MonitoringPage.css'; 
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
import predictionService from '../../services/predictionService';
import audioService from '../../services/audioService';
import voiceService from '../../services/voiceService';

const MonitoringPage = ({ onBack, isMuted, isCalmingAudioPlaying, setIsCalmingAudioPlaying }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [safetyScore, setSafetyScore] = useState(87);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [backendStatus, setBackendStatus] = useState('checking');
  
  const { parameters, updateParameter, updateStats, getNumericalDataForBackend } = useParameters();
  const { activities, addActivity } = useActivityFeed();
  
  const cameraStreamRef = useRef(null);
  const uploadedImageRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    audioService.initialize();
    voiceService.initialize();
    
    const checkBackend = async () => {
      const isAvailable = await predictionService.checkHealth();
      setBackendStatus(isAvailable ? 'connected' : 'disconnected');
      if (isAvailable) {
        addActivity('Backend AI service connected successfully', 'success');
      } else {
        addActivity('Backend not available. Start Flask server: python app.py', 'warning');
      }
    };
    
    checkBackend();
    addActivity('System initialized successfully', 'success');
    
    return () => {
      audioService.cleanup();
      voiceService.cleanup();
    };
  }, [addActivity]);

  // Update clock every second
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

  // Update safety score when parameters change
  useEffect(() => {
    const newScore = updateStats(parameters);
    setSafetyScore(newScore);
  }, [parameters, updateStats]);

  const captureImageFromSource = async () => {
    // From camera
    if (videoRef.current && videoRef.current.srcObject) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0);
      return new Promise((resolve) => {
        canvas.toBlob((blob) => {
          resolve(blob);
        }, 'image/jpeg', 0.8);
      });
    } 
    // From uploaded image
    else if (uploadedImageRef.current && uploadedImageRef.current.src) {
      const response = await fetch(uploadedImageRef.current.src);
      const blob = await response.blob();
      return blob;
    }
    return null;
  };

  const handleAnalyzeDriver = async () => {
    setIsAnalyzing(true);
    addActivity('Sending data to AI backend for analysis...', 'info');
    
    try {
      const imageBlob = await captureImageFromSource();
      const numericalData = getNumericalDataForBackend();
      
      console.log('Sending to backend - Numerical Data:', numericalData);
      
      let result;
      
      if (imageBlob) {
        // Fusion prediction with image and numerical data
        const imageFile = new File([imageBlob], 'driver-image.jpg', { type: 'image/jpeg' });
        result = await predictionService.predictFusion(imageFile, numericalData);
        console.log('Fusion Prediction Result:', result);
        addActivity('Fusion analysis completed (Image + Sensor Data)', 'success');
      } else {
        // Numerical only prediction
        result = await predictionService.predictNumerical(numericalData);
        console.log('Numerical Prediction Result:', result);
        addActivity('Sensor data analysis completed', 'info');
      }
      
      // Process backend response and update UI
      let riskLevel = 'safe';
      let title = '';
      let description = '';
      let voiceMessage = '';
      
      // Handle fusion result from backend
      if (result.fusion_result) {
        const fusionResult = result.fusion_result.toLowerCase();
        
        if (fusionResult.includes('critical') || fusionResult.includes('drowsy') || fusionResult.includes('🚨')) {
          riskLevel = 'danger';
          title = '🚨 CRITICAL ALERT - Driver Drowsiness Detected';
          description = result.fusion_result;
          voiceMessage = 'Critical alert! Driver drowsiness detected. Please pull over immediately and take a rest.';
          audioService.playAlertSound('danger');
        } 
        else if (fusionResult.includes('warning') || fusionResult.includes('risky') || fusionResult.includes('⚠️')) {
          riskLevel = 'moderate';
          title = '⚠️ WARNING - Risky Behavior Detected';
          description = result.fusion_result;
          voiceMessage = 'Warning! Risky driving behavior detected. Please pay attention to the road.';
          audioService.playAlertSound('moderate');
        }
        else if (fusionResult.includes('safe') || fusionResult.includes('alert') || fusionResult.includes('✅')) {
          riskLevel = 'safe';
          title = '✅ SAFE - Driver Alert';
          description = result.fusion_result;
          voiceMessage = 'Good job! Safe driving detected. Keep up the good work.';
          // Optional: play success sound for safe driving
          // audioService.playSuccessSound();
        }
        else {
          riskLevel = 'moderate';
          title = '⚠️ General Warning';
          description = result.fusion_result;
          voiceMessage = 'Please pay attention to your driving.';
          audioService.playAlertSound('moderate');
        }
      } 
      // Handle RF prediction only
      else if (result.rf_prediction) {
        const rfPred = result.rf_prediction.toLowerCase();
        
        if (rfPred === 'drowsy') {
          riskLevel = 'danger';
          title = '🚨 CRITICAL - Driver Drowsiness Detected';
          description = 'Driver showing signs of drowsiness based on sensor data';
          voiceMessage = 'Critical alert! You are showing signs of drowsiness. Please pull over and rest immediately.';
          audioService.playAlertSound('danger');
        } 
        else if (rfPred === 'distracted') {
          riskLevel = 'moderate';
          title = '⚠️ WARNING - Distracted Driving';
          description = 'Driver showing signs of distraction';
          voiceMessage = 'Warning! You seem distracted. Please focus on the road.';
          audioService.playAlertSound('moderate');
        } 
        else {
          riskLevel = 'safe';
          title = '✅ SAFE - Driver Alert';
          description = 'Driver is attentive and focused';
          voiceMessage = 'Great! You are driving safely. Stay alert and continue safe driving.';
        }
      }
      // Handle CNN prediction only
      else if (result.cnn_prediction) {
        const cnnPred = result.cnn_prediction.toLowerCase();
        
        if (cnnPred === 'closed_eyes') {
          riskLevel = 'danger';
          title = '🚨 CRITICAL - Eyes Closed Detected';
          description = 'Driver detected with eyes closed';
          voiceMessage = 'Critical alert! Your eyes are closed. Please open your eyes and stay awake.';
          audioService.playAlertSound('danger');
        } 
        else if (cnnPred === 'yawn') {
          riskLevel = 'moderate';
          title = '⚠️ WARNING - Yawning Detected';
          description = 'Driver detected yawning';
          voiceMessage = 'Warning! You are yawning. Consider taking a break soon.';
          audioService.playAlertSound('moderate');
        }
        else if (cnnPred === 'open_eyes') {
          riskLevel = 'safe';
          title = '✅ SAFE - Eyes Open';
          description = 'Driver eyes open and attentive';
          voiceMessage = 'Good! Your eyes are open and you are attentive. Keep driving safely.';
        }
        else if (cnnPred === 'not_yawn') {
          riskLevel = 'safe';
          title = '✅ SAFE - Normal';
          description = 'Driver appears normal and attentive';
          voiceMessage = 'Safe driving detected. You appear focused and alert.';
        }
        else {
          riskLevel = 'safe';
          title = '✅ SAFE - Normal';
          description = 'Driver appears normal';
          voiceMessage = 'Safe driving detected. Continue driving safely.';
        }
      }
      
      // Update prediction result in UI
      setPredictionResult({ 
        riskLevel, 
        title, 
        description, 
        fullResponse: result 
      });
      
      // Voice alerts based on risk level
      if (riskLevel === 'danger') {
        // Stop calming audio if playing during danger
        if (isCalmingAudioPlaying) {
          setIsCalmingAudioPlaying(false);
          audioService.stopCalmingAudio();
        }
        // Speak danger message with critical urgency
        voiceService.speakAlert('danger', voiceMessage);
        // Reduce safety score
        setSafetyScore(Math.max(0, safetyScore - 30));
        // Add to activity feed
        addActivity(`🔴 ${title}`, 'danger');
      } 
      else if (riskLevel === 'moderate') {
        // Stop calming audio if playing during warning
        if (isCalmingAudioPlaying) {
          setIsCalmingAudioPlaying(false);
          audioService.stopCalmingAudio();
        }
        // Speak warning message with high urgency
        voiceService.speakAlert('moderate', voiceMessage);
        // Reduce safety score
        setSafetyScore(Math.max(0, safetyScore - 15));
        // Add to activity feed
        addActivity(`🟡 ${title}`, 'warning');
      } 
      else {
        // Safe driving - speak positive message with calm urgency
        voiceService.speak(voiceMessage, 'calm');
        // Increase safety score
        setSafetyScore(Math.min(100, safetyScore + 5));
        // Add to activity feed
        addActivity(`🟢 ${title}`, 'success');
      }
      
      // Add detailed prediction info to activity feed
      if (result.cnn_prediction) {
        addActivity(`CNN Analysis: ${result.cnn_prediction}`, 'info');
      }
      if (result.rf_prediction) {
        addActivity(`RF Analysis: ${result.rf_prediction}`, 'info');
      }
      
    } catch (error) {
      console.error('Analysis error:', error);
      addActivity(`Backend error: ${error.message}`, 'danger');
      
      // Error voice alert
      voiceService.speak('Unable to connect to AI backend. Please check if the server is running.', 'high');
      
      setPredictionResult({ 
        riskLevel: 'danger', 
        title: '⚠️ Backend Connection Error', 
        description: `Cannot connect to backend. Make sure Flask server is running at http://localhost:5000` 
      });
    }
    
    setIsAnalyzing(false);
  };

  const handleGenerateReport = () => {
    const reportContent = `
╔══════════════════════════════════════════════════════════════╗
║               DRIVER BEHAVIOR ANALYSIS REPORT                ║
╚══════════════════════════════════════════════════════════════╝

Generated: ${new Date().toLocaleString()}
Report ID: DB-${Date.now()}

REAL-TIME PARAMETERS:
──────────────────────────────────────────────────────────────
• Speed:           ${parameters.speed} km/h
• Steering Angle:  ${parameters.steering}°
• Heart Rate:      ${parameters.heartRate} bpm
• Stress Level:    ${parameters.stress}/10
• Blood Pressure:  ${parameters.bloodPressure || 'Not recorded'}
• Safety Score:    ${safetyScore}/100

ANALYSIS RESULT:
──────────────────────────────────────────────────────────────
${predictionResult ? `${predictionResult.title}\n${predictionResult.description}` : 'No analysis performed'}

RECENT ACTIVITIES:
──────────────────────────────────────────────────────────────
${activities.slice(0, 5).map(a => `• ${a.time} - ${a.message}`).join('\n')}

System: AI-Powered Driver Behavior Monitoring System
    `;
    
    // Download report
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    addActivity('Driver report generated and downloaded', 'success');
    voiceService.speak('Driver behavior report generated successfully.', 'normal');
  };

  const handleEmergencyStop = () => {
    if (window.confirm('Are you sure you want to initiate emergency stop?')) {
      audioService.playAlertSound('danger');
      addActivity('EMERGENCY STOP activated', 'danger');
      voiceService.speakAlert('danger', 'Emergency stop initiated. Please pull over safely.');
      
      // Visual feedback
      document.body.style.backgroundColor = '#ff4444';
      setTimeout(() => {
        document.body.style.backgroundColor = '';
      }, 1000);
    }
  };

  const handleTakeBreak = () => {
    audioService.playAlertSound('moderate');
    addActivity('Break suggested to driver', 'warning');
    voiceService.speak('It is recommended to take a short break for safety.', 'high');
    
    setTimeout(() => {
      if (window.confirm('Would you like to play calming sounds during your break?')) {
        setIsCalmingAudioPlaying(true);
      }
    }, 1500);
  };

  const handleCalmDriver = () => {
    setIsCalmingAudioPlaying(true);
    addActivity('Calming audio activated', 'success');
    voiceService.speak('Playing calming sounds to help you relax.', 'calm');
  };

  const handleToggleVoice = () => {
    const newState = voiceService.toggleEnabled();
    setIsVoiceEnabled(newState);
  };

  const handleTestVoice = () => {
    voiceService.speak('Voice alert system is working properly. You will receive spoken warnings for dangerous driving conditions.', 'normal');
  };

  return (
    <div className="monitoring-container">
      <MonitoringHeader onBack={onBack} />
      
      <div className="current-time">
        <i className="fas fa-clock"></i> {currentTime.toLocaleTimeString()} | {currentTime.toLocaleDateString()}
      </div>
      
      {/* Backend Status */}
      <div className={`backend-status ${backendStatus}`}>
        {backendStatus === 'connected' ? (
          <><i className="fas fa-check-circle"></i> AI Backend Connected - Ready</>
        ) : backendStatus === 'disconnected' ? (
          <><i className="fas fa-exclamation-triangle"></i> AI Backend Disconnected - Run: python app.py</>
        ) : (
          <><i className="fas fa-spinner fa-spin"></i> Connecting to AI Backend...</>
        )}
      </div>
      
      {/* Stats Cards */}
      <StatsCards parameters={parameters} safetyScore={safetyScore} />
      
      {/* Voice Controls */}
      <VoiceControls 
        isVoiceEnabled={isVoiceEnabled}
        onToggleVoice={handleToggleVoice}
        onTestVoice={handleTestVoice}
      />
      
      {/* Main Grid */}
      <div className="main-grid">
        <div className="main-content">
          <CameraSection 
            cameraRef={cameraStreamRef}
            uploadedImageRef={uploadedImageRef}
            videoRef={videoRef}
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