import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const TimeSeriesChart = ({ parameters }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    
    // Sample historical data (in a real app, this would come from state)
    const labels = ['0s', '5s', '10s', '15s', '20s', '25s', '30s'];
    const speedData = [60, 65, 70, 68, 62, 75, parameters.speed];
    const heartRateData = [75, 78, 80, 77, 76, 82, parameters.heartRate];

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Speed (km/h)',
            data: speedData,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Heart Rate (bpm)',
            data: heartRateData,
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.4,
            fill: true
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
  }, [parameters.speed, parameters.heartRate]);

  return <canvas ref={chartRef} />;
};

export default TimeSeriesChart;