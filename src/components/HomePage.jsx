import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const HomePage = () => {
  return (
    <div className="app-container">
      <MenuBar currentPage="home" />
      <main className="home-content">
      <h1>AutoComp Tools</h1>

        <div className="home-box">
          <h2>Fault Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/fault'}
          >
            Launch
          </button>
        </div>

        <div className="home-box">
          <h2>Order Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/order'}
          >
            Launch
          </button>
        </div>

        <div className="home-box">
          <h2>MSO Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/mso'}
          >
            Launch
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
