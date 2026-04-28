import { useState, useEffect, useRef, useCallback } from 'react';
import cameraService from '../services/cameraService';

export const useCamera = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [hasImage, setHasImage] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cameraPermissions, setCameraPermissions] = useState({ state: 'unknown', canRequest: true });
  
  const videoRef = useRef(null);
  const uploadedImageRef = useRef(null);

  // Check camera permissions on mount
  useEffect(() => {
    const checkPermissions = async () => {
      const permissions = await cameraService.checkCameraPermissions();
      setCameraPermissions(permissions);
    };
    checkPermissions();
    
    // Set video element reference in service
    if (videoRef.current) {
      cameraService.setVideoElement(videoRef.current);
    }
    
    // Set up stream change callback
    cameraService.onStreamChange = (active, stream, errorMsg) => {
      setIsCameraActive(active);
      if (errorMsg) {
        setError(errorMsg);
        setTimeout(() => setError(null), 5000);
      }
    };
    
    return () => {
      cameraService.cleanup();
    };
  }, []);

  // Update video element when ref changes
  useEffect(() => {
    if (videoRef.current) {
      cameraService.setVideoElement(videoRef.current);
    }
  }, [videoRef.current]);

  const startCamera = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const result = await cameraService.startCamera();
    if (!result.success) {
      setError(result.error);
    }
    setIsLoading(false);
    return result;
  }, []);

  const stopCamera = useCallback(async () => {
    setIsLoading(true);
    const result = await cameraService.stopCamera();
    setIsCameraActive(false);
    setHasImage(false);
    setUploadedImage(null);
    setIsLoading(false);
    return result;
  }, []);

  const toggleCamera = useCallback(async () => {
    if (isCameraActive) {
      return await stopCamera();
    } else {
      return await startCamera();
    }
  }, [isCameraActive, startCamera, stopCamera]);

  const captureImage = useCallback(() => {
    const result = cameraService.captureImage();
    if (result.success) {
      setUploadedImage(result.imageData);
      setHasImage(true);
      if (isCameraActive) {
        stopCamera();
      }
    }
    return result;
  }, [isCameraActive, stopCamera]);

  const handleFileUpload = useCallback(async (file) => {
    if (!file) {
      setError('No file selected');
      return { success: false, error: 'No file selected' };
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await cameraService.processUploadedImage(file);
      if (result.success) {
        setUploadedImage(result.imageData);
        setHasImage(true);
        if (isCameraActive) {
          await stopCamera();
        }
        setIsLoading(false);
        return result;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
      return { success: false, error: error.message };
    }
  }, [isCameraActive, stopCamera]);

  const clearImage = useCallback(() => {
    setHasImage(false);
    setUploadedImage(null);
  }, []);

  const getCurrentImage = useCallback(async () => {
    if (isCameraActive && videoRef.current) {
      const result = await cameraService.captureFromVideoElement(videoRef.current);
      if (result.success) {
        return result.imageData;
      }
    } else if (uploadedImage) {
      return uploadedImage;
    }
    return null;
  }, [isCameraActive, uploadedImage]);

  const getCameraStatus = useCallback(() => {
    return {
      isActive: isCameraActive,
      hasImage,
      isLoading,
      error,
      permissions: cameraPermissions
    };
  }, [isCameraActive, hasImage, isLoading, error, cameraPermissions]);

  return {
    videoRef,
    uploadedImageRef,
    isCameraActive,
    hasImage,
    uploadedImage,
    error,
    isLoading,
    cameraPermissions,
    startCamera,
    stopCamera,
    toggleCamera,
    captureImage,
    handleFileUpload,
    clearImage,
    getCurrentImage,
    getCameraStatus
  };
};