import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const HomePage = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh', position: 'relative', paddingBottom: '60px' }}>
      <MenuBar currentPage="home" />

      <header style={{ textAlign: 'center'}}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#0056d6' }}>AutoComp Tools</h1>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Choose a tool to get started</p>
      </header>

      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '30px',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
            width: '300px',
          }}
        >
          <h2 style={{ marginBottom: '15px', color: '#0056d6' }}>Delayed Fault Compensation Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/fault'}
          >
            Launch
          </button>
        </div>

        <div
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
            width: '300px',
          }}
        >
          <h2 style={{ marginBottom: '15px', color: '#0056d6' }}>Delayed Order Compensation Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/order'}
          >
            Launch
          </button>
        </div>

        <div
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
            width: '300px',
          }}
        >
          <h2 style={{ marginBottom: '15px', color: '#0056d6' }}>MSO Impact Compensation Calculator</h2>
          <button
            className="launch-button"
            onClick={() => window.location.href = '/mso'}
          >
            Launch
          </button>
        </div>
      </main>

      <Footer></Footer>
    </div>
  );
};

export default HomePage;
