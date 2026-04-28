// Audio service for managing all sound-related functionality

class AudioService {
  constructor() {
    this.calmingAudio = null;
    this.alertAudio = null;
    this.dangerAudio = null;
    this.isMuted = false;
    this.isCalmingPlaying = false;
    this.progressInterval = null;
  }

  initialize() {
    // Initialize audio elements
    this.calmingAudio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-forest-stream-1231.mp3');
    this.alertAudio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
    this.dangerAudio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-classic-alarm-995.mp3');
    
    // Set volumes
    if (this.calmingAudio) {
      this.calmingAudio.volume = 0.4;
      this.calmingAudio.loop = true;
      this.calmingAudio.preload = 'auto';
    }
    if (this.alertAudio) {
      this.alertAudio.volume = 0.6;
      this.alertAudio.preload = 'auto';
    }
    if (this.dangerAudio) {
      this.dangerAudio.volume = 0.8;
      this.dangerAudio.preload = 'auto';
    }
    
    console.log('Audio service initialized');
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.calmingAudio) this.calmingAudio.muted = muted;
    if (this.alertAudio) this.alertAudio.muted = muted;
    if (this.dangerAudio) this.dangerAudio.muted = muted;
    
    if (muted && this.isCalmingPlaying) {
      this.stopCalmingAudio();
    }
  }

  playAlertSound(riskLevel) {
    if (this.isMuted) return false;
    
    try {
      switch(riskLevel) {
        case 'danger':
          if (this.dangerAudio) {
            this.dangerAudio.currentTime = 0;
            this.dangerAudio.play().catch(e => console.log('Audio play failed:', e));
            return true;
          }
          break;
        case 'moderate':
          if (this.alertAudio) {
            this.alertAudio.currentTime = 0;
            this.alertAudio.play().catch(e => console.log('Audio play failed:', e));
            return true;
          }
          break;
        default:
          return false;
      }
    } catch (error) {
      console.log('Audio error:', error);
    }
    return false;
  }

  playCalmingAudio() {
    if (this.isMuted || this.isCalmingPlaying) return false;
    
    try {
      if (this.calmingAudio) {
        this.calmingAudio.currentTime = 0;
        this.calmingAudio.play().catch(e => console.log('Calming audio play failed:', e));
        this.isCalmingPlaying = true;
        return true;
      }
    } catch (error) {
      console.log('Calming audio error:', error);
    }
    return false;
  }

  stopCalmingAudio() {
    if (this.calmingAudio) {
      this.calmingAudio.pause();
      this.calmingAudio.currentTime = 0;
      this.isCalmingPlaying = false;
      return true;
    }
    return false;
  }

  stopAllSounds() {
    if (this.calmingAudio) {
      this.calmingAudio.pause();
      this.calmingAudio.currentTime = 0;
    }
    if (this.alertAudio) {
      this.alertAudio.pause();
      this.alertAudio.currentTime = 0;
    }
    if (this.dangerAudio) {
      this.dangerAudio.pause();
      this.dangerAudio.currentTime = 0;
    }
    this.isCalmingPlaying = false;
  }

  startAudioProgress(onProgress) {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
    }
    
    let progress = 0;
    this.progressInterval = setInterval(() => {
      if (!this.isCalmingPlaying) {
        clearInterval(this.progressInterval);
        this.progressInterval = null;
        return;
      }
      progress = (progress + 0.5) % 100;
      if (onProgress) onProgress(progress);
    }, 100);
  }

  stopAudioProgress() {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  }

  cleanup() {
    this.stopAllSounds();
    this.stopAudioProgress();
    if (this.calmingAudio) {
      this.calmingAudio = null;
    }
    if (this.alertAudio) {
      this.alertAudio = null;
    }
    if (this.dangerAudio) {
      this.dangerAudio = null;
    }
  }
}

// Create singleton instance
const audioService = new AudioService();
export default audioService;