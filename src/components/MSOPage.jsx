import React, { useState, useEffect } from "react";
import "../styles/styles.css";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

const MSOPage = () => {
  const [msoReference, setMsoReference] = useState("");
  const [msoStartDate, setMsoStartDate] = useState("");
  const [msoEndDate, setMsoEndDate] = useState("");
  const [faultReportedSameDay, setFaultReportedSameDay] = useState(false);
  const [faultReportDate, setFaultReportDate] = useState("");
  const [faultResolvedDate, setFaultResolvedDate] = useState("");
  const [calculationResult, setCalculationResult] = useState(null);
  const [bankHolidays, setBankHolidays] = useState([]);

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

  const isWorkingDay = (date) => {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    const formattedDate = date.toISOString().split("T")[0];
    return day !== 0 && day !== 6 && !bankHolidays.includes(formattedDate); // Exclude weekends & bank holidays
  };

  const calculateWorkingDays = (start, end) => {
    let count = 0;
    let currentDate = new Date(start);
    let workingDaysSkipped = 0;

    while (currentDate <= end) {
      const formattedDate = currentDate.toISOString().split("T")[0];
      if (isWorkingDay(currentDate)) {
        if (workingDaysSkipped < 2) {
          workingDaysSkipped++;
        } else {
          count++;
        }
      } else if (workingDaysSkipped >= 2) {
        count++; // Include weekends after the first two working days are skipped
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return count;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !msoReference ||
      !msoStartDate ||
      !msoEndDate ||
      (!faultReportedSameDay && (!faultReportDate || !faultResolvedDate))
    ) {
      alert("Please fill out all required fields");
      return;
    }

    const startDate = new Date(msoStartDate);
    const endDate = new Date(msoEndDate);
    const reportDate = faultReportedSameDay
      ? startDate
      : new Date(faultReportDate);
    const resolveDate = faultReportedSameDay
      ? endDate
      : new Date(faultResolvedDate);

    if (resolveDate <= reportDate) {
      alert("Fault resolved date must be after the fault report date");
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

  const handleReportIssue = () => {
    const subject = encodeURIComponent("AutoComp MSO Issue Report");

    // Collect relevant form data
    const details = `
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
  Issue Description:
  [Please describe the issue here...]
    `;

    const body = encodeURIComponent(details);

    // Open the user's email client with pre-filled details
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  const [rulesExpanded, setRulesExpanded] = useState(false);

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
                onChange={(e) => setMsoReference(e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="form-group" style={{ width: "48%" }}>
                <label>MSO Start Date:*</label>
                <input
                  type="date"
                  value={msoStartDate}
                  onChange={(e) => setMsoStartDate(e.target.value)}
                />
              </div>
              <div className="form-group" style={{ width: "48%" }}>
                <label>MSO End Date:*</label>
                <input
                  type="date"
                  value={msoEndDate}
                  onChange={(e) => setMsoEndDate(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                checked={faultReportedSameDay}
                onChange={() => setFaultReportedSameDay(!faultReportedSameDay)}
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
                    onChange={(e) => setFaultReportDate(e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ width: "48%" }}>
                  <label>Fault Resolved Date:*</label>
                  <input
                    type="date"
                    value={faultResolvedDate}
                    onChange={(e) => setFaultResolvedDate(e.target.value)}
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
                  onClick={handleCopy}
                >
                  {" "}
                  Copy{" "}
                </button>
              )}
              {calculationResult !== null && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset}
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
                {" "}
                {calculationResult}
              </pre>
            </div>
          )}
        </div>
        <div className="calculator-container">
          <h2
            className="collapsible-header"
            onClick={() => setRulesExpanded(!rulesExpanded)}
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
