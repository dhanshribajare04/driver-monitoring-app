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
    
    if (params.speed > 80) safetyScore -= 20;
    if (params.speed > 100) safetyScore -= 30;
    if (params.heartRate > 90) safetyScore -= 15;
    if (params.heartRate > 110) safetyScore -= 25;
    if (params.stress > 5) safetyScore -= 10;
    if (params.stress > 7) safetyScore -= 20;
    
    return Math.max(0, safetyScore);
  }, []);

  return { parameters, updateParameter, updateStats };
};