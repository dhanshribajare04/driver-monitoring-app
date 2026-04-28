// Prediction service for driver behavior analysis

class PredictionService {
  constructor() {
    this.apiEndpoint = process.env.REACT_APP_API_ENDPOINT || 'http://localhost:5000';
    this.isBackendAvailable = false;
  }

  async checkBackendHealth() {
    try {
      const response = await fetch(`${this.apiEndpoint}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      this.isBackendAvailable = response.ok;
      return this.isBackendAvailable;
    } catch (error) {
      console.log('Backend not available, using fallback analysis');
      this.isBackendAvailable = false;
      return false;
    }
  }

  async getFusionPrediction(imageData, numericalData) {
    // First check if backend is available
    await this.checkBackendHealth();
    
    if (this.isBackendAvailable) {
      try {
        // Convert base64 image to blob
        const response = await fetch(imageData);
        const blob = await response.blob();
        
        // Create form data
        const formData = new FormData();
        formData.append('file', blob, 'driver-image.jpg');
        formData.append('numerical', JSON.stringify(numericalData));
        
        // Send to backend
        const backendResponse = await fetch(`${this.apiEndpoint}/predict_fusion`, {
          method: 'POST',
          body: formData
        });
        
        if (backendResponse.ok) {
          const result = await backendResponse.json();
          return { success: true, data: result, source: 'backend' };
        } else {
          throw new Error(`Backend error: ${backendResponse.status}`);
        }
      } catch (error) {
        console.error('Fusion prediction error:', error);
        // Fallback to basic analysis
        return this.fallbackAnalysis(numericalData);
      }
    } else {
      // Use fallback analysis
      return this.fallbackAnalysis(numericalData);
    }
  }

  fallbackAnalysis(numericalData) {
    const { speed, steering_angle, heart_rate, stress_level } = numericalData;
    
    // Individual parameter analysis
    const speedRisk = this.analyzeSpeed(speed);
    const heartRateRisk = this.analyzeHeartRate(heart_rate);
    const stressRisk = this.analyzeStress(stress_level);
    const steeringRisk = this.analyzeSteering(steering_angle);
    
    // Calculate overall risk
    const riskScores = {
      speed: speedRisk.score,
      heartRate: heartRateRisk.score,
      stress: stressRisk.score,
      steering: steeringRisk.score
    };
    
    const totalRisk = Object.values(riskScores).reduce((a, b) => a + b, 0);
    const maxRisk = 8; // 4 parameters * 2 max score each
    const riskPercentage = (totalRisk / maxRisk) * 100;
    
    // Determine overall status
    let overallStatus, overallMessage;
    if (riskPercentage >= 60) {
      overallStatus = 'Critical Risk';
      overallMessage = '🚨 CRITICAL - Driver Drowsiness Detected';
    } else if (riskPercentage >= 30) {
      overallStatus = 'Warning';
      overallMessage = '⚠ WARNING - Risky Behavior Detected';
    } else {
      overallStatus = 'Safe';
      overallMessage = '✅ SAFE - Driver Alert';
    }
    
    // Generate detailed analysis
    const analysisDetails = {
      cnn_prediction: this.getCNNPrediction(riskPercentage),
      rf_prediction: this.getRFPrediction(riskPercentage),
      fusion_result: overallMessage,
      risk_percentage: riskPercentage,
      individual_risks: {
        speed: speedRisk,
        heart_rate: heartRateRisk,
        stress: stressRisk,
        steering: steeringRisk
      }
    };
    
    return {
      success: true,
      data: analysisDetails,
      source: 'fallback'
    };
  }

  analyzeSpeed(speed) {
    if (speed > 100) {
      return { level: 'critical', score: 2, message: 'Excessive speed detected' };
    } else if (speed > 80) {
      return { level: 'high', score: 1.5, message: 'Speed above safe limits' };
    } else if (speed > 60) {
      return { level: 'moderate', score: 1, message: 'Slightly elevated speed' };
    } else {
      return { level: 'low', score: 0, message: 'Speed within safe limits' };
    }
  }

  analyzeHeartRate(heartRate) {
    if (heartRate > 110) {
      return { level: 'critical', score: 2, message: 'Dangerously high heart rate' };
    } else if (heartRate > 100) {
      return { level: 'high', score: 1.5, message: 'Elevated heart rate' };
    } else if (heartRate > 85) {
      return { level: 'moderate', score: 1, message: 'Slightly elevated heart rate' };
    } else {
      return { level: 'low', score: 0, message: 'Normal heart rate' };
    }
  }

  analyzeStress(stressLevel) {
    if (stressLevel > 8) {
      return { level: 'critical', score: 2, message: 'Extreme stress levels' };
    } else if (stressLevel > 7) {
      return { level: 'high', score: 1.5, message: 'High stress affecting performance' };
    } else if (stressLevel > 4) {
      return { level: 'moderate', score: 1, message: 'Elevated stress levels' };
    } else {
      return { level: 'low', score: 0, message: 'Normal stress levels' };
    }
  }

  analyzeSteering(steeringAngle) {
    const absAngle = Math.abs(steeringAngle);
    if (absAngle > 35) {
      return { level: 'high', score: 1.5, message: 'Aggressive steering patterns' };
    } else if (absAngle > 20) {
      return { level: 'moderate', score: 1, message: 'Slightly erratic steering' };
    } else {
      return { level: 'low', score: 0, message: 'Smooth steering control' };
    }
  }

  getCNNPrediction(riskPercentage) {
    if (riskPercentage >= 60) return 'Drowsy';
    if (riskPercentage >= 30) return 'Distracted';
    return 'Attentive';
  }

  getRFPrediction(riskPercentage) {
    if (riskPercentage >= 60) return 'High Risk';
    if (riskPercentage >= 30) return 'Moderate Risk';
    return 'Low Risk';
  }

  getRecommendations(analysisResult) {
    const recommendations = [];
    const risks = analysisResult.data.individual_risks;
    
    // Speed recommendations
    if (risks.speed.level === 'critical' || risks.speed.level === 'high') {
      recommendations.push('🚗 Reduce speed immediately to safe limits (60-80 km/h)');
    }
    
    // Heart rate recommendations
    if (risks.heart_rate.level === 'critical') {
      recommendations.push('💓 Pull over safely and rest immediately - dangerously high heart rate');
      recommendations.push('🧘 Practice deep breathing exercises (4-7-8 technique)');
    } else if (risks.heart_rate.level === 'high') {
      recommendations.push('💓 Take regular breaks every 30 minutes');
      recommendations.push('🧘 Practice calm breathing to lower heart rate');
    }
    
    // Stress recommendations
    if (risks.stress.level === 'critical') {
      recommendations.push('⚠️ Stop driving and seek assistance - extreme stress detected');
      recommendations.push('🎵 Activate calming audio system immediately');
    } else if (risks.stress.level === 'high') {
      recommendations.push('☕ Take immediate 15-minute break');
      recommendations.push('🎵 Use calming techniques and audio assistance');
    }
    
    // Steering recommendations
    if (risks.steering.level === 'high') {
      recommendations.push('🔄 Focus on smoother steering inputs');
      recommendations.push('🐌 Reduce speed to improve vehicle control');
    }
    
    // General recommendations
    if (recommendations.length === 0) {
      recommendations.push('✓ Continue safe driving practices');
      recommendations.push('💧 Stay hydrated and maintain comfortable cabin temperature');
    }
    
    recommendations.push('🛑 Take regular breaks every 2 hours of driving');
    recommendations.push('😴 Monitor fatigue levels and stop if feeling drowsy');
    
    return recommendations;
  }

  getRiskSummary(analysisResult) {
    const risks = analysisResult.data.individual_risks;
    const riskCounts = {
      critical: 0,
      high: 0,
      moderate: 0,
      low: 0
    };
    
    Object.values(risks).forEach(risk => {
      if (riskCounts.hasOwnProperty(risk.level)) {
        riskCounts[risk.level]++;
      }
    });
    
    return riskCounts;
  }
}

// Create singleton instance
const predictionService = new PredictionService();
export default predictionService;