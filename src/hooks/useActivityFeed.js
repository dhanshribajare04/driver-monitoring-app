import { useState, useCallback } from 'react';

export const useActivityFeed = () => {
  const [activities, setActivities] = useState([]);

  const addActivity = useCallback((message, type = 'success') => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setActivities(prev => [
      {
        message,
        type,
        time: timeString
      },
      ...prev
    ].slice(0, 20));
  }, []);

  return { activities, addActivity };
};