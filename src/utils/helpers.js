// Helper utility functions

/**
 * Format time for display
 * @param {Date} date - Date object to format
 * @returns {string} Formatted time string
 */
export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

/**
 * Format date for display
 * @param {Date} date - Date object to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date = new Date()) => {
  return date.toLocaleDateString();
};

/**
 * Format datetime for display
 * @param {Date} date - Date object to format
 * @returns {string} Formatted datetime string
 */
export const formatDateTime = (date = new Date()) => {
  return `${formatDate(date)} ${formatTime(date)}`;
};

/**
 * Calculate safety score based on parameters
 * @param {Object} parameters - Driver parameters
 * @returns {number} Safety score (0-100)
 */
export const calculateSafetyScore = (parameters) => {
  let score = 100;
  
  if (parameters.speed > 80) score -= 20;
  if (parameters.speed > 100) score -= 30;
  if (parameters.heartRate > 90) score -= 15;
  if (parameters.heartRate > 110) score -= 25;
  if (parameters.stress > 5) score -= 10;
  if (parameters.stress > 7) score -= 20;
  
  return Math.max(0, Math.min(100, score));
};

/**
 * Get risk level based on safety score
 * @param {number} score - Safety score
 * @returns {Object} Risk level object
 */
export const getRiskLevelFromScore = (score) => {
  if (score >= 80) return { level: 'safe', label: 'Safe', color: '#10b981' };
  if (score >= 60) return { level: 'moderate', label: 'Moderate Risk', color: '#f59e0b' };
  return { level: 'danger', label: 'High Risk', color: '#ef4444' };
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Generate random ID
 * @param {number} length - Length of ID
 * @returns {string} Random ID
 */
export const generateId = (length = 8) => {
  return Math.random().toString(36).substring(2, length + 2);
};

/**
 * Format duration in seconds to readable string
 * @param {number} seconds - Duration in seconds
 * @returns {string} Formatted duration
 */
export const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

/**
 * Download data as file
 * @param {string} content - File content
 * @param {string} filename - File name
 * @param {string} type - MIME type
 */
export const downloadFile = (content, filename, type = 'text/plain') => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
};

/**
 * Get CSS variable value
 * @param {string} variableName - CSS variable name
 * @returns {string} Variable value
 */
export const getCssVariable = (variableName) => {
  return getComputedStyle(document.documentElement).getPropertyValue(variableName);
};

/**
 * Check if device is mobile
 * @returns {boolean} Is mobile device
 */
export const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/**
 * Get browser information
 * @returns {Object} Browser info
 */
export const getBrowserInfo = () => {
  const ua = navigator.userAgent;
  let browser = 'Unknown';
  
  if (ua.includes('Chrome')) browser = 'Chrome';
  else if (ua.includes('Firefox')) browser = 'Firefox';
  else if (ua.includes('Safari')) browser = 'Safari';
  else if (ua.includes('Edge')) browser = 'Edge';
  
  return { browser, version: ua };
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 50) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

/**
 * Capitalize first letter of each word
 * @param {string} text - Text to capitalize
 * @returns {string} Capitalized text
 */
export const capitalizeWords = (text) => {
  return text.replace(/\b\w/g, char => char.toUpperCase());
};

/**
 * Parse blood pressure string
 * @param {string} bpString - Blood pressure string (e.g., "120/80")
 * @returns {Object} Parsed blood pressure object
 */
export const parseBloodPressure = (bpString) => {
  const parts = bpString.split('/');
  if (parts.length === 2) {
    const systolic = parseInt(parts[0]);
    const diastolic = parseInt(parts[1]);
    if (!isNaN(systolic) && !isNaN(diastolic)) {
      return { systolic, diastolic, valid: true };
    }
  }
  return { valid: false };
};

/**
 * Sleep for specified milliseconds
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise} Promise that resolves after sleep
 */
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};