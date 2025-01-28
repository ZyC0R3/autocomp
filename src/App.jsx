import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import FaultCalculator from './components/FaultCalculator';
import OrderPage from './components/OrderPage';
import MSOPage from './components/MSOPage';
import AboutPage from './components/AboutPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fault" element={<FaultCalculator />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/mso" element={<MSOPage />} />
        <Route path="/info" element={<AboutPage />} />
      </Routes>
    </Router>
  );
};

export default App;
