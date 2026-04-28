import { useState, useCallback } from 'react';

export const useParameters = () => {
  const [parameters, setParameters] = useState({
    speed: 60,
    steering: 0,
    heartRate: 75,
    stress: 3,
    bloodPressure: ''
  });

  const updateParameter = useCallback((name, value) => {
    setParameters(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const updateStats = useCallback((params) => {
    let safetyScore = 100;
    
    // Speed impact
    if (params.speed > 100) safetyScore -= 30;
    else if (params.speed > 80) safetyScore -= 20;
    else if (params.speed > 60) safetyScore -= 10;
    
    // Heart rate impact
    if (params.heartRate > 110) safetyScore -= 25;
    else if (params.heartRate > 100) safetyScore -= 15;
    else if (params.heartRate > 90) safetyScore -= 10;
    
    // Stress impact
    if (params.stress > 8) safetyScore -= 20;
    else if (params.stress > 7) safetyScore -= 15;
    else if (params.stress > 5) safetyScore -= 10;
    else if (params.stress > 4) safetyScore -= 5;
    
    return Math.max(0, Math.min(100, safetyScore));
  }, []);

  // Get numerical data formatted for backend
  const getNumericalDataForBackend = useCallback(() => {
    return {
      speed: parameters.speed,
      steering_angle: parameters.steering,
      heart_rate: parameters.heartRate,
      stress_level: parameters.stress.toString()
    };
  }, [parameters]);

  return { 
    parameters, 
    updateParameter, 
    updateStats,
    getNumericalDataForBackend 
  };
};