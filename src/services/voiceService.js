// Voice service for text-to-speech functionality

class VoiceService {
  constructor() {
    this.speechSynth = null;
    this.isEnabled = true;
    this.availableVoices = [];
    this.currentUtterance = null;
    this.voiceInitialized = false;
  }

  initialize() {
    if ('speechSynthesis' in window) {
      this.speechSynth = window.speechSynthesis;
      this.loadVoices();
      
      // Chrome loads voices asynchronously
      if (this.speechSynth.onvoiceschanged !== undefined) {
        this.speechSynth.onvoiceschanged = () => this.loadVoices();
      }
      
      this.voiceInitialized = true;
      console.log('Voice service initialized');
    } else {
      console.warn('Text-to-speech not supported in this browser');
      this.isEnabled = false;
      this.voiceInitialized = false;
    }
  }

  loadVoices() {
    if (this.speechSynth) {
      this.availableVoices = this.speechSynth.getVoices();
    }
  }

  getPreferredVoice() {
    // Try to find a female voice for better alert experience
    const femaleVoice = this.availableVoices.find(voice => 
      voice.name.includes('Female') || 
      voice.name.includes('woman') ||
      voice.name.includes('Google UK English Female') ||
      voice.name.includes('Samantha') ||
      voice.name.includes('Karen')
    );
    
    // Fallback to any English voice
    const englishVoice = this.availableVoices.find(voice => 
      voice.lang.startsWith('en')
    );
    
    return femaleVoice || englishVoice || this.availableVoices[0];
  }

  speak(message, urgency = 'normal') {
    if (!this.isEnabled || !this.speechSynth || !message) {
      return false;
    }
    
    // Cancel any ongoing speech
    this.stop();
    
    try {
      const utterance = new SpeechSynthesisUtterance(message);
      
      // Configure based on urgency
      switch(urgency) {
        case 'critical':
          utterance.rate = 1.3;
          utterance.pitch = 1.4;
          utterance.volume = 1.0;
          break;
        case 'high':
          utterance.rate = 1.1;
          utterance.pitch = 1.2;
          utterance.volume = 1.0;
          break;
        case 'normal':
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
          utterance.volume = 0.8;
          break;
        case 'calm':
          utterance.rate = 0.9;
          utterance.pitch = 0.9;
          utterance.volume = 0.7;
          break;
        default:
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
          utterance.volume = 0.8;
      }
      
      // Set preferred voice
      const preferredVoice = this.getPreferredVoice();
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.onend = () => {
        console.log('Voice alert completed:', message.substring(0, 50));
        this.currentUtterance = null;
      };
      
      utterance.onerror = (event) => {
        console.error('Voice alert error:', event.error);
        this.currentUtterance = null;
      };
      
      this.currentUtterance = utterance;
      this.speechSynth.speak(utterance);
      
      return true;
    } catch (error) {
      console.error('Speech synthesis error:', error);
      return false;
    }
  }

  speakAlert(riskLevel, details) {
    if (!this.isEnabled) return false;
    
    let message = '';
    let urgency = 'normal';
    
    switch(riskLevel) {
      case 'danger':
        message = `Critical alert! ${details}. Immediate action required! Please pull over safely.`;
        urgency = 'critical';
        break;
      case 'moderate':
        message = `Warning: ${details}. Please pay attention to your driving.`;
        urgency = 'high';
        break;
      case 'safe':
        message = `Good job! ${details} Your driving is within safe parameters.`;
        urgency = 'calm';
        break;
      default:
        message = details;
    }
    
    return this.speak(message, urgency);
  }

  speakSpeedAlert(speed) {
    if (speed > 100) {
      return this.speak(`Critical speed warning! You are driving at ${speed} kilometers per hour. Please slow down immediately!`, 'critical');
    } else if (speed > 80) {
      return this.speak(`Speed alert. You are driving at ${speed} kilometers per hour. Consider reducing your speed.`, 'high');
    }
    return false;
  }

  speakHeartRateAlert(heartRate) {
    if (heartRate > 110) {
      return this.speak(`Critical heart rate alert! Your heart rate is ${heartRate} beats per minute. Please pull over and rest.`, 'critical');
    } else if (heartRate > 95) {
      return this.speak(`Elevated heart rate detected. Your heart rate is ${heartRate}. Consider taking deep breaths.`, 'high');
    }
    return false;
  }

  speakStressAlert(stressLevel) {
    if (stressLevel > 8) {
      return this.speak(`High stress level detected. Stress level ${stressLevel} out of 10. Please take a break immediately.`, 'critical');
    } else if (stressLevel > 6) {
      return this.speak(`Moderate stress detected. Consider relaxing and focusing on calm breathing.`, 'high');
    }
    return false;
  }

  speakSteeringAlert(steeringAngle) {
    if (Math.abs(steeringAngle) > 35) {
      return this.speak(`Aggressive steering detected. Please maintain smoother steering control.`, 'high');
    }
    return false;
  }

  speakRecommendation(recommendation, urgency = 'normal') {
    return this.speak(recommendation, urgency);
  }

  stop() {
    if (this.speechSynth) {
      this.speechSynth.cancel();
      this.currentUtterance = null;
    }
  }

  toggleEnabled() {
    this.isEnabled = !this.isEnabled;
    if (!this.isEnabled) {
      this.stop();
    }
    return this.isEnabled;
  }

  setEnabled(enabled) {
    this.isEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  isSpeaking() {
    return this.speechSynth && this.speechSynth.speaking;
  }

  getStatus() {
    return {
      isEnabled: this.isEnabled,
      isSupported: this.voiceInitialized,
      isSpeaking: this.isSpeaking(),
      availableVoices: this.availableVoices.length
    };
  }

  cleanup() {
    this.stop();
    this.speechSynth = null;
    this.availableVoices = [];
    this.currentUtterance = null;
    this.voiceInitialized = false;
  }
}

// Create singleton instance
const voiceService = new VoiceService();
export default voiceService;