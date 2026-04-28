import { useRef, useCallback, useEffect } from 'react';

export const useAudio = (isMuted) => {
  const calmingAudioRef = useRef(null);
  const alertAudioRef = useRef(null);
  const dangerAudioRef = useRef(null);

  useEffect(() => {
    calmingAudioRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-forest-stream-1231.mp3');
    alertAudioRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
    dangerAudioRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-classic-alarm-995.mp3');
    
    if (calmingAudioRef.current) calmingAudioRef.current.loop = true;
    
    return () => {
      if (calmingAudioRef.current) {
        calmingAudioRef.current.pause();
        calmingAudioRef.current = null;
      }
      if (alertAudioRef.current) {
        alertAudioRef.current.pause();
        alertAudioRef.current = null;
      }
      if (dangerAudioRef.current) {
        dangerAudioRef.current.pause();
        dangerAudioRef.current = null;
      }
    };
  }, []);

  const playAlertSound = useCallback((riskLevel) => {
    if (isMuted) return;
    
    try {
      switch(riskLevel) {
        case 'danger':
          if (dangerAudioRef.current) {
            dangerAudioRef.current.currentTime = 0;
            dangerAudioRef.current.play().catch(e => console.log('Audio play failed:', e));
          }
          break;
        case 'moderate':
          if (alertAudioRef.current) {
            alertAudioRef.current.currentTime = 0;
            alertAudioRef.current.play().catch(e => console.log('Audio play failed:', e));
          }
          break;
        default:
          break;
      }
    } catch (error) {
      console.log('Audio error:', error);
    }
  }, [isMuted]);

  const playCalmingAudio = useCallback(() => {
    if (isMuted) return;
    
    try {
      if (calmingAudioRef.current && calmingAudioRef.current.paused) {
        calmingAudioRef.current.currentTime = 0;
        calmingAudioRef.current.play().catch(e => console.log('Calming audio play failed:', e));
      }
    } catch (error) {
      console.log('Calming audio error:', error);
    }
  }, [isMuted]);

  const stopCalmingAudio = useCallback(() => {
    if (calmingAudioRef.current) {
      calmingAudioRef.current.pause();
      calmingAudioRef.current.currentTime = 0;
    }
  }, []);

  return { playAlertSound, playCalmingAudio, stopCalmingAudio };
};