import React from 'react';
import { FaHistory, FaCheck, FaExclamation, FaTimes } from 'react-icons/fa';

const ActivityFeed = ({ activities }) => {
  const getIcon = (type) => {
    switch(type) {
      case 'success': return <FaCheck />;
      case 'warning': return <FaExclamation />;
      case 'danger': return <FaTimes />;
      default: return <FaCheck />;
    }
  };

  return (
    <div className="activity-feed">
      <h3><FaHistory /> Recent Activity</h3>
      <div className="activity-feed-container">
        {activities.length === 0 ? (
          <div className="activity-item">
            <div className="activity-icon success">
              <FaCheck />
            </div>
            <div className="activity-content">
              <div className="activity-title">System Initialized</div>
              <div className="activity-time">Just now</div>
            </div>
          </div>
        ) : (
          activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                {getIcon(activity.type)}
              </div>
              <div className="activity-content">
                <div className="activity-title">{activity.message}</div>
                <div className="activity-time">{activity.time}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;