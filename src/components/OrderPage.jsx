import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const OrderPage = () => {
  return (
    <div className="app-container">
      <MenuBar currentPage="order" />

      <main className="content">
      <h1>Delayed Order Compensation Calculator</h1>
      <h3>Provisioning, Home move and Regrade order compensation calculator</h3>
        <div className="calculator-container">
          <p>
            This page will allow users to calculate compensation for delayed orders. The functionality is under development and will be available in future updates.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderPage;
