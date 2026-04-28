import React, { useState, useRef } from 'react';
import { FaVideo, FaUpload, FaChartLine, FaFilePdf, FaCamera } from 'react-icons/fa';

const CameraSection = ({ cameraRef, uploadedImageRef, onAnalyze, onGenerateReport, isAnalyzing }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [hasImage, setHasImage] = useState(false);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const toggleCamera = async () => {
    if (isCameraActive) {
      if (cameraRef.current) {
        cameraRef.current.getTracks().forEach(track => track.stop());
      }
      setIsCameraActive(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        cameraRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setIsCameraActive(true);
        setHasImage(false);
      } catch (err) {
        console.error('Error accessing camera:', err);
        alert('Unable to access camera. Please check permissions.');
      }
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (uploadedImageRef.current) {
          uploadedImageRef.current.src = e.target.result;
          setHasImage(true);
          if (isCameraActive && cameraRef.current) {
            cameraRef.current.getTracks().forEach(track => track.stop());
            setIsCameraActive(false);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const captureImage = () => {
    if (videoRef.current && isCameraActive) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg');
      if (uploadedImageRef.current) {
        uploadedImageRef.current.src = imageData;
        setHasImage(true);
      }
    }
  };

  return (
    <div className="camera-section">
      <div className="section-header">
        <h3><FaVideo /> Driver Monitoring</h3>
      </div>
      <div className="camera-container">
        <video 
          ref={videoRef}
          id="camera-feed" 
          autoPlay 
          playsInline 
          style={{ display: isCameraActive ? 'block' : 'none', width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <img 
          ref={uploadedImageRef}
          id="uploaded-image" 
          alt="Uploaded preview"
          style={{ display: hasImage && !isCameraActive ? 'block' : 'none', width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {!isCameraActive && !hasImage && (
          <div className="camera-placeholder">
            <FaVideo style={{ fontSize: '4rem', marginBottom: '15px', opacity: 0.5 }} />
            <p>Camera feed will appear here</p>
            <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Click 'Start Camera' to begin monitoring</p>
          </div>
        )}
      </div>
      <div className="camera-controls">
        <button className="btn btn-primary" onClick={toggleCamera}>
          <FaVideo /> {isCameraActive ? 'Stop Camera' : 'Start Camera'}
        </button>
        <label className="btn btn-success">
          <FaUpload /> Upload Image
          <input 
            type="file" 
            ref={fileInputRef}
            className="file-upload" 
            accept="image/*" 
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>
        <button className="btn btn-secondary" onClick={captureImage} disabled={!isCameraActive}>
          <FaCamera /> Capture Image
        </button>
        <button className="btn btn-danger" onClick={onAnalyze} disabled={isAnalyzing}>
          <FaChartLine /> {isAnalyzing ? 'Analyzing...' : 'Analyze Driver Behavior'}
        </button>
        <button className="btn btn-warning" onClick={onGenerateReport}>
          <FaFilePdf /> Generate Report
        </button>
      </div>
    </div>
  );
};

export default CameraSection;