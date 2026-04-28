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
      console.log(`Loaded ${this.availableVoices.length} voices`);
    }
  }

  getPreferredVoice() {
    // Try to find a female voice for better alert experience
    const preferredVoices = [
      'Google UK English Female',
      'Google US English Female',
      'Samantha',
      'Karen',
      'Microsoft Zira',
      'Female',
      'woman'
    ];
    
    for (const preferred of preferredVoices) {
      const voice = this.availableVoices.find(v => 
        v.name.includes(preferred) || v.name.toLowerCase().includes(preferred.toLowerCase())
      );
      if (voice) return voice;
    }
    
    // Fallback to any English voice
    const englishVoice = this.availableVoices.find(voice => 
      voice.lang.startsWith('en')
    );
    
    return englishVoice || this.availableVoices[0];
  }

  speak(message, urgency = 'normal') {
    if (!this.isEnabled || !this.speechSynth || !message) {
      console.log('Voice disabled or not supported');
      return false;
    }
    
    // Cancel any ongoing speech
    this.stop();
    
    try {
      const utterance = new SpeechSynthesisUtterance(message);
      
      // Configure based on urgency
      switch(urgency) {
        case 'critical':
          utterance.rate = 1.2;
          utterance.pitch = 1.3;
          utterance.volume = 1.0;
          break;
        case 'high':
          utterance.rate = 1.1;
          utterance.pitch = 1.2;
          utterance.volume = 0.9;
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
      
      utterance.onstart = () => {
        console.log('Voice alert started:', message.substring(0, 50));
      };
      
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

  speakAlert(riskLevel, message) {
    if (!this.isEnabled) return false;
    
    // Cancel any ongoing speech
    this.stop();
    
    let urgency = 'normal';
    let finalMessage = message;
    
    switch(riskLevel) {
      case 'danger':
        urgency = 'critical';
        // Ensure message is appropriate for danger level
        if (!message.toLowerCase().includes('critical') && 
            !message.toLowerCase().includes('alert') &&
            !message.toLowerCase().includes('danger')) {
          finalMessage = `Critical alert! ${message}`;
        }
        break;
      case 'moderate':
        urgency = 'high';
        // Ensure message is appropriate for warning level
        if (!message.toLowerCase().includes('warning') && 
            !message.toLowerCase().includes('caution')) {
          finalMessage = `Warning! ${message}`;
        }
        break;
      case 'safe':
        urgency = 'calm';
        // Ensure positive message for safe driving
        if (!message.toLowerCase().includes('good') && 
            !message.toLowerCase().includes('great') &&
            !message.toLowerCase().includes('safe')) {
          finalMessage = `Good! ${message}`;
        }
        break;
      default:
        urgency = 'normal';
    }
    
    return this.speak(finalMessage, urgency);
  }

  // Specific alert methods for different scenarios
  speakDrowsyAlert() {
    const message = "Critical alert! Driver drowsiness detected. Please pull over immediately and take a rest. Your safety is important.";
    return this.speakAlert('danger', message);
  }

  speakDistractedAlert() {
    const message = "Warning! Distracted driving detected. Please focus on the road and avoid any distractions.";
    return this.speakAlert('moderate', message);
  }

  speakHighSpeedAlert(speed) {
    const message = `Warning! High speed detected. You are traveling at ${speed} kilometers per hour. Please reduce your speed for safety.`;
    return this.speakAlert('moderate', message);
  }

  speakHighHeartRateAlert(heartRate) {
    const message = `Alert! Elevated heart rate detected at ${heartRate} beats per minute. Please take deep breaths and stay calm.`;
    return this.speakAlert('moderate', message);
  }

  speakHighStressAlert(stressLevel) {
    const message = `Notice! High stress level detected at ${stressLevel} out of 10. Consider taking a break to relax and recharge.`;
    return this.speakAlert('moderate', message);
  }

  speakSafeDrivingMessage() {
    const messages = [
      "Great job! You are driving safely. Keep up the good work.",
      "Safe driving detected. Stay alert and continue driving safely.",
      "Excellent! All parameters are within safe limits. Keep driving safely.",
      "You're doing great! Safe driving practices detected."
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    return this.speak(randomMessage, 'calm');
  }

  speakBreakSuggestion() {
    const message = "You've been driving for a while. It is recommended to take a short break for your safety and comfort.";
    return this.speak(message, 'normal');
  }

  speakEmergencyStop() {
    const message = "Emergency stop initiated! Please pull over safely and activate hazard lights.";
    return this.speakAlert('danger', message);
  }

  speakCalmingActivated() {
    const message = "Playing calming sounds to help you relax and focus on the road.";
    return this.speak(message, 'calm');
  }

  speakReportGenerated() {
    const message = "Driver behavior report has been generated and downloaded successfully.";
    return this.speak(message, 'normal');
  }

  speakBackendError() {
    const message = "Unable to connect to the AI backend. Please check if the server is running.";
    return this.speak(message, 'high');
  }

  speakTestMessage() {
    const message = "This is a voice alert system test. The system is working properly. You will receive spoken warnings for dangerous driving conditions like high speed, stress, and irregular heart rate.";
    return this.speak(message, 'normal');
  }

  speakPredictionResult(prediction, confidence) {
    let message = '';
    let riskLevel = 'normal';
    
    switch(prediction) {
      case 'drowsy':
      case 'closed_eyes':
        message = `Critical alert! ${prediction} detected with ${Math.round(confidence * 100)}% confidence. Please pull over immediately.`;
        riskLevel = 'danger';
        break;
      case 'distracted':
      case 'yawn':
        message = `Warning! ${prediction} detected. Please pay attention to the road.`;
        riskLevel = 'moderate';
        break;
      case 'attentive':
      case 'open_eyes':
      case 'not_yawn':
        message = `Good! Driver is ${prediction}. Continue safe driving practices.`;
        riskLevel = 'safe';
        break;
      default:
        message = `Analysis complete: ${prediction}`;
    }
    
    return this.speakAlert(riskLevel, message);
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
    console.log('Voice alerts:', this.isEnabled ? 'ENABLED' : 'DISABLED');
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