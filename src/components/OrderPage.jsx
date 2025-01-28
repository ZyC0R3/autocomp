import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const OrderPage = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh', position: 'relative', paddingBottom: '60px' }}>
      <MenuBar currentPage="order" />

      <header style={{ textAlign: 'center'}}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#0056d6' }}>Order Calculator</h1>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Calculate compensation for delayed orders</p>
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
          <h2 style={{ color: '#0056d6', marginBottom: '15px' }}>About Order Compensation</h2>
          <p>
            This page will calculate compensation for delayed orders. Enter the necessary details about the order, such as the delay start and end date, to get an accurate compensation calculation.
          </p>

          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>Coming Soon</h2>
          <p>
            The Order Calculator functionality is under development and will be available in future versions.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderPage;