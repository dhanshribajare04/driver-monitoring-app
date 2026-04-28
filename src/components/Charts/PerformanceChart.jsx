import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const PerformanceChart = ({ parameters }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Calculate performance metrics based on parameters
    const speedFactor = Math.max(0, 1 - (parameters.speed - 60) / 100);
    const heartRateFactor = Math.max(0, 1 - (parameters.heartRate - 75) / 50);
    const stressFactor = Math.max(0, 1 - parameters.stress / 10);
    
    const focus = Math.min(0.95, Math.max(0.3, (speedFactor * 0.4 + heartRateFactor * 0.3 + stressFactor * 0.3)));
    const reaction = Math.min(0.95, Math.max(0.3, (speedFactor * 0.3 + heartRateFactor * 0.4 + stressFactor * 0.3)));
    const awareness = Math.min(0.95, Math.max(0.3, (speedFactor * 0.2 + heartRateFactor * 0.3 + stressFactor * 0.5)));
    const stability = Math.min(0.95, Math.max(0.3, (speedFactor * 0.5 + heartRateFactor * 0.2 + stressFactor * 0.3)));

    const ctx = chartRef.current.getContext('2d');
    
    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Focus', 'Reaction', 'Awareness', 'Stability'],
        datasets: [
          {
            label: 'Performance Score (%)',
            data: [
              Math.round(focus * 100),
              Math.round(reaction * 100),
              Math.round(awareness * 100),
              Math.round(stability * 100)
            ],
            backgroundColor: ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'],
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: 'white' }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: 'white' }
          },
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: 'white' }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [parameters.speed, parameters.heartRate, parameters.stress]);

  return <canvas ref={chartRef} />;
};

export default PerformanceChart;