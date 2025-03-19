import React, { useState, useEffect } from "react";
import "../styles/styles.css";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

const OrderPage = () => {
  const [orderType, setOrderType] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [ccdDate, setCcdDate] = useState("");
  const [visitMissed, setVisitMissed] = useState(false);
  const [oldVisitDate, setOldVisitDate] = useState("");
  const [newVisitDate, setNewVisitDate] = useState("");
  const [visitReason, setVisitReason] = useState("");
  const [serviceLiveDate, setServiceLiveDate] = useState("");
  const [calculationResult, setCalculationResult] = useState("");
  const [visitMissedRate, setVisitMissedRate] = useState(30.49);
  const [dailyRate, setDailyRate] = useState(6.1);
  const cutoffDate = "2025-04-01";
  const [ticketNumber, setTicketNumber] = useState("");
  const [ticketNumberAvailable, setTicketNumberAvailable] = useState(false);

  useEffect(() => {
    const dateToUse = orderDate;

    if (dateToUse) {
      const isBeforeCutoff = dateToUse < cutoffDate;
      setDailyRate(isBeforeCutoff ? 6.1 : 6.25);
      setVisitMissedRate(isBeforeCutoff ? 30.49 : 31.26);
    }
  }, [orderDate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!orderType || !orderDate || !ccdDate || !serviceLiveDate) {
      setCalculationResult(
        `I can not work out compensation without all the required information.`
      );
      return;
    }

    const orderPlaced = new Date(orderDate);
    const confirmedCommitment = new Date(ccdDate);
    const serviceLive = new Date(serviceLiveDate);
    const missedVisitDate = visitMissed ? new Date(oldVisitDate) : null;

    let totalDaysDelayed = 0;
    let missedVisitCompensation = 0;

    if (serviceLive > confirmedCommitment) {
      totalDaysDelayed = Math.min(
        60,
        Math.ceil((serviceLive - confirmedCommitment) / (1000 * 60 * 60 * 24))
      );
    }

    if (ticketNumber != "") {
      setTicketNumberAvailable(true);
    } else {
      setTicketNumberAvailable(false);
    }
    //console.log(`${ticketNumber} - ${ticketNumberAvailable}`);

    console.log(
      `ORDER BREAKPOINT 1 ${missedVisitDate}, ${confirmedCommitment}`
    );
    if (visitMissed) {
      if (missedVisitDate < serviceLive) {
        if (
          visitReason === "OR Missed" ||
          visitReason === "OR Changed after or on CCD"
          // console.log(`ORDER BREAKPOINT 1.1: ${missedVisitDate}, ${confirmedCommitment}`);
        ) {
          missedVisitCompensation = visitMissedRate;
        }
      } else if (
        missedVisitDate >= confirmedCommitment &&
        serviceLive >= missedVisitDate
        // console.log(`ORDER BREAKPOINT 1.2: ${missedVisitDate}, ${confirmedCommitment} & ${serviceLive}`);
      ) {
        if (
          visitReason === "OR Missed " ||
          visitReason === "OR Changed after or on CCD"
          // console.log(`ORDER BREAKPOINT 1.3: ${visitReason}`);
        ) {
          missedVisitCompensation = visitMissedRate;
        }
      }
      if (
        visitReason === "Customer Unavailable" ||
        visitReason === "Customer Changed Date"
        // console.log(`ORDER BREAKPOINT 1.4: $visitReason`);
      ) {
        missedVisitCompensation = 0;
        if (serviceLive <= confirmedCommitment) {
          setCalculationResult(
            `${
              ticketNumberAvailable
                ? `Order Compensation Calculation for ${orderType} Order - ${ticketNumber}\n\n`
                : `Order Compensation Calculation for ${orderType} Order\n\n`
            }` +
              `Order Placed: ${orderDate}\n` +
              `Confirmed Commitment Date: ${ccdDate}\n` +
              `Service Live Date: ${serviceLiveDate}\n\n` +
              `No automatic compensation due as the service went live on or before or Confirmed Commitment Date.`
          );
          // console.log(`ORDER BREAKPOINT 1.5: ${serviceLive}, ${confirmedCommitment}`);
          return;
        } else {
          setCalculationResult(
            `${
              ticketNumberAvailable
                ? `Order Compensation Calculation for ${orderType} Order - ${ticketNumber}\n\n`
                : `Order Compensation Calculation for ${orderType} Order\n\n`
            }` +
              `Order Placed: ${orderDate}\n` +
              `Confirmed Commitment Date: ${ccdDate}\n` +
              `Service Live Date: ${serviceLiveDate}\n\n` +
              `Missed Visit: ${visitMissed ? "Yes" : "No"}\n` +
              `Old Visit Date: ${oldVisitDate}\n` +
              `New Visit Date: ${newVisitDate}\n\n` +
              (visitMissed ? `Missed Visit Reason: ${visitReason}\n` : "") +
              `Delayed caused by customer, No Compensation due.`
          );
        }
        // console.log(`ORDER BREAKPOINT 2: main calculation`);
        return;
      }
    }
    // Cap the total days delayed at 60
    totalDaysDelayed = Math.min(totalDaysDelayed, 60);
    const totalCompensation =
      totalDaysDelayed * dailyRate + missedVisitCompensation;

    if (totalDaysDelayed === 0 && missedVisitCompensation === 0) {
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Order Compensation Calculation for ${orderType} Order - ${ticketNumber}\n\n`
            : `Order Compensation Calculation for ${orderType} Order\n\n`
        }` +
          `Order Placed: ${orderDate}\n` +
          `Confirmed Commitment Date: ${ccdDate}\n` +
          `Service Live Date: ${serviceLiveDate}\n\n` +
          `No automatic compensation due as the service went live on or before or Confirmed Commitment Date.`
      );
      // console.log(`ORDER BREAKPOINT 3: ${totalDaysDelayed}, ${missedVisitCompensation}`);
      return;
    }

    if (
      totalDaysDelayed === 0 &&
      missedVisitCompensation != 0 &&
      visitReason === "OR Changed after or on CCD"
    ) {
      setCalculationResult(
        `Please recheck visit reason and CCD Date as this indicates that the visit was missed after the CCD, But service went live before the CCD date proivided.`
      );
      // console.log(`ORDER BREAKPOINT 4: CCD Date and Visit Reason incorrect`);
      return;
    }

    // If there are no days delayed but there is missed visit compensation
    if (totalDaysDelayed === 0 && missedVisitCompensation != 0) {
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Order Compensation Calculation for ${orderType} Order - ${ticketNumber}\n\n`
            : `Order Compensation Calculation for ${orderType} Order\n\n`
        }` +
          `Order Placed: ${orderDate}\n` +
          `Confirmed Commitment Date: ${ccdDate}\n` +
          `Service Live Date: ${serviceLiveDate}\n\n` +
          `Missed Visit: ${visitMissed ? "Yes" : "No"}\n` +
          (visitMissed ? `Missed Visit Reason: ${visitReason}\n` : "") +
          (missedVisitCompensation > 0
            ? `Missed Visit Compensation: £${missedVisitCompensation.toFixed(
                2
              )}\n`
            : "") +
          (visitMissed ? `Old Visit Date: ${oldVisitDate}\n` : "") +
          (visitMissed ? `New Visit Date: ${newVisitDate}\n\n` : "") +
          `Credit to be applied: ${totalCompensation.toFixed(2)}`
      );

      // console.log(`ORDER BREAKPOINT 5: ${totalDaysDelayed}, ${missedVisitCompensation}`);
      return;
    }

    // Set the calculation result
    setCalculationResult(
      `${
        ticketNumberAvailable
          ? `Order Compensation Calculation for ${orderType} Order - ${ticketNumber}\n\n`
          : `Order Compensation Calculation for ${orderType} Order\n\n`
      }` +
        `Order Placed: ${orderDate}\n` +
        `Confirmed Commitment Date: ${ccdDate}\n` +
        `Service Live Date: ${serviceLiveDate}\n\n` +
        `Missed Visit: ${visitMissed ? "Yes" : "No"}\n` +
        (visitMissed ? `Missed Visit Reason: ${visitReason}\n` : "") +
        (missedVisitCompensation > 0
          ? `Missed Visit Compensation: £${missedVisitCompensation.toFixed(
              2
            )}\n`
          : "") +
        (visitMissed ? `Old Visit Date: ${oldVisitDate}\n` : "") +
        (visitMissed ? `New Visit Date: ${newVisitDate}\n\n` : "") +
        `Total Days Delayed: ${totalDaysDelayed}\n` +
        `Compensation for Delay: ${totalDaysDelayed} days at ${dailyRate.toFixed(
          2
        )} is ${(totalCompensation - missedVisitCompensation).toFixed(2)}\n\n` +
        `Credit to be applied: ${totalCompensation.toFixed(2)}`
    );
    // console.log(`ORDER BREAKPOINT 6: ${totalDaysDelayed}, ${missedVisitCompensation}`);
  };

  // Define function to handle resetting the form
  const handleReset = () => {
    setOrderType("");
    setOrderDate("");
    setCcdDate("");
    setVisitMissed(false);
    setOldVisitDate("");
    setNewVisitDate("");
    setVisitReason("");
    setServiceLiveDate("");
    setCalculationResult("");
    setTicketNumber(null);
  };

  // Define function to handle copying the result to the clipboard
  const handleCopy = () => {
    if (calculationResult) {
      navigator.clipboard.writeText(calculationResult);
    }
  };

  // Define function to handle reporting issues
  const handleReportIssue = () => {
    const subject = encodeURIComponent("AutoComp Order Issue Report");

    // Collect relevant form data
    const details = `
  Issue Description:
  [Please describe the issue here...]
  --------------------------------
  Issue Reported from AutoComp Order Calculator
  --------------------------------
  Order Type: ${orderType || "N/A"}
  Order Placed Date: ${orderDate || "N/A"}
  Confirmed Commitment Date (CCD): ${ccdDate || "N/A"}
  Scheduled Visit Missed: ${visitMissed ? "Yes" : "No"}
  Old Visit Date: ${oldVisitDate || "N/A"}
  New Visit Date: ${newVisitDate || "N/A"}
  Reason for Missed Visit: ${visitReason || "N/A"}
  Service Live Date: ${serviceLiveDate || "N/A"}
  --------------------------------
  Compensation Calculateor Result:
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

  // Return the JSX for the OrderPage component
  return (
    <div className="app-container">
      <MenuBar currentPage="order" />

      <main className="content">
        <h1>Delayed Order Compensation Calculator</h1>
        <h3>Calculate compensation for Order delays</h3>
        <div className="calculator-container" style={{ paddingTop: "20px" }}>
          <div className="form-group checkbox-group settings-group">
            <input
              type="checkbox"
              checked={visitMissed}
              onChange={() => setVisitMissed(!visitMissed)} // Toggle visitMissed state
            />
            <label>Scheduled Visit Missed or Order Delayed?</label>
          </div>
        </div>
        <div className="calculator-container">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Autocomp Values: </label>
                <label>{dailyRate} Delayed Order Rate Per Day</label>
                <label>{visitMissedRate} Missed Appointment</label>
              </div>
            </div>
            <div className="form-group">
              <label>Order Reference:</label>
              <input
                type="text"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                placeholder="Enter order reference"
              />
            </div>
            <div className="form-group">
              <label>Order Type:*</label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)} // Update orderType state
              >
                <option value="">-- Select Order Type --</option>
                <option value="New Provide">New Provide</option>
                <option value="Regrade">Regrade</option>
                <option value="Home Move">Home Move</option>
              </select>
            </div>

            <div className="form-group">
              <label>Order Placed Date:*</label>
              <input
                type="date"
                value={orderDate}
                onChange={(e) => setOrderDate(e.target.value)} // Update orderDate state
              />
            </div>

            <div className="form-group">
              <label>Confirmed Commitment Date (CCD):*</label>
              <input
                type="date"
                value={ccdDate}
                onChange={(e) => setCcdDate(e.target.value)} // Update ccdDate state
              />
            </div>
            {visitMissed && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>Original Date:</label>
                    <input
                      type="date"
                      value={oldVisitDate}
                      onChange={(e) => setOldVisitDate(e.target.value)} // Update oldVisitDate state
                    />
                  </div>
                  <div className="form-group">
                    <label>New Date:</label>
                    <input
                      type="date"
                      value={newVisitDate}
                      onChange={(e) => setNewVisitDate(e.target.value)} // Update newVisitDate state
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Reason for Missed Visit or Order Delay:</label>
                  <select
                    value={visitReason}
                    onChange={(e) => setVisitReason(e.target.value)} // Update visitReason state
                  >
                    <option value="">-- Select Reason --</option>
                    <option value="OR Changed prior to CCD">
                      OR Changed prior to CCD
                    </option>
                    <option value="OR Changed after or on CCD">
                      OR Changed after or on CCD
                    </option>
                    <option value="OR Missed">OR Missed</option>
                    <option value="Jeopardy Delay">Jeopardy Delay</option>
                    <option value="Customer Unavailable">
                      Customer Unavailable
                    </option>
                    <option value="Customer Changed Date">
                      Customer Changed Date
                    </option>
                  </select>
                </div>
              </>
            )}
            <div className="form-group">
              <label>Service Live Date:*</label>
              <input
                type="date"
                value={serviceLiveDate}
                onChange={(e) => setServiceLiveDate(e.target.value)} // Update serviceLiveDate state
              />
            </div>

            <div className="button-group">
              <button type="submit" className="submit-button">
                Calculate
              </button>
              {calculationResult && (
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopy} // Call handleCopy function
                >
                  Copy
                </button>
              )}
              {calculationResult && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset} // Call handleReset function
                >
                  Reset
                </button>
              )}
              {calculationResult !== "" && (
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
              <p>The Order Compensation Calculator follows these rules:</p>
              <p>
                Compensation is provided for delayed orders at £6.10 per day.
              </p>
              <p>
                If the service goes live after the Confirmed Commitment Date
                (CCD), compensation starts from the day after the CCD.
              </p>
              <p>
                If a scheduled visit was missed or delayed, additional
                compensation of £30.49 is applied only if the reason was due to
                OpenReach."
              </p>
              <p>
                If the reason for the missed visit was "Customer Unavailable" or
                "Customer Changed Date," no missed visit compensation is
                provided.
              </p>
              <p>
                If the missed visit occurred before the CCD, no delay
                compensation is provided, but the missed visit compensation may
                still apply.
              </p>
              <p>
                If the missed visit occurred after the CCD, compensation applies
                from the CCD date to the live date, and the missed visit
                compensation may still apply.
              </p>
              <p>Compensation is capped at a maximum of 60 days.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderPage;
