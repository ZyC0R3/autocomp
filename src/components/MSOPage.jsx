import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const MSOPage = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh', position: 'relative', paddingBottom: '60px' }}>
      <MenuBar currentPage="mso" />

      <header style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#0056d6' }}>MSO Impact Calculator</h1>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Calculate compensation for MSO (Major Service Outages)</p>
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
            textAlign: 'left',
            width: '80%',
            maxWidth: '800px',
          }}
        >
          <h2 style={{ color: '#0056d6', marginBottom: '15px' }}>About MSO Compensation</h2>
          <p>
            This page is designed to calculate compensation for customers impacted by Major Service Outages (MSO). MSO events typically affect multiple customers and require unique calculations.
          </p>

          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>Coming Soon</h2>
          <p>
            The MSO Calculator functionality is under development and will be available in future versions.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MSOPage;