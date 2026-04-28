// Validation utility functions

/**
 * Validate speed value
 * @param {number} speed - Speed value to validate
 * @returns {Object} Validation result
 */
export const validateSpeed = (speed) => {
  if (typeof speed !== 'number' || isNaN(speed)) {
    return { valid: false, message: 'Speed must be a number' };
  }
  if (speed < 0) {
    return { valid: false, message: 'Speed cannot be negative' };
  }
  if (speed > 200) {
    return { valid: false, message: 'Speed exceeds maximum limit (200 km/h)' };
  }
  return { valid: true, message: 'Valid speed' };
};

/**
 * Validate heart rate value
 * @param {number} heartRate - Heart rate value to validate
 * @returns {Object} Validation result
 */
export const validateHeartRate = (heartRate) => {
  if (typeof heartRate !== 'number' || isNaN(heartRate)) {
    return { valid: false, message: 'Heart rate must be a number' };
  }
  if (heartRate < 40) {
    return { valid: false, message: 'Heart rate too low (minimum 40 bpm)' };
  }
  if (heartRate > 180) {
    return { valid: false, message: 'Heart rate too high (maximum 180 bpm)' };
  }
  return { valid: true, message: 'Valid heart rate' };
};

/**
 * Validate stress level
 * @param {number} stress - Stress level to validate
 * @returns {Object} Validation result
 */
export const validateStress = (stress) => {
  if (typeof stress !== 'number' || isNaN(stress)) {
    return { valid: false, message: 'Stress level must be a number' };
  }
  if (stress < 1) {
    return { valid: false, message: 'Stress level must be at least 1' };
  }
  if (stress > 10) {
    return { valid: false, message: 'Stress level cannot exceed 10' };
  }
  return { valid: true, message: 'Valid stress level' };
};

/**
 * Validate steering angle
 * @param {number} angle - Steering angle to validate
 * @returns {Object} Validation result
 */
export const validateSteeringAngle = (angle) => {
  if (typeof angle !== 'number' || isNaN(angle)) {
    return { valid: false, message: 'Steering angle must be a number' };
  }
  if (angle < -180) {
    return { valid: false, message: 'Steering angle too low (minimum -180°)' };
  }
  if (angle > 180) {
    return { valid: false, message: 'Steering angle too high (maximum 180°)' };
  }
  return { valid: true, message: 'Valid steering angle' };
};

/**
 * Validate blood pressure
 * @param {string} bp - Blood pressure string (e.g., "120/80")
 * @returns {Object} Validation result
 */
export const validateBloodPressure = (bp) => {
  if (!bp || typeof bp !== 'string') {
    return { valid: false, message: 'Blood pressure is required' };
  }
  
  const pattern = /^\d{2,3}\/\d{2,3}$/;
  if (!pattern.test(bp)) {
    return { valid: false, message: 'Invalid format. Use format: systolic/diastolic (e.g., 120/80)' };
  }
  
  const [systolic, diastolic] = bp.split('/').map(Number);
  
  if (systolic < 70 || systolic > 250) {
    return { valid: false, message: 'Systolic pressure out of range (70-250 mmHg)' };
  }
  
  if (diastolic < 40 || diastolic > 150) {
    return { valid: false, message: 'Diastolic pressure out of range (40-150 mmHg)' };
  }
  
  if (systolic <= diastolic) {
    return { valid: false, message: 'Systolic must be greater than diastolic' };
  }
  
  return { valid: true, message: 'Valid blood pressure' };
};

/**
 * Validate image file
 * @param {File} file - Image file to validate
 * @returns {Object} Validation result
 */
export const validateImageFile = (file) => {
  if (!file) {
    return { valid: false, message: 'No file selected' };
  }
  
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, message: 'Invalid file type. Please upload JPEG, PNG, or WEBP image' };
  }
  
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return { valid: false, message: 'File too large. Maximum size is 5MB' };
  }
  
  return { valid: true, message: 'Valid image file' };
};

/**
 * Validate parameters object
 * @param {Object} parameters - Parameters object to validate
 * @returns {Object} Validation result
 */
export const validateParameters = (parameters) => {
  const errors = [];
  
  const speedValidation = validateSpeed(parameters.speed);
  if (!speedValidation.valid) errors.push(speedValidation.message);
  
  const heartRateValidation = validateHeartRate(parameters.heartRate);
  if (!heartRateValidation.valid) errors.push(heartRateValidation.message);
  
  const stressValidation = validateStress(parameters.stress);
  if (!stressValidation.valid) errors.push(stressValidation.message);
  
  const steeringValidation = validateSteeringAngle(parameters.steering);
  if (!steeringValidation.valid) errors.push(steeringValidation.message);
  
  if (parameters.bloodPressure) {
    const bpValidation = validateBloodPressure(parameters.bloodPressure);
    if (!bpValidation.valid) errors.push(bpValidation.message);
  }
  
  return {
    valid: errors.length === 0,
    errors,
    message: errors.length === 0 ? 'All parameters valid' : errors.join(', ')
  };
};

/**
 * Validate form input
 * @param {string} value - Input value
 * @param {Object} rules - Validation rules
 * @returns {Object} Validation result
 */
export const validateInput = (value, rules) => {
  const errors = [];
  
  if (rules.required && (!value || value.toString().trim() === '')) {
    errors.push(`${rules.fieldName || 'Field'} is required`);
  }
  
  if (rules.minLength && value && value.length < rules.minLength) {
    errors.push(`${rules.fieldName || 'Field'} must be at least ${rules.minLength} characters`);
  }
  
  if (rules.maxLength && value && value.length > rules.maxLength) {
    errors.push(`${rules.fieldName || 'Field'} must not exceed ${rules.maxLength} characters`);
  }
  
  if (rules.pattern && value && !rules.pattern.test(value)) {
    errors.push(rules.patternMessage || `Invalid format for ${rules.fieldName || 'field'}`);
  }
  
  if (rules.min !== undefined && value !== undefined && value !== '' && Number(value) < rules.min) {
    errors.push(`${rules.fieldName || 'Field'} must be at least ${rules.min}`);
  }
  
  if (rules.max !== undefined && value !== undefined && value !== '' && Number(value) > rules.max) {
    errors.push(`${rules.fieldName || 'Field'} must not exceed ${rules.max}`);
  }
  
  return {
    valid: errors.length === 0,
    errors,
    message: errors.join(', ')
  };
};

/**
 * Sanitize string input
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeString = (input) => {
  if (!input) return '';
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .trim();
};

/**
 * Sanitize number input
 * @param {*} input - Input to sanitize to number
 * @param {number} defaultValue - Default value if invalid
 * @returns {number} Sanitized number
 */
export const sanitizeNumber = (input, defaultValue = 0) => {
  const num = Number(input);
  return isNaN(num) ? defaultValue : num;
};