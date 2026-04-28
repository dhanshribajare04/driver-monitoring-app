// Camera service for webcam and image handling

class CameraService {
  constructor() {
    this.stream = null;
    this.isActive = false;
    this.videoElement = null;
    this.onStreamChange = null;
  }

  setVideoElement(element) {
    this.videoElement = element;
  }

  async startCamera() {
    if (this.isActive) {
      await this.stopCamera();
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      });
      
      this.stream = stream;
      this.isActive = true;
      
      if (this.videoElement) {
        this.videoElement.srcObject = stream;
      }
      
      if (this.onStreamChange) {
        this.onStreamChange(true, stream);
      }
      
      return { success: true, stream };
    } catch (err) {
      console.error('Error accessing camera:', err);
      this.isActive = false;
      
      let errorMessage = 'Unable to access camera. ';
      if (err.name === 'NotAllowedError') {
        errorMessage += 'Please grant camera permissions.';
      } else if (err.name === 'NotFoundError') {
        errorMessage += 'No camera device found.';
      } else {
        errorMessage += 'Please check your camera settings.';
      }
      
      if (this.onStreamChange) {
        this.onStreamChange(false, null, errorMessage);
      }
      
      return { success: false, error: errorMessage };
    }
  }

  async stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => {
        track.stop();
      });
      this.stream = null;
    }
    
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
    
    this.isActive = false;
    
    if (this.onStreamChange) {
      this.onStreamChange(false, null);
    }
    
    return { success: true };
  }

  captureImage() {
    if (!this.isActive || !this.videoElement) {
      return { success: false, error: 'Camera is not active' };
    }
    
    try {
      const canvas = document.createElement('canvas');
      canvas.width = this.videoElement.videoWidth;
      canvas.height = this.videoElement.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(this.videoElement, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      
      return { success: true, imageData, width: canvas.width, height: canvas.height };
    } catch (error) {
      console.error('Error capturing image:', error);
      return { success: false, error: 'Failed to capture image' };
    }
  }

  processUploadedImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please upload a valid image file'));
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          resolve({
            success: true,
            imageData: e.target.result,
            width: img.width,
            height: img.height,
            fileName: file.name,
            fileSize: file.size
          });
        };
        img.onerror = () => {
          reject(new Error('Failed to load image'));
        };
        img.src = e.target.result;
      };
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      reader.readAsDataURL(file);
    });
  }

  async captureFromVideoElement(videoElement) {
    if (!videoElement || !videoElement.srcObject) {
      return { success: false, error: 'No video source available' };
    }
    
    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoElement.videoWidth;
      canvas.height = videoElement.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoElement, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      
      return { success: true, imageData };
    } catch (error) {
      console.error('Error capturing from video:', error);
      return { success: false, error: 'Failed to capture image from video' };
    }
  }

  getCameraStatus() {
    return {
      isActive: this.isActive,
      hasStream: !!this.stream,
      videoElement: !!this.videoElement
    };
  }

  async checkCameraPermissions() {
    try {
      const permissions = await navigator.permissions.query({ name: 'camera' });
      return {
        state: permissions.state,
        canRequest: permissions.state === 'prompt' || permissions.state === 'granted'
      };
    } catch (error) {
      console.error('Error checking camera permissions:', error);
      return { state: 'unknown', canRequest: true };
    }
  }

  cleanup() {
    this.stopCamera();
    this.videoElement = null;
    this.onStreamChange = null;
  }
}

// Create singleton instance
const cameraService = new CameraService();
export default cameraService;