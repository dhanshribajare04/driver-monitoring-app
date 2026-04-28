// Prediction service - Simply sends data to backend and returns predictions

class PredictionService {
  constructor() {
    this.apiEndpoint = process.env.REACT_APP_API_ENDPOINT || 'http://localhost:5000';
  }

  // For image prediction only
  async predictImage(imageFile) {
    const formData = new FormData();
    formData.append('file', imageFile);
    
    const response = await fetch(`${this.apiEndpoint}/predict_image`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }
    
    return await response.json();
  }

  // For numerical data prediction only
  async predictNumerical(numericalData) {
    const response = await fetch(`${this.apiEndpoint}/predict_numerical`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(numericalData),
    });
    
    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }
    
    return await response.json();
  }

  // For fusion prediction (image + numerical data)
  async predictFusion(imageFile, numericalData) {
    const formData = new FormData();
    formData.append('file', imageFile);
    formData.append('numerical', JSON.stringify(numericalData));
    
    const response = await fetch(`${this.apiEndpoint}/predict_fusion`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }
    
    return await response.json();
  }

  // Health check
  async checkHealth() {
    try {
      const response = await fetch(`${this.apiEndpoint}/predict_fusion`, {
        method: 'OPTIONS',
      });
      return true;
    } catch (error) {
      console.error('Backend not available:', error);
      return false;
    }
  }
}

const predictionService = new PredictionService();
export default predictionService;