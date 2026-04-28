import { useState, useEffect, useCallback, useRef } from 'react';

export const useCharts = (parameters) => {
  const [timeSeriesData, setTimeSeriesData] = useState([
    { time: '0s', speed: 60, heartRate: 75, stress: 3 },
    { time: '5s', speed: 65, heartRate: 78, stress: 4 },
    { time: '10s', speed: 70, heartRate: 80, stress: 5 },
    { time: '15s', speed: 68, heartRate: 77, stress: 4 },
    { time: '20s', speed: 62, heartRate: 76, stress: 3 },
    { time: '25s', speed: 75, heartRate: 82, stress: 6 },
    { time: '30s', speed: 72, heartRate: 79, stress: 5 }
  ]);
  
  const [performanceMetrics, setPerformanceMetrics] = useState({
    focus: 0.85,
    reaction: 0.72,
    awareness: 0.91,
    stability: 0.68
  });
  
  const chartRefs = {
    timeSeries: useRef(null),
    performance: useRef(null),
    risk: useRef(null)
  };
  
  const chartInstances = {
    timeSeries: useRef(null),
    performance: useRef(null),
    risk: useRef(null)
  };

  // Update performance metrics based on parameters
  const updatePerformanceMetrics = useCallback(() => {
    const speed = parameters?.speed || 60;
    const heartRate = parameters?.heartRate || 75;
    const stress = parameters?.stress || 3;
    
    const speedFactor = Math.max(0, 1 - (speed - 60) / 100);
    const heartRateFactor = Math.max(0, 1 - (heartRate - 75) / 50);
    const stressFactor = Math.max(0, 1 - stress / 10);
    
    setPerformanceMetrics({
      focus: Math.max(0.3, Math.min(0.95, 
        (speedFactor * 0.4 + heartRateFactor * 0.3 + stressFactor * 0.3) + (Math.random() * 0.1 - 0.05)
      )),
      reaction: Math.max(0.3, Math.min(0.95, 
        (speedFactor * 0.3 + heartRateFactor * 0.4 + stressFactor * 0.3) + (Math.random() * 0.1 - 0.05)
      )),
      awareness: Math.max(0.3, Math.min(0.95, 
        (speedFactor * 0.2 + heartRateFactor * 0.3 + stressFactor * 0.5) + (Math.random() * 0.1 - 0.05)
      )),
      stability: Math.max(0.3, Math.min(0.95, 
        (speedFactor * 0.5 + heartRateFactor * 0.2 + stressFactor * 0.3) + (Math.random() * 0.1 - 0.05)
      ))
    });
  }, [parameters]);

  // Update time series data with new values
  const updateTimeSeriesData = useCallback((speed, heartRate, stress) => {
    const now = new Date();
    const timeLabel = `${now.getSeconds()}s`;
    
    setTimeSeriesData(prev => {
      const newData = [...prev, { time: timeLabel, speed, heartRate, stress }];
      if (newData.length > 10) {
        return newData.slice(-10);
      }
      return newData;
    });
  }, []);

  // Calculate overall risk level
  const calculateOverallRisk = useCallback(() => {
    if (!timeSeriesData.length) return 0;
    
    const latestData = timeSeriesData[timeSeriesData.length - 1];
    const speedRisk = latestData.speed > 80 ? 0.8 : latestData.speed > 60 ? 0.5 : 0.2;
    const hrRisk = latestData.heartRate > 100 ? 0.7 : latestData.heartRate > 85 ? 0.4 : 0.1;
    const stressRisk = latestData.stress > 7 ? 0.9 : latestData.stress > 4 ? 0.6 : 0.3;
    
    return (speedRisk + hrRisk + stressRisk) / 3;
  }, [timeSeriesData]);

  // Get risk color based on risk level
  const getRiskColor = useCallback((riskLevel) => {
    if (riskLevel > 0.7) return '#ef4444';
    if (riskLevel > 0.4) return '#f59e0b';
    return '#10b981';
  }, []);

  // Get performance data for chart
  const getPerformanceData = useCallback(() => {
    return [
      { label: 'Focus', value: performanceMetrics.focus, color: '#10b981' },
      { label: 'Reaction', value: performanceMetrics.reaction, color: '#f59e0b' },
      { label: 'Awareness', value: performanceMetrics.awareness, color: '#3b82f6' },
      { label: 'Stability', value: performanceMetrics.stability, color: '#8b5cf6' }
    ];
  }, [performanceMetrics]);

  // Get time series data for chart
  const getTimeSeriesData = useCallback(() => {
    return {
      labels: timeSeriesData.map(d => d.time),
      speed: timeSeriesData.map(d => d.speed),
      heartRate: timeSeriesData.map(d => d.heartRate),
      stress: timeSeriesData.map(d => d.stress)
    };
  }, [timeSeriesData]);

  // Clear all chart data
  const clearChartData = useCallback(() => {
    setTimeSeriesData([
      { time: '0s', speed: 60, heartRate: 75, stress: 3 }
    ]);
    setPerformanceMetrics({
      focus: 0.85,
      reaction: 0.72,
      awareness: 0.91,
      stability: 0.68
    });
  }, []);

  // Initialize charts when refs are ready
  useEffect(() => {
    updatePerformanceMetrics();
  }, [parameters, updatePerformanceMetrics]);

  return {
    timeSeriesData,
    performanceMetrics,
    chartRefs,
    chartInstances,
    updatePerformanceMetrics,
    updateTimeSeriesData,
    calculateOverallRisk,
    getRiskColor,
    getPerformanceData,
    getTimeSeriesData,
    clearChartData
  };
};