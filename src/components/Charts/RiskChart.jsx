import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const RiskChart = ({ parameters }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Calculate risk levels
    const speedRisk = parameters.speed > 80 ? 80 : parameters.speed > 60 ? 50 : 20;
    const heartRateRisk = parameters.heartRate > 100 ? 70 : parameters.heartRate > 85 ? 40 : 10;
    const stressRisk = parameters.stress > 7 ? 90 : parameters.stress > 4 ? 60 : 30;
    
    const overallRisk = (speedRisk + heartRateRisk + stressRisk) / 3;

    const ctx = chartRef.current.getContext('2d');
    
    chartInstance.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Risk Level', 'Safe Level'],
        datasets: [
          {
            data: [overallRisk, 100 - overallRisk],
            backgroundColor: [
              overallRisk > 70 ? '#ef4444' : overallRisk > 40 ? '#f59e0b' : '#10b981',
              'rgba(255, 255, 255, 0.2)'
            ],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '60%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: 'white' }
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                return `${context.label}: ${Math.round(context.raw)}%`;
              }
            }
          }
        }
      }
    });

    // Add custom text in the center
    const canvas = chartRef.current;
    const originalDraw = chartInstance.current.draw;
    
    chartInstance.current.draw = function() {
      originalDraw.apply(this, arguments);
      const ctx = this.ctx;
      const width = this.width;
      const height = this.height;
      
      ctx.save();
      ctx.font = 'bold 20px Arial';
      ctx.fillStyle = 'white';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(overallRisk)}%`, width / 2, height / 2);
      ctx.font = '12px Arial';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fillText('Risk', width / 2, height / 2 + 25);
      ctx.restore();
    };
    
    chartInstance.current.draw();

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [parameters.speed, parameters.heartRate, parameters.stress]);

  return <canvas ref={chartRef} />;
};

export default RiskChart;