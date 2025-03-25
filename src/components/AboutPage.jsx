import React, { useState } from "react";
import "../styles/styles.css";
import MenuBar from "./MenuBar";
import Footer from "./Footer";

const AboutPage = () => {
  const [expandedVersion, setExpandedVersion] = useState(null);

  const toggleVersion = (version) => {
    setExpandedVersion(expandedVersion === version ? null : version);
  };

  const versionHistory = [
    {
      version: "0.1.0",
      changes: ["Initial release with fault compensation calculation."],
    },
    {
      version: "0.1.1",
      changes: [
        "Added dynamic handling for UK bank holidays.",
        "Improved error handling for API failures.",
      ],
    },
    {
      version: "0.1.2",
      changes: [
        "Enhanced UI/UX for all tools.",
        "Added an About page to explain the tool's purpose.",
      ],
    },
    {
      version: "0.1.3",
      changes: [
        "Introduced dismissible footer notifications.",
        "Fixed various UI alignment issues.",
      ],
    },
    {
      version: "0.1.4",
      changes: [
        "Improved calculation steps and error handling.",
        "Implemented 60-day cap restriction response.",
        "Corrected for bank holidays during calculations.",
        "Added exceptions for faults closed in the first 3 days.",
      ],
    },
    {
      version: "0.1.5",
      changes: ["Added DarkMode / LightMode Toggle"],
    },
    {
      version: "0.1.6",
      changes: ["Bug Fixes"],
    },
    {
      version: "0.1.7",
      changes: ["Added initial MSO and Order Calculator"],
    },
    {
      version: "0.1.8",
      changes: [
        "Added report issue function to calculators.",
        "Added calculation rules to each calculator.",
        "Fixed bugs and calculations steps.",
        "Fixed various UI alignment issues.",
        "Enhanced UI/UX for all tools.",
      ],
    },
    {
      version: "0.1.9",
      changes: [
        "Bug fix to Fault Calculator UI/US",
        "Initial support for Multi Faults",
        "Initial support for In Home Visit Faults",
      ],
    },
    {
      version: "0.2.0",
      changes: [
        "Calculator now used the pre and post CPI increase rate 2.5%, depending on when the fault was raised",
        "-If fault is raised Prior to April 1st 2025 then Daily rate is £9.76 and missed engineer rate is £30.49",
        "-If fault is raised On or After to April 1st 2025 then Daily rate is £10.01 and missed engineer rate is £31.26",
        "-These are estimate rates and may change.",
      ],
    },
    {
      version: "0.2.1",
      changes: ["Missed Vist Compensation is now applied on fault calculator"],
    },
    {
      version: "0.2.2",
      changes: [
        "Calculator now used the pre and post CPI increase rate 2.5%, depending on when the fault was raised",
        "-If fault is raised Prior to April 1st 2025 then Daily rate is £6.10 and missed engineer rate is £6.25",
        "-If fault is raised On or After to April 1st 2025 then Daily rate is £10.01 and missed engineer rate is £31.26",
        "-These are estimate rates and may change.",
        "Missed Vist Compensation is now applied on fault calculator for invlaid fault types",
        "Second fault details, if selected, are shown for invalid fault types",
      ],
    },
    {
      version: "0.2.3",
      changes: [
        "Fixed bugs and calculations steps.",
        "Fixed various UI alignment issues.",
      ],
    },
    {
      version: "0.2.4",
      changes: [
        "Corrected new rates for 2025",
      ],
    },
  ];

  return (
    <div className="app-container">
      <MenuBar currentPage="info" />

      <main className="about-main">
        <h1>About AutoComp Tools</h1>
        <div className="about-container">
          <h2>What is AutoComp Tools?</h2>
          <p>
            AutoComp Tools is a personal creation designed to simplify
            calculations for various use cases, including fault compensation,
            order Delays and MSO's. It is not affiliated with or endorsed by any
            entity or company.
          </p>

          <h2>How Does It Work?</h2>
          <p>
            The tools use user-provided input to calculate compensation or
            provide insights. It factors in specific business rules, such as
            working days, bank holidays, and service types, to ensure accurate
            outputs.
          </p>

          <h2>Disclaimer</h2>
          <p>
            This tool has not been endorsed, authorized, or produced by any
            entity or company. It is solely my personal creation, intended to
            assist with calculations. It should not be considered definitive,
            final, or legally binding. Users are encouraged to verify the
            accuracy of calculations and report any issues or discrepancies.
          </p>

          <h2>Change Log</h2>
          <div className="version-history">
            {versionHistory.map(({ version, changes }) => (
              <div key={version} className="version-section">
                <h3
                  className="collapsible-header"
                  onClick={() => toggleVersion(version)}
                >
                  {version} {expandedVersion === version ? "▲" : "▼"}
                </h3>
                {expandedVersion === version && (
                  <ul className="collapsible-content">
                    {changes.map((change, index) => (
                      <li key={index}>{change}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
