import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <MenuBar currentPage="home" />

      <header className="app-header">
        <h1>AutoComp Tools</h1>
        <p>Choose a tool to get started</p>
      </header>

      <main className="home-content">
        <div className="home-box">
          <h2>Fault Calculator</h2>
          <button
            className="launch-button"
            onClick={() => navigate('/fault')}
          >
            Launch
          </button>
        </div>

        <div className="home-box">
          <h2>Order Calculator</h2>
          <button
            className="launch-button"
            onClick={() => navigate('/order')}
          >
            Launch
          </button>
        </div>

        <div className="home-box">
          <h2>MSO Calculator</h2>
          <button
            className="launch-button"
            onClick={() => navigate('/mso')}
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
