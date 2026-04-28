import React from 'react';
import { FaCarSide, FaBrain, FaHeartbeat, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import FeatureCard from './FeatureCard';
import './LandingPage.css';

const LandingPage = ({ onStartMonitoring }) => {
  const features = [
    {
      icon: <FaBrain />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms for accurate behavior prediction"
    },
    {
      icon: <FaHeartbeat />,
      title: "Real-time Monitoring",
      description: "Continuous tracking of vital parameters and driving patterns"
    },
    {
      icon: <FaShieldAlt />,
      title: "Safety First",
      description: "Proactive alerts and recommendations for safer driving"
    },
    {
      icon: <FaChartLine />,
      title: "Performance Insights",
      description: "Detailed analytics and performance tracking over time"
    }
  ];

  return (
    <div className="landing-container">
      <div className="animated-background"></div>
      <div className="content-wrapper">
        <div className="title-section">
          <div className="logo">
            <FaCarSide />
          </div>
          <h1 className="main-title">
            Driver Behavior <span className="glow-text">Monitoring</span>
          </h1>
          <p className="subtitle">AI-Powered Safety System</p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        <div className="description">
          <p className="desc-main">
            Advanced AI-powered system to monitor and analyze driver behavior in real-time.
            Ensure safety with comprehensive risk assessment and performance metrics.
          </p>
          <p className="desc-secondary">
            Our system uses state-of-the-art computer vision and sensor fusion technology
            to provide accurate, real-time feedback on driver behavior and safety.
          </p>
        </div>

        <button className="cta-button" onClick={onStartMonitoring}>
          Start Monitoring
        </button>
      </div>
    </div>
  );
};

export default LandingPage;