import React, { useState, useEffect } from 'react';
import './styles.css';

const FaultCalculator = () => {
  const [serviceType, setServiceType] = useState('');
  const [faultSubtype, setFaultSubtype] = useState('');
  const [startDate, setStartDate] = useState('');
  const [clearedDate, setClearedDate] = useState('');
  const [closedDate, setClosedDate] = useState('');
  const [compensation, setCompensation] = useState(null);
  const [compensationDetails, setCompensationDetails] = useState('');
  const [bankHolidays, setBankHolidays] = useState([]);

  // Define fault subtypes for each service
  const faultSubtypes = {
    Broadband: ["Slow Speed", "No Connection", "Intermittent & Dropping"],
    Landline: ["Noisy Line", "No Dial Tone", "Feature", "Other"],
  };

  
  // Fetch UK bank holidays dynamically
  useEffect(() => {
    const fetchBankHolidays = async () => {
      try {
        const response = await fetch('https://www.gov.uk/bank-holidays.json');
        const data = await response.json();
        const englandWalesHolidays = data['england-and-wales'].events.map(event => event.date);
        setBankHolidays(englandWalesHolidays);
      } catch (error) {
        console.error('Error fetching bank holidays:', error);
      }
    };

    fetchBankHolidays();
  }, []);

  // Check if a date is a working day
  const isWorkingDay = (date) => {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    const dateString = date.toISOString().split("T")[0];
    return day !== 0 && day !== 6 && !bankHolidays.includes(dateString);
  };

  // Calculate the compensation start date, accounting for 48 working hours
  const calculateCompensationStartDate = (start) => {
    let currentDate = new Date(start);
    let hoursCounted = 0;

    while (hoursCounted < 48) {
      currentDate.setDate(currentDate.getDate() + 1);
      if (isWorkingDay(currentDate)) {
        hoursCounted += 24;
      }
    }

    return currentDate;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!serviceType || !faultSubtype || !startDate || !clearedDate || !closedDate) {
      alert('Please fill out all fields');
      return;
    }

    const faultStart = new Date(startDate);
    const faultCleared = new Date(clearedDate);
    const faultClosed = new Date(closedDate);

    if (faultCleared < faultStart) {
      alert('Fault Cleared Date cannot be before Fault Start Date');
      return;
    }

    if (faultClosed < faultCleared) {
      alert('Fault Closed Date cannot be before Fault Cleared Date');
      return;
    }

    // Calculate the adjusted compensation start date
    const compensationStartDate = calculateCompensationStartDate(faultStart);

    // Calculate compensation only for days between the adjusted start date and the day before the cleared date
    const adjustedClearedDate = new Date(faultCleared);
    adjustedClearedDate.setDate(adjustedClearedDate.getDate() - 1);

    const totalDays = calculateDays(faultStart, adjustedClearedDate);
    const adjustedDays = calculateDays(compensationStartDate, adjustedClearedDate);
    const compensableDays = adjustedDays > 0 ? adjustedDays : 0;
    const dailyRate = 9.76; // Updated daily rate for faults
    const totalCompensation = compensableDays * dailyRate;

    const faultStartFormatted = faultStart.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const adjustedClearedDateFormatted = adjustedClearedDate.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const faultClearedFormatted = faultCleared.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const faultClosedFormatted = faultClosed.toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    setCompensation(totalCompensation);
    setCompensationDetails(
      `AUTOCOMP TEAM\n` +
      `Fault - ${faultSubtype}\n\n` +
      `Fault Raised: ${faultStartFormatted}\n` +
      `Fault Cleared: ${faultClearedFormatted}\n` +
      `Fault Closed: ${faultClosedFormatted}\n` +
      `Result: Fault opened for ${totalDays + 1} days\n\n` +
      `It is ${totalDays + 1} days from the start date to the cleared date\n\n` +
      `Minus first 48 working hours and the day the fault cleared\n` +
      `${compensableDays} days at £${dailyRate.toFixed(2)} a day is £${totalCompensation.toFixed(2)}\n\n` +
      `Credit to be applied of £${totalCompensation.toFixed(2)}`
    );
  };

  // Function to calculate the difference in days between two dates
  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Handle reset button
  const handleReset = () => {
    setServiceType('');
    setFaultSubtype('');
    setStartDate('');
    setClearedDate('');
    setClosedDate('');
    setCompensation(null);
    setCompensationDetails('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Compensation Calculator</h1>
        <div className="button-container">
          <button className="tab-button">Fault</button>
          <button className="tab-button">Order</button>
        </div>
      </header>

      <main className="content">
        <div className="calculator-container">
          <h2>Fault Compensation Calculator</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Service Type:</label>
              <select
                value={serviceType}
                onChange={(e) => {
                  setServiceType(e.target.value);
                  setFaultSubtype(''); // Reset fault subtype when service type changes
                }}
              >
                <option value="">-- Select Service --</option>
                <option value="Landline">Landline</option>
                <option value="Broadband">Broadband</option>
              </select>
            </div>

            {serviceType && (
              <div className="form-group">
                <label>Fault Subtype:</label>
                <select
                  value={faultSubtype}
                  onChange={(e) => setFaultSubtype(e.target.value)}
                >
                  <option value="">-- Select Fault Subtype --</option>
                  {faultSubtypes[serviceType].map((subtype, index) => (
                    <option key={index} value={subtype}>
                      {subtype}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Fault Start Date:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Fault Cleared Date:</label>
              <input
                type="date"
                value={clearedDate}
                onChange={(e) => setClearedDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Fault Closed Date:</label>
              <input
                type="date"
                value={closedDate}
                onChange={(e) => setClosedDate(e.target.value)}
              />
            </div>

            <div className="button-group" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button type="submit" className="submit-button">Calculate Compensation</button>
              {compensation !== null && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset}
                >
                  Reset
                </button>
              )}
            </div>
          </form>

          {compensation !== null && (
            <div className="result">
              <h3>Compensation Details</h3>
              <pre>{compensationDetails}</pre>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FaultCalculator;
