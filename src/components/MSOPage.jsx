import React, { useState, useEffect } from "react";
import "../styles/styles.css";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

const MSOPage = () => {
  // Define state variables for form inputs and calculation result
  const [msoReference, setMsoReference] = useState("");
  const [msoStartDate, setMsoStartDate] = useState("");
  const [msoEndDate, setMsoEndDate] = useState("");
  const [faultReportedSameDay, setFaultReportedSameDay] = useState(false);
  const [faultReportDate, setFaultReportDate] = useState("");
  const [faultResolvedDate, setFaultResolvedDate] = useState("");
  const [calculationResult, setCalculationResult] = useState(null);
  const [bankHolidays, setBankHolidays] = useState([]);

  // Fetch bank holidays on component mount
  useEffect(() => {
    const fetchBankHolidays = async () => {
      try {
        const response = await fetch("https://www.gov.uk/bank-holidays.json");
        const data = await response.json();
        const englandWalesHolidays = data["england-and-wales"].events.map(
          (event) => event.date
        );
        setBankHolidays(englandWalesHolidays);
      } catch (error) {
        console.error("Error fetching bank holidays:", error);
      }
    };
    fetchBankHolidays();
  }, []);

  // Check if a given date is a working day (Mon-Fri, excluding bank holidays)
  const isWorkingDay = (date) => {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    const formattedDate = date.toISOString().split("T")[0];
    return day !== 0 && day !== 6 && !bankHolidays.includes(formattedDate); // Exclude weekends & bank holidays
  };

  // Handle form submission and result calculation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !msoReference ||
      !msoStartDate ||
      !msoEndDate ||
      (!faultReportedSameDay && (!faultReportDate || !faultResolvedDate))
    ) {
      setCalculationResult(
        `I can not work out compensation without all the required information.`
      );
      //console.log(`MSO BREAKPOINT 1: Missing required information`);
      return;
    }

    // Validate dates
    const startDate = new Date(msoStartDate);
    const endDate = new Date(msoEndDate);
    const reportDate = faultReportedSameDay
      ? startDate
      : new Date(faultReportDate);
    const resolveDate = faultReportedSameDay
      ? endDate
      : new Date(faultResolvedDate);

    if (endDate <= startDate) {
      setCalculationResult(
        `MSO resolved date must be after the fault report date, Please check the dates provided.`
      );
      //console.log(`MSO BREAKPOINT 2: MSO resolved date must be after the fault report date`);
      return;
    }
    if (resolveDate <= reportDate) {
      setCalculationResult(
        `Fault resolved date must be after the fault report date`
      );
      //console.log(`MSO BREAKPOINT 3: Fault resolved date must be after the fault report date`);
      return;
    }

    // Adjust start date to exclude the MSO start and end dates
    let adjustedStartDate = new Date(reportDate);
    adjustedStartDate.setDate(adjustedStartDate.getDate() + 1); // Exclude MSO start date

    let adjustedEndDate = new Date(resolveDate);
    adjustedEndDate.setDate(adjustedEndDate.getDate() - 1); // Exclude MSO end date

    // Skip the first two working days
    let workingDaysSkipped = 0;
    let totalDays = 0;
    let currentDate = new Date(adjustedStartDate);

    // Calculate total working days
    while (currentDate <= adjustedEndDate) {
      if (isWorkingDay(currentDate)) {
        if (workingDaysSkipped < 2) {
          workingDaysSkipped++;
        } else {
          totalDays++;
        }
      } else if (workingDaysSkipped >= 2) {
        totalDays++; // Include weekends after skipping first two working days
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Calculate compensation
    const dailyRate = 9.76;
    totalDays = Math.min(totalDays, 60); // Cap at 60 days
    const totalCompensation = totalDays * dailyRate;

    if (totalDays <= 0) {
      setCalculationResult(
        `MSO Compensation Calculation\n\n` +
          `MSO Reference: ${msoReference}\n` +
          `MSO Start Date: ${msoStartDate}\n` +
          `MSO End Date: ${msoEndDate}\n\n` +
          `No automatic compensation due as resolved in first 2 working days.`
      );
      // console.log(`MSO BREAKPOINT 4: No automatic compensation due as resolved in first 2 working days`);
      return;
    }

    if (msoStartDate === faultReportDate) {
      setCalculationResult(
        `MSO Compensation Calculation\n\n` +
          `MSO Reference: ${msoReference}\n` +
          `MSO Start Date: ${msoStartDate}\n` +
          `MSO End Date: ${msoEndDate}\n\n` +
          `Fault Reported Same Day: Yes\n` +
          `Total Days Covered: ${totalDays}\n` +
          `Compensation: ${totalCompensation.toFixed(2)}\n\n` +
          `Credit to be applied: ${totalCompensation.toFixed(2)}`
      );
      // console.log(`MSO BREAKPOINT 5: Fault reported same day but checkbox not checked`);
      return;
    }
    setCalculationResult(
      `MSO Compensation Calculation\n\n` +
        `MSO Reference: ${msoReference}\n` +
        `MSO Start Date: ${msoStartDate}\n` +
        `MSO End Date: ${msoEndDate}\n\n` +
        `Fault Reported Same Day: ${faultReportedSameDay ? "Yes" : "No"}\n` +
        (!faultReportedSameDay
          ? `Fault Report Date: ${faultReportDate}\nFault Resolved Date: ${faultResolvedDate}\n`
          : "") +
        `Total Days Covered: ${totalDays}\n` +
        `Compensation: ${totalCompensation.toFixed(2)}\n\n` +
        `Credit to be applied: ${totalCompensation.toFixed(2)}`
    );
    // console.log(`MSO BREAKPOINT 6: Main calculation result`);
  };

  // Handle reset button
  const handleReset = () => {
    setMsoReference("");
    setMsoStartDate("");
    setMsoEndDate("");
    setFaultReportedSameDay("");
    setFaultReportDate("");
    setFaultResolvedDate("");
    setCalculationResult(null);
  };

  // Handle copy button
  const handleCopy = () => {
    if (calculationResult) {
      navigator.clipboard.writeText(calculationResult);
    }
  };

  // Handle report issue button
  const handleReportIssue = () => {
    const subject = encodeURIComponent("AutoComp MSO Issue Report");

    // Collect relevant form data
    const details = `
  Issue Description:
  [Please describe the issue here...]
  --------------------------------
  Issue Reported from AutoComp MSO Tool
  --------------------------------
  MSO Reference: ${msoReference || "N/A"}
  MSO Start Date: ${msoStartDate || "N/A"}
  MSO End Date: ${msoEndDate || "N/A"}
  Fault Reported Same Day: ${faultReportedSameDay ? "Yes" : "No"}
  Fault Report Date: ${faultReportDate || "N/A"}
  Fault Resolved Date: ${faultResolvedDate || "N/A"}
  --------------------------------
  Compensation Calculatore Result: 
  --------------------------------
  ${calculationResult || "N/A"}
  --------------------------------
    `;

    const body = encodeURIComponent(details);

    // Open the user's email client with pre-filled details
    window.location.href = `mailto:relay-react-app@zycore.co.uk?subject=${subject}&body=${body}`;
  };

  // Define state variable for rules expansion
  const [rulesExpanded, setRulesExpanded] = useState(false);

  // Render the MSO Compensation Calculator
  return (
    <div className="app-container">
      <MenuBar currentPage="mso" />
      <main className="content">
        <h1>MSO Compensation Calculator</h1>
        <p>Calculate compensation for MSO's - Mass Service Outages</p>
        <div className="calculator-container">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>MSO Reference:*</label>
              <input
                type="text"
                value={msoReference}
                onChange={(e) => setMsoReference(e.target.value)} // Call setMsoReference function
              />
            </div>
            <div className="form-row">
              <div className="form-group" style={{ width: "48%" }}>
                <label>MSO Start Date:*</label>
                <input
                  type="date"
                  value={msoStartDate}
                  onChange={(e) => setMsoStartDate(e.target.value)} // Call setMsoStartDate function
                />
              </div>
              <div className="form-group" style={{ width: "48%" }}>
                <label>MSO End Date:*</label>
                <input
                  type="date"
                  value={msoEndDate}
                  onChange={(e) => setMsoEndDate(e.target.value)} // Call setMsoEndDate function
                />
              </div>
            </div>
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                checked={faultReportedSameDay}
                onChange={() => setFaultReportedSameDay(!faultReportedSameDay)} // Toggle faultReportedSameDay state
              />
              <label>
                Check box if fault reported on the same day MSO start date.
              </label>
            </div>
            {!faultReportedSameDay && (
              <div className="form-row">
                <div className="form-group" style={{ width: "48%" }}>
                  <label>Fault Report Date:*</label>
                  <input
                    type="date"
                    value={faultReportDate}
                    onChange={(e) => setFaultReportDate(e.target.value)} // Call setFaultReportDate function
                  />
                </div>
                <div className="form-group" style={{ width: "48%" }}>
                  <label>Fault Resolved Date:*</label>
                  <input
                    type="date"
                    value={faultResolvedDate}
                    onChange={(e) => setFaultResolvedDate(e.target.value)} // Call setFaultResolvedDate function
                  />
                </div>
              </div>
            )}
            <div className="button-group">
              <button type="submit" className="submit-button">
                {" "}
                Calculate{" "}
              </button>
              {calculationResult !== null && (
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopy} // Call handleCopy function
                >
                  {" "}
                  Copy{" "}
                </button>
              )}
              {calculationResult !== null && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset} // Call handleReset function
                >
                  {" "}
                  Reset{" "}
                </button>
              )}
              {calculationResult !== null && (
                <button
                  type="button"
                  className="report-button"
                  onClick={handleReportIssue} // Call handleReportIssue function
                >
                  Report Issue
                </button>
              )}
            </div>
          </form>

          {calculationResult && (
            <div className="result">
              <h3 style={{ textAlign: "center", whiteSpace: "pre-wrap" }}>
                Compensation Details
              </h3>
              <pre style={{ textAlign: "left", whiteSpace: "pre-wrap" }}>
                {calculationResult}
              </pre>
            </div>
          )}
        </div>
        <div className="calculator-container">
          <h2
            className="collapsible-header"
            onClick={() => setRulesExpanded(!rulesExpanded)} // Toggle rulesExpanded state
          >
            Calculation Rules {rulesExpanded ? "▲" : "▼"}
          </h2>
          {rulesExpanded && (
            <div className="collapsible-content">
              <p>The MSO Compensation Calculator follows these rules:</p>
              <p>
                Compensation is provided for total loss of service only at £9.76
                per day.
              </p>
              <p>
                If the fault was reported on the same day the MSO started, The
                first 48 working hours after the MSO is raised are not counted.
              </p>
              <p>
                Compensation is calculated from the end of the 48-hour exclusion
                period until the day before the fault is cleared.
              </p>
              <p>
                If the fault was reported after the MSO start date, compensation
                is calculated from the reported fault, minus the the first 48
                working hours until the end date of the MSO or the fault is
                resolved, whichever is last.
              </p>
              <p>
                Only working days (Monday-Friday) are considered within the
                48-hour exclusion period, excluding weekends and UK bank
                holidays.
              </p>
              <p>
                After the first 48 working hours, weekends and bank holidays are
                included in compensation.
              </p>
              <p>Compensation is capped at a maximum of 60 working days.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MSOPage;
