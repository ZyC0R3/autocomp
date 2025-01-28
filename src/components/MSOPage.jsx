import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const MSOPage = () => {
  return (
    <div className="app-container">
      <MenuBar currentPage="mso" />

      <main className="content">
      <h1>MSO Impact Calculator</h1>
      <h3>Calculate compensation for MSO (Major Service Outages)</h3>
        <div className="calculator-container">
          <p>
            This page is designed to calculate compensation for customers impacted by Major Service Outages (MSO). The functionality is under development and will be available in future updates.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MSOPage;
