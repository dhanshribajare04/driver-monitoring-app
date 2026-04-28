import { useState, useCallback, useEffect } from 'react';

export const useVoiceAlerts = () => {
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [speechSynth, setSpeechSynth] = useState(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSpeechSynth(window.speechSynthesis);
    } else {
      console.warn('Text-to-speech not supported');
      setIsVoiceEnabled(false);
    }
  }, []);

  const speakAlert = useCallback((message, urgency = 'normal') => {
    if (!isVoiceEnabled || !speechSynth) return;
    
    speechSynth.cancel();
    
    const utterance = new SpeechSynthesisUtterance(message);
    
    switch(urgency) {
      case 'high':
        utterance.rate = 1.1;
        utterance.pitch = 1.2;
        utterance.volume = 1.0;
        break;
      case 'critical':
        utterance.rate = 1.3;
        utterance.pitch = 1.4;
        utterance.volume = 1.0;
        break;
      default:
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 0.8;
    }
    
    utterance.onerror = (event) => {
      console.error('Voice alert error:', event.error);
    };
    
    speechSynth.speak(utterance);
  }, [isVoiceEnabled, speechSynth]);

  const stopVoiceAlerts = useCallback(() => {
    if (speechSynth) {
      speechSynth.cancel();
    }
  }, [speechSynth]);

  const toggleVoiceAlerts = useCallback(() => {
    setIsVoiceEnabled(prev => {
      const newState = !prev;
      if (!newState) {
        stopVoiceAlerts();
      }
      return newState;
    });
  }, [stopVoiceAlerts]);

  const testVoiceAlerts = useCallback(() => {
    if (!isVoiceEnabled) {
      alert('Please enable voice alerts first!');
      return;
    }
    speakAlert("This is a voice alert test. The system is working properly.", 'normal');
  }, [isVoiceEnabled, speakAlert]);

  return { isVoiceEnabled, speakAlert, stopVoiceAlerts, toggleVoiceAlerts, testVoiceAlerts };
};