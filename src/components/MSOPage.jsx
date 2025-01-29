import React, { useState } from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const MSOPage = () => {
  const [msoReference, setMsoReference] = useState('');
  const [msoStartDate, setMsoStartDate] = useState('');
  const [msoEndDate, setMsoEndDate] = useState('');
  const [faultReportedSameDay, setFaultReportedSameDay] = useState(false);
  const [faultReportDate, setFaultReportDate] = useState('');
  const [faultResolvedDate, setFaultResolvedDate] = useState('');
  const [calculationResult, setCalculationResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!msoReference || !msoStartDate || !msoEndDate || (!faultReportedSameDay && (!faultReportDate || !faultResolvedDate))) {
      alert('Please fill out all required fields');
      return;
    }

    const startDate = new Date(msoStartDate);
    const endDate = new Date(msoEndDate);
    const reportDate = faultReportedSameDay ? startDate : new Date(faultReportDate);
    const resolveDate = faultReportedSameDay ? endDate : new Date(faultResolvedDate);

    if (resolveDate < reportDate) {
      alert('Fault resolved date cannot be before fault report date');
      return;
    }

    let totalDays = Math.ceil((resolveDate - reportDate) / (1000 * 60 * 60 * 24));
    const dailyRate = 9.76;
    totalDays = Math.min(totalDays, 60); // Cap at 60 days
    const totalCompensation = totalDays * dailyRate;

    setCalculationResult(
      `MSO Compensation Calculation\n\n` +
      `MSO Reference: ${msoReference}\n` +
      `MSO Start Date: ${msoStartDate}\n` +
      `MSO End Date: ${msoEndDate}\n\n` +
      `Fault Reported Same Day: ${faultReportedSameDay ? "Yes" : "No"}\n` +
      (!faultReportedSameDay ? `Fault Report Date: ${faultReportDate}\nFault Resolved Date: ${faultResolvedDate}\n` : '') +
      `Total Days Covered: ${totalDays}\n` +
      `Compensation: ${totalCompensation.toFixed(2)}`
    );
  };

  // Handle reset button
  const handleReset = () => {
    setMsoReference('');
    setMsoStartDate('');
    setMsoEndDate('');
    setFaultReportedSameDay('');
    setFaultReportDate('');
    setFaultResolvedDate('');
    setCalculationResult(null);
  };

   // Handle copy button
   const handleCopy = () => {
    if (compensationDetails) {
      navigator.clipboard.writeText(compensationDetails);
    }
  };

  return (
    <div className="app-container">
      <MenuBar currentPage="mso" />
      
      <main className="content">
      <h1>MSO Compensation Calculator</h1>
      <p>Calculate compensation for MSO's - Mass Service Orders</p>
      <p>This Caclulator is still in testing, act accordingly.</p>
        <div className="calculator-container">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>MSO Reference:*</label>
              <input type="text" value={msoReference} onChange={(e) => setMsoReference(e.target.value)} />
            </div>
            <div className="form-row">
              <div className="form-group" style={{ width: '48%' }}>
                <label>MSO Start Date:*</label>
                <input type="date" value={msoStartDate} onChange={(e) => setMsoStartDate(e.target.value)} />
              </div>
              <div className="form-group" style={{ width: '48%' }}>
                <label>MSO End Date:*</label>
                <input type="date" value={msoEndDate} onChange={(e) => setMsoEndDate(e.target.value)} />
              </div>
            </div>
            <div className="form-group checkbox-group">
              <input type="checkbox" checked={faultReportedSameDay} onChange={() => setFaultReportedSameDay(!faultReportedSameDay)} />
              <label>Was fault reported on the same day MSO started?</label>
            </div>
            {!faultReportedSameDay && (
              <div className="form-row">
                <div className="form-group" style={{ width: '48%' }}>
                  <label>Fault Report Date:*</label>
                  <input type="date" value={faultReportDate} onChange={(e) => setFaultReportDate(e.target.value)} />
                </div>
                <div className="form-group" style={{ width: '48%' }}>
                  <label>Fault Resolved Date:*</label>
                  <input type="date" value={faultResolvedDate} onChange={(e) => setFaultResolvedDate(e.target.value)} />
                </div>
              </div>
            )}
            <div className="button-group">
              <button type="submit" className="submit-button">Calculate</button>
              {calculationResult !== null && (
                <button type="button" className="copy-button" onClick={handleCopy}>Copy</button> 
              )}             
              {calculationResult !== null && (
                <button type="button" className="reset-button" onClick={handleReset}>Reset</button>
              )}
            </div>
          </form>
          {calculationResult && (
            <div className="result">
              <h3 style={{ textAlign: 'center' }}>Compensation Details</h3>
              <pre style={{ textAlign: 'left', whiteSpace: 'pre-wrap' }}>{calculationResult}</pre>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MSOPage;
