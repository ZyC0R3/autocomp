import React, { useState, useEffect } from "react";
import "../styles/styles.css";
import MenuBar from "./MenuBar.jsx";
import Footer from "./Footer";

// Define the FaultCalculator component
const FaultCalculator = () => {
  const [serviceType, setServiceType] = useState("");
  const [faultSubtype, setFaultSubtype] = useState("");
  const [startDate, setStartDate] = useState("");
  const [clearedDate, setClearedDate] = useState("");
  const [startDateSecond, setStartDateSecond] = useState("");
  const [clearedDateSecond, setClearedDateSecond] = useState("");
  const [closedDate, setClosedDate] = useState("");
  const [calculationResult, setCalculationResult] = useState(null);
  const [bankHolidays, setBankHolidays] = useState([]);
  const [qubeFault, setQubeFault] = useState(false);
  const [qubeAppointmentDate, setQubeAppointmentDate] = useState("");
  const [qubeToSupplierDate, setQubeToSupplierDate] = useState("");
  const [multiFault, setMultiFault] = useState(false);
  const [visitMissed, setVisitMissed] = useState(false);
  const [visitReason, setVisitReason] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitMissedRate, setVisitMissedRate] = useState(30.49);
  const [dailyRate, setDailyRate] = useState(9.76);
  const [ticketNumber, setTicketNumber] = useState("");
  const [ticketNumberAvailable, setTicketNumberAvailable] = useState(false);
  const cutoffDate = "2025-04-01";
  const initialFaultStart = new Date(startDate);
  const faultCleared = new Date(clearedDate);
  const faultClosed = new Date(closedDate);
  const qubeAppDate = new Date(qubeAppointmentDate);
  const qubeEscDate = new Date(qubeToSupplierDate);
  const secondFaultStart = new Date(startDateSecond);
  const secondFaultCleared = new Date(clearedDateSecond);
  const missedVistDate = new Date(visitDate);

  let faultStart;
  let adjustedClearedDate;
  let daysBetween;
  let multiFaultValid = false;
  let visitMissedValid = false;
  let visitMissedNotValid = false;
  let multiFaultNotValid = false;

  // Fetch UK bank holidays dynamically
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
    // Call the fetchBankHolidays function
    fetchBankHolidays();
  }, []);

  useEffect(() => {
    const dateToUse = qubeFault ? qubeToSupplierDate : startDate;

    if (dateToUse) {
      const isBeforeCutoff = dateToUse < cutoffDate;
      setDailyRate(isBeforeCutoff ? 9.76 : 10.01);
      setVisitMissedRate(isBeforeCutoff ? 30.49 : 31.26);
    }
  }, [startDate, qubeFault, qubeToSupplierDate]);

  // Define fault subtypes for each service
  const faultSubtypes = {
    Broadband: [
      "Slow Speed",
      "No Connection",
      "No Sync",
      "Intermittent & Dropping",
    ],
    Landline: ["Noisy Line", "No Dial Tone", "Feature", "Other"],
  };

  // Clear date if checkboxes are cleared
  if (
    (!qubeFault && qubeAppointmentDate) ||
    (!qubeFault && qubeToSupplierDate)
  ) {
    // console.log(`Clear Qube Dates`);
    setQubeAppointmentDate("");
    setQubeToSupplierDate("");
  }

  if ((!visitMissed && visitReason) || (!visitMissed && visitDate)) {
    // console.log(`Clear Qube Dates`);
    setVisitReason("");
    setVisitDate("");
  }

  if ((!multiFault && startDateSecond) || (!multiFault && clearedDateSecond)) {
    // console.log(`Clear Multi Dates`);
    setStartDateSecond("");
    setClearedDateSecond("");
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    //console.log("Before Change", dailyRate);
    //console.log(startDate);

    if (!serviceType || !faultSubtype || !startDate || !clearedDate) {
      console.log(`NOD01`);
      setCalculationResult(
        `I can not work out compensation without all the required information.`
      );
      // console.log(`FAULT BREAKPOINT 1-1: missing data`);
      return;
    }

    if (qubeFault) {
      if (!qubeAppointmentDate || !qubeToSupplierDate) {
        console.log(`NOD02`);
        setCalculationResult(
          `I can not work out compensation without all the required information.`
        );
        // console.log(`FAULT BREAKPOINT 1-2: missing data`);
        return;
      }
    }

    if (ticketNumber != "") {
      setTicketNumberAvailable(true);
    } else {
      setTicketNumberAvailable(false);
    }
    //console.log(`${ticketNumber} - ${ticketNumberAvailable}`);

    if (qubeToSupplierDate) {
      faultStart = new Date(qubeToSupplierDate);
    } else {
      faultStart = new Date(startDate);
    }

    // Validate if fault start date is before fault cleared date
    if (faultCleared < faultStart) {
      console.log(`ERR01`);
      setCalculationResult(
        `Fault Cleared Date cannot be before Fault Start Date`
      );
      // console.log(`FAULT BREAKPOINT 2: cleared date before start date`);
      return;
    }

    if (secondFaultStart < initialFaultStart) {
      console.log(`ERR02`);
      setCalculationResult(`Please Check Fault Dates, Somthing is wrong`);
      // console.log(`FAULT BREAKPOINT 2: cleared date before start date`);
      return;
    }

    // Validate if fault cleared date is before fault closed date
    if (faultClosed < faultCleared) {
      console.log(`ERR03`);
      setCalculationResult(
        `Fault Closed Date cannot be before Fault Cleared Date`
      );
      // console.log(`FAULT BREAKPOINT 3: closed date before cleared date`);
      return;
    }

    if (qubeAppDate < initialFaultStart) {
      console.log(`ERR04`);
      setCalculationResult(
        `In-Home visit cannot be before the Fault Start Date`
      );
      // console.log(`FAULT BREAKPOINT 3: closed date before cleared date`);
      return;
    }

    if (qubeEscDate < initialFaultStart) {
      console.log(`ERR05`);
      setCalculationResult(
        `Date raised to supplier cannot be before the Fault Start Date`
      );
      // console.log(`FAULT BREAKPOINT 3: closed date before cleared date`);
      return;
    }

    if (secondFaultCleared < secondFaultStart) {
      console.log(`ERR06`);
      setCalculationResult(
        `The Second Fault cleared date cannot be before the Second Fault Start Date`
      );
      // console.log(`FAULT BREAKPOINT 3: closed date before cleared date`);
      return;
    }

    if (visitMissed) {
      if (visitReason === "OR Missed") {
        visitMissedValid = true;
      } else {
        visitMissedNotValid = true;
      }
    }

    const daysBetweenFaults = calculateDays(faultCleared, secondFaultStart);
    if (daysBetweenFaults <= 2) {
      adjustedClearedDate = new Date(secondFaultCleared);
      daysBetween = calculateDays(faultStart, secondFaultCleared);
      if (multiFault === true) {
        multiFaultValid = true;
      }
      //console.log(`${multiFault}`);
    } else {
      adjustedClearedDate = new Date(faultCleared);
      daysBetween = calculateDays(faultStart, faultCleared);
      if (multiFault === true) {
        multiFaultNotValid = true;
      }
      //console.log(`${multiFault}`);
    }

    // If fault type is not "No Connection"
    if (
      faultSubtype !== "No Connection" &&
      faultSubtype !== "No Sync" &&
      faultSubtype !== "No Dial Tone"
    ) {
      console.log(`RES01`);
      console.log(multiFaultValid);
      console.log(multiFaultNotValid);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `${
            multiFault
              ? `Initial Fault Raised: ${formatDate(initialFaultStart)}\n`
              : `Fault Raised: ${formatDate(initialFaultStart)}\n`
          }` +
          `${
            qubeFault
              ? `In-Home Appointment Date: ${formatDate(
                  qubeAppDate
                )}\nIn-Home Escalated to supplier: ${formatDate(qubeEscDate)}\n`
              : ""
          }` +
          `${
            visitMissed
              ? `Original Appointment Date: ${formatDate(
                  missedVistDate
                )}\nMissed Visit Reason: ${visitReason}\n`
              : ""
          }` +
          `${
            multiFault
              ? `Initial Fault Cleared: ${formatDate(faultCleared)}\n`
              : `Fault Cleared: ${formatDate(faultCleared)}\n`
          }` +
          `${
            multiFaultValid
              ? `Second Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(secondFaultCleared)}\n`
              : ""
          }` +
          `\nNo automatic compensation due for the selected fault subtype.\n` +
          `Automatic compensation is only applicable for faults with Total Loss of Service.` +
          `${
            visitMissedValid
              ? `\n\nCompensation due for missed visit: ${visitMissedRate}\n\n` +
                `Credit to be applied: ${visitMissedRate}`
              : ""
          }` +
          `${
            multiFaultNotValid
              ? `\n\nSecond Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(
                  secondFaultCleared
                )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
              : ""
          }` +
          `${
            visitMissedNotValid
              ? `\n\nNo Compensation due for missed visit: Reason - ${visitReason}\n`
              : ""
          }`
      );
      // console.log(`FAULT BREAKPOINT 4: not a total loss of service fault`);
      return;
    }

    // Adjust for the first 2 working days
    const compensationStartDate = calculateCompensationStartDate(faultStart);
    let compensationStartDateView = new Date(compensationStartDate);
    compensationStartDateView.setDate(compensationStartDateView.getDate() + 1);
    adjustedClearedDate.setDate(adjustedClearedDate.getDate() - 1);
    // console.log(`adjustedClearedDate correction = ${adjustedClearedDate}`);

    // Calculate compensable days
    const compensableDays = calculateDays(
      compensationStartDate,
      adjustedClearedDate
    );

    if (
      faultStart.getTime() === faultCleared.getTime() &&
      qubeFault &&
      compensableDays <= 2
    ) {
      console.log(`RES02`);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `Fault Raised: ${formatDate(initialFaultStart)}\n` +
          `Fault Cleared: ${formatDate(faultCleared)}\n\n` +
          `No automatic compensation due as the in-home visit was resolved the same day it was passed to the supplier.` +
          `${
            multiFaultNotValid
              ? `\n\nSecond Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(
                  secondFaultCleared
                )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
              : ""
          }`
      );
      // console.log(`FAULT BREAKPOINT 5: same day fault`);
      return;
    }

    if (
      faultStart.getTime() === faultCleared.getTime() &&
      !qubeFault &&
      !compensableDays <= 2
    ) {
      console.log(`RES03`);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `Fault Raised: ${formatDate(initialFaultStart)}\n` +
          `Fault Cleared: ${formatDate(faultCleared)}\n\n` +
          `No automatic compensation due as the fault was resolved on the same day it was raised.` +
          `${
            multiFaultNotValid
              ? `\n\nSecond Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(
                  secondFaultCleared
                )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
              : ""
          }`
      );
      // console.log(`FAULT BREAKPOINT 5: same day fault`);
      return;
    }

    let totalCompensation = compensableDays * dailyRate;

    // If the fault is not compensable
    if (compensableDays <= 0 || adjustedClearedDate < compensationStartDate) {
      console.log(`RES04`);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `${
            multiFault
              ? `Initial Fault Raised: ${formatDate(initialFaultStart)}\n`
              : `Fault Raised: ${formatDate(initialFaultStart)}\n`
          }` +
          `${
            qubeFault
              ? `In-Home Appointment Date: ${formatDate(
                  qubeAppDate
                )}\nIn-Home Escalated to supplier: ${formatDate(qubeEscDate)}\n`
              : ""
          }` +
          `${
            visitMissed
              ? `Original Appointment Date: ${formatDate(
                  missedVistDate
                )}\nMissed Visit Reason: ${visitReason}\n`
              : ""
          }` +
          `${
            multiFault
              ? `Initial Fault Cleared: ${formatDate(faultCleared)}\n`
              : `Fault Cleared: ${formatDate(faultCleared)}\n`
          }` +
          `${
            multiFaultValid
              ? `Second Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(secondFaultCleared)}\n`
              : ""
          }` +
          `\nNo automatic compensation due for fault after accounting for the first 2 working days.\n` +
          `The cleared date is not eligible for automatic compensation.\n\n` +
          `${
            visitMissedValid
              ? `Compensation due for missed visit: ${visitMissedRate}\n\n` +
                `Credit to be applied: ${visitMissedRate}`
              : ""
          }` +
          `${
            multiFaultNotValid
              ? `\n\nSecond Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(
                  secondFaultCleared
                )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
              : ""
          }` +
          `${
            visitMissedNotValid
              ? `\n\nNo Compensation due for missed visit: Reason - ${visitReason}\n`
              : ""
          }`
      );
      // console.log(multiFaultValid);
      // console.log(`FAULT BREAKPOINT 7: no compensable days after 2 working days`);
      return;
    }

    // If the fault is cleared in less than 3 days
    if (daysBetween <= 2) {
      console.log(`RES05`);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `Fault Raised: ${formatDate(initialFaultStart)}\n` +
          `Fault Cleared: ${formatDate(faultCleared)}\n\n` +
          `No automatic compensation due as resolved in first 2 working days.`
      );
      // console.log(`FAULT BREAKPOINT 6: resolved in first 2 working days`);
      return;
    }

    // If the fault is not cleared within 60 days, cap the compensation at 60 days
    if (compensableDays >= 60) {
      const compensableDaysCap = 60;
      console.log(`RES06`);
      setCalculationResult(
        `${
          ticketNumberAvailable
            ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
            : `Fault - ${faultSubtype}\n\n`
        }` +
          `${
            multiFault
              ? `Initial Fault Raised: ${formatDate(initialFaultStart)}\n`
              : `Fault Raised: ${formatDate(initialFaultStart)}\n`
          }` +
          `${
            qubeFault
              ? `In-Home Appointment Date: ${formatDate(
                  qubeAppDate
                )}\nIn-Home Escalated to supplier: ${formatDate(qubeEscDate)}\n`
              : ""
          }` +
          `${
            visitMissed
              ? `Original Appointment Date: ${formatDate(
                  missedVistDate
                )}\nMissed Visit Reason: ${visitReason}\n`
              : ""
          }` +
          `${
            multiFault
              ? `Initial Fault Cleared: ${formatDate(faultCleared)}\n`
              : `Fault Cleared: ${formatDate(faultCleared)}\n`
          }` +
          `${
            multiFaultValid
              ? `Second Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(secondFaultCleared)}\n`
              : ""
          }` +
          `Fault Ongoing for: ${daysBetween} days\n\n` +
          `Compensation Starts from ${formatDate(
            compensationStartDateView
          )}\n` +
          `The cleared date is not eligible for automatic compensation.\n\n` +
          `${
            visitMissedValid
              ? `Compensation due for missed visit: ${visitMissedRate}\n` +
                `Automatic Compensation for the fault is capped at 60 days, as a result:\n`
              : `Automatic Compensation is capped at 60 days, as a result:\n`
          }` +
          `${compensableDaysCap} days at ${dailyRate.toFixed(
            2
          )} per day equals ${(compensableDaysCap * dailyRate).toFixed(
            2
          )}.\n\n` +
          `${
            visitMissedValid
              ? `Credit to be applied: ${(
                  compensableDaysCap * dailyRate +
                  visitMissedRate
                ).toFixed(2)}`
              : `Credit to be applied: ${(
                  compensableDaysCap * dailyRate
                ).toFixed(2)}`
          }` +
          `${
            multiFaultNotValid
              ? `\n\nSecond Fault Raised: ${formatDate(
                  secondFaultStart
                )}\nSecond Fault Cleared: ${formatDate(
                  secondFaultCleared
                )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
              : ""
          }` +
          `${
            visitMissedNotValid
              ? `\n\nNo Compensation due for missed visit: Reason - ${visitReason}\n`
              : ""
          }`
      );

      // console.log(`FAULT BREAKPOINT 8: compensation capped at 60 days`);
      return;
    }
    // Set the compensation and calculation result
    console.log(`RES07`);
    setCalculationResult(
      `${
        ticketNumberAvailable
          ? `Fault - ${faultSubtype} - ${ticketNumber}\n\n`
          : `Fault - ${faultSubtype}\n\n`
      }` +
        `${
          multiFault
            ? `Initial Fault Raised: ${formatDate(initialFaultStart)}\n`
            : `Fault Raised: ${formatDate(initialFaultStart)}\n`
        }` +
        `${
          qubeFault
            ? `In-Home Appointment Date: ${formatDate(
                qubeAppDate
              )}\nIn-Home Escalated to supplier: ${formatDate(qubeEscDate)}\n`
            : ""
        }` +
        `${
          visitMissed
            ? `Original Appointment Date: ${formatDate(
                missedVistDate
              )}\nMissed Visit Reason: ${visitReason}\n`
            : ""
        }` +
        `${
          multiFault
            ? `Initial Fault Cleared: ${formatDate(faultCleared)}\n`
            : `Fault Cleared: ${formatDate(faultCleared)}\n`
        }` +
        `${
          multiFaultValid
            ? `Second Fault Raised: ${formatDate(
                secondFaultStart
              )}\nSecond Fault Cleared: ${formatDate(secondFaultCleared)}\n`
            : ""
        }` +
        `Fault Ongoing for: ${daysBetween} days\n\n` +
        `Compensation Starts from ${formatDate(compensationStartDateView)}\n` +
        `The cleared date is not eligible for automatic compensation.\n\n` +
        `${
          visitMissedValid
            ? `Compensation due for missed visit: ${visitMissedRate}\n` +
              `Compensation for the fault is calculated for ${compensableDays} days, excluding the first 2 working days of the fault.\n\n`
            : `Compensation is calculated for ${compensableDays} days, excluding the first 2 working days of the fault.\n\n`
        }` +
        `${compensableDays} days at ${dailyRate.toFixed(
          2
        )} per day equals ${totalCompensation.toFixed(2)}.\n\n` +
        `${
          visitMissedValid
            ? `Credit to be applied: ${(
                totalCompensation + visitMissedRate
              ).toFixed(2)}`
            : `Credit to be applied: ${totalCompensation.toFixed(2)}`
        }` +
        `${
          multiFaultNotValid
            ? `\n\nSecond Fault Raised: ${formatDate(
                secondFaultStart
              )}\nSecond Fault Cleared: ${formatDate(
                secondFaultCleared
              )}\n\nAs the second fault was not raised within 48 hours of the first fault, this is not taken into account for Automatic Compensation Calculations. This would be treated as a separate fault.`
            : ""
        }` +
        `${
          visitMissedNotValid
            ? `\n\nNo Compensation due for missed visit: Reason - ${visitReason}\n`
            : ""
        }`
    );
    // console.log(`FAULT BREAKPOINT 9: main calculation`);
  };

  // Helper function to calculate the start date after the first 2 working days
  const calculateCompensationStartDate = (startDate) => {
    let currentDate = new Date(startDate);
    let workingDays = 0;

    while (workingDays < 2) {
      currentDate.setDate(currentDate.getDate() + 1);
      if (isWorkingDay(currentDate)) {
        workingDays++;
      }
    }
    // Return the current date
    // console.log(`FAULT BREAKPOINT 10: ${currentDate}`);
    return currentDate;
  };

  // Helper function to determine if a date is a working day
  const isWorkingDay = (date) => {
    const day = date.getDay(); // 0 = Sunday, 6 = Saturday
    const formattedDate = date.toISOString().split("T")[0]; // Format date as 'YYYY-MM-DD'
    return day !== 0 && day !== 6 && !bankHolidays.includes(formattedDate); // Exclude weekends and bank holidays
  };

  // Helper function to calculate the difference in days between two dates
  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Helper function to format dates
  const formatDate = (date) => {
    return date.toLocaleDateString("en-GB", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Handle reset button
  const handleReset = () => {
    setServiceType("");
    setFaultSubtype("");
    setStartDate("");
    setClearedDate("");
    setStartDateSecond("");
    setClearedDateSecond("");
    setClosedDate("");
    setCalculationResult(null);
    setQubeFault("");
    setQubeAppointmentDate("");
    setQubeToSupplierDate("");
    setMultiFault("");
    setVisitMissed("");
    setVisitReason("");
    setVisitDate("");
    multiFaultNotValid = false;
    multiFaultValid = false;
    visitMissedNotValid = false;
    visitMissedValid = false;
  };

  // Handle copy button
  const handleCopy = () => {
    if (calculationResult) {
      navigator.clipboard.writeText(calculationResult);
    }
  };

  const handleReportIssue = () => {
    const subject = encodeURIComponent("AutoComp Fault Issue Report");

    // Collect relevant form data
    const details = `
  Issue Description:
  [Please describe the issue here...]
  --------------------------------
  Issue Reported from AutoComp Fault Calculator
  --------------------------------
  Fault Type: ${serviceType || "N/A"}
  Fault Subtype: ${faultSubtype || "N/A"}
  Fault Start Date: ${startDate || "N/A"}
  Fault Cleared Date: ${clearedDate || "N/A"}
  Fault Closed Date: ${closedDate || "N/A"}
  --------------------------------
  Compensation Calculator Results:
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

  // Return the JSX for the FaultCalculator component
  return (
    <div className="app-container">
      <MenuBar currentPage="fault" />

      <main className="content">
        <h1>Fault Compensation Calculator</h1>
        <h3>Calculate compensation for Broadband and Landline faults</h3>
        <div className="calculator-container" style={{ paddingTop: "20px" }}>
          <div className="form-group checkbox-group settings-group">
            <input
              type="checkbox"
              checked={qubeFault}
              onChange={() => setQubeFault(!qubeFault)} // Toggle faultReportedSameDay state
            />
            <label>
              Check box if fault was escalated to OR from a In-Home Visit.
            </label>
          </div>
          <div className="form-group checkbox-group settings-group">
            <input
              type="checkbox"
              checked={multiFault}
              onChange={() => setMultiFault(!multiFault)} // Toggle faultReportedSameDay state
            />
            <label>
              Check box if there was more than one fault opened for same reason.
            </label>
          </div>
          <div className="form-group checkbox-group settings-group">
            <input
              type="checkbox"
              checked={visitMissed}
              onChange={() => setVisitMissed(!visitMissed)} // Toggle missedVisit state
            />
            <label> Check box if there was a missed engineer visit.</label>
          </div>
        </div>
        <div className="calculator-container" style={{ paddingTop: "20px" }}>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Autocomp Values: </label>
                <label>{dailyRate} Fault Rate Per Day</label>
                <label>{visitMissedRate} Missed Appointment</label>
              </div>
            </div>
            <div className="form-group">
              <label>Fault Ticket Number / Reference:</label>
              <input
                type="text"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                placeholder="Enter ticket number / reference"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Fault Type:*</label>
                <select
                  value={serviceType}
                  onChange={(e) => {
                    setServiceType(e.target.value);
                    setFaultSubtype(""); // Reset fault subtype when service type changes
                  }}
                >
                  <option value="">-- Select Service --</option>
                  <option value="Broadband">Broadband</option>
                  <option value="Landline">Landline</option>
                </select>
              </div>

              {serviceType && (
                <div className="form-group">
                  <label>Fault Subtype:*</label>
                  <select
                    value={faultSubtype}
                    onChange={(e) => setFaultSubtype(e.target.value)} // Set the fault subtype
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
            </div>
            <div className="form-group">
              <label>
                {multiFault
                  ? "Initial Fault Start Date:*"
                  : "Fault Start Date:*"}
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)} // Set the start date
              />
            </div>
            {qubeFault && (
              <div className="form-row">
                <div className="form-group">
                  <label>In-Home Appointment Date:*</label>
                  <input
                    type="date"
                    value={qubeAppointmentDate}
                    onChange={(e) => setQubeAppointmentDate(e.target.value)} // Call setQubeAppointmentDate function
                  />
                </div>
                <div className="form-group">
                  <label>Date raised to supplier:*</label>
                  <input
                    type="date"
                    value={qubeToSupplierDate}
                    onChange={(e) => setQubeToSupplierDate(e.target.value)} // Call setQubeToSupplierDate function
                  />
                </div>
              </div>
            )}
            <div className="form-group">
              <label>
                {multiFault
                  ? "Initial Fault Cleared Date:*"
                  : "Fault Cleared Date:*"}
              </label>
              <input
                type="date"
                value={clearedDate}
                onChange={(e) => setClearedDate(e.target.value)} // Set the cleared date
              />
            </div>
            {multiFault && (
              <div className="form-row">
                <div className="form-group">
                  <label>Second Fault Start Date:*</label>
                  <input
                    type="date"
                    value={startDateSecond}
                    onChange={(e) => setStartDateSecond(e.target.value)} // Set the start date
                  />
                </div>
                <div className="form-group">
                  <label>Second Fault Cleared Date:*</label>
                  <input
                    type="date"
                    value={clearedDateSecond}
                    onChange={(e) => setClearedDateSecond(e.target.value)} // Set the cleared date
                  />
                </div>
              </div>
            )}
            {visitMissed && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>Original Date:</label>
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)} // Update oldVisitDate state
                    />
                  </div>
                  <div className="form-group">
                    <label>Reason for Missed Visit:</label>
                    <select
                      value={visitReason}
                      onChange={(e) => setVisitReason(e.target.value)} // Update visitReason state
                    >
                      <option value="">-- Select Reason --</option>
                      <option value="No Appointment Booked">
                        No Appointment Booked
                      </option>
                      <option value="Appointment was not Missed">
                        Appointment was not Missed
                      </option>
                      <option value="Appointment not confirmed">
                        Appointment not confirmed
                      </option>
                      <option value="Appointment timed-out">
                        Appointment timed-out
                      </option>
                      <option value="OR Missed">OR Missed</option>
                      <option value="Customer Unavailable">
                        Customer Unavailable
                      </option>
                      <option value="Customer Changed Date">
                        Customer Changed Date
                      </option>
                    </select>
                  </div>
                </div>
              </>
            )}
            <div className="form-group">
              <label>Fault Closed Date: (Optional)</label>
              <input
                type="date"
                value={closedDate}
                onChange={(e) => setClosedDate(e.target.value)} // Set the closed date
              />
            </div>

            <div
              className="button-group"
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <button type="submit" className="submit-button">
                Calculate Compensation
              </button>
              {calculationResult !== null && (
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopy} // Call handleCopy function
                >
                  Copy
                </button>
              )}
              {calculationResult !== null && (
                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset} // Call handleReset function
                >
                  Reset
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

          {calculationResult !== null && (
            <div className="result" style={{ textAlign: "left" }}>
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
              <p>The Fault Compensation Calculator follows these rules:</p>
              <p>
                Compensation is provided for total loss of service faults only
                at 9.76 per day.
              </p>
              <p>
                The first 48 working hours after the fault is raised are not
                counted.
              </p>
              <p>
                If a fault is escalated from a In-Home Visit to OR then then
                automatic compensation starts from xxx Date
              </p>
              <p>
                Compensation is calculated from the end of the 48-hour exclusion
                period until the day before the fault is cleared.
              </p>
              <p>
                If Multiple faults are opened for the same reason, and the time
                between the last fault being cleared and the next fault being
                opened is less than 48 hours then this is treated as a
                continuation of the original fault.
              </p>
              <p>
                If the fault was not cleared within 60 days, compensation is
                capped at 60 days.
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
              <p>
                If the reported fault subtype is not a "Total loss of Service"
                fault then no automatic compensation is due.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FaultCalculator;
