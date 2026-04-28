// Application constants

export const APP_CONFIG = {
  name: 'Driver Behavior Monitoring System',
  version: '1.0.0',
  apiEndpoint: process.env.REACT_APP_API_ENDPOINT || 'http://localhost:5000',
  isDevelopment: process.env.NODE_ENV === 'development',
};

export const PARAMETERS = {
  speed: {
    min: 0,
    max: 120,
    default: 60,
    warning: 80,
    critical: 100,
    unit: 'km/h',
    label: 'Speed'
  },
  steering: {
    min: -45,
    max: 45,
    default: 0,
    warning: 20,
    critical: 35,
    unit: '°',
    label: 'Steering Angle'
  },
  heartRate: {
    min: 60,
    max: 120,
    default: 75,
    warning: 85,
    critical: 100,
    unit: 'bpm',
    label: 'Heart Rate'
  },
  stress: {
    min: 1,
    max: 10,
    default: 3,
    warning: 5,
    critical: 7,
    unit: '/10',
    label: 'Stress Level'
  }
};

export const RISK_LEVELS = {
  SAFE: {
    id: 'safe',
    label: 'Safe',
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#10b981',
    icon: 'FaCheckCircle',
    scoreRange: [0, 30]
  },
  MODERATE: {
    id: 'moderate',
    label: 'Moderate',
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.2)',
    borderColor: '#f59e0b',
    icon: 'FaExclamationCircle',
    scoreRange: [30, 60]
  },
  DANGER: {
    id: 'danger',
    label: 'Danger',
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.2)',
    borderColor: '#ef4444',
    icon: 'FaExclamationTriangle',
    scoreRange: [60, 100]
  }
};

export const ALERT_MESSAGES = {
  speed: {
    critical: 'Critical speed warning! Please slow down immediately.',
    high: 'Speed alert. Consider reducing your speed.',
    moderate: 'Slightly elevated speed detected.',
    low: 'Speed within safe limits.'
  },
  heartRate: {
    critical: 'Critical heart rate alert! Please pull over and rest.',
    high: 'Elevated heart rate detected. Take deep breaths.',
    moderate: 'Slightly elevated heart rate.',
    low: 'Heart rate within normal range.'
  },
  stress: {
    critical: 'High stress level detected! Please take a break.',
    high: 'Moderate stress detected. Consider relaxing.',
    moderate: 'Mild stress detected.',
    low: 'Stress level normal.'
  },
  steering: {
    critical: 'Aggressive steering detected!',
    high: 'Erratic steering pattern detected.',
    moderate: 'Slight steering instability.',
    low: 'Steering control smooth.'
  }
};

export const VOICE_URGENCY = {
  CRITICAL: 'critical',
  HIGH: 'high',
  NORMAL: 'normal',
  CALM: 'calm'
};

export const ACTIVITY_TYPES = {
  SUCCESS: 'success',
  WARNING: 'warning',
  DANGER: 'danger',
  INFO: 'info'
};

export const CHART_COLORS = {
  primary: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1',
  gray: '#6b7280'
};

export const AUDIO_SOURCES = {
  calming: 'https://assets.mixkit.co/sfx/preview/mixkit-forest-stream-1231.mp3',
  alert: 'https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3',
  danger: 'https://assets.mixkit.co/sfx/preview/mixkit-classic-alarm-995.mp3'
};

export const STORAGE_KEYS = {
  settings: 'driver_monitor_settings',
  preferences: 'driver_monitor_preferences',
  sessionData: 'driver_monitor_session'
};

export const DEFAULT_SETTINGS = {
  voiceEnabled: true,
  soundEnabled: true,
  autoAnalyze: false,
  alertVolume: 0.7,
  calmingVolume: 0.4,
  refreshInterval: 5000
};

export const REPORT_SECTIONS = {
  parameters: 'REAL-TIME PARAMETERS',
  performance: 'PERFORMANCE METRICS',
  status: 'CURRENT STATUS',
  risk: 'DETAILED RISK ASSESSMENT',
  recommendations: 'RECOMMENDATIONS & ACTIONS',
  statistics: 'SESSION STATISTICS',
  activity: 'RECENT ACTIVITY LOG',
  system: 'SYSTEM INFORMATION'
};