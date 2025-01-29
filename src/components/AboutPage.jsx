import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const AboutPage = () => {
  return (
    <div className="app-container">
      <MenuBar currentPage="info" />

      <main className="about-main">
      <h1>About AutoComp Tools</h1>
        <div className="about-container">
          <h2>What is AutoComp Tools?</h2>
          <p>
            AutoComp Tools is a personal creation designed to simplify calculations for various use cases, including fault compensation and service orders. It is not affiliated with or endorsed by any entity or company.
          </p>

          <h2>How Does It Work?</h2>
          <p>
            The tools use user-provided input to calculate compensation or provide insights. It factors in specific business rules, such as working days, bank holidays, and service types, to ensure accurate outputs.
          </p>

          <h2>Disclaimer</h2>
          <p>
            This tool has not been endorsed, authorized, or produced by any entity or company. It is solely my personal creation, intended to assist with calculations. It should not be considered definitive, final, or legally binding. Users are encouraged to verify the accuracy of calculations and report any issues or discrepancies.
          </p>

          <h2>Change Log</h2>
          <table>
            <tbody>
              <tr>
                <td>Version 0.1.0</td>
                <td>
                  <ul>
                    <li>Initial release with fault compensation calculation.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.1</td>
                <td>
                  <ul>
                    <li>Added dynamic handling for UK bank holidays.</li>
                    <li>Improved error handling for API failures.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.2</td>
                <td>
                  <ul>
                    <li>Enhanced UI/UX for all tools.</li>
                    <li>Added an About page to explain the tool's purpose.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.3</td>
                <td>
                  <ul>
                    <li>Introduced dismissible footer notifications.</li>
                    <li>Fixed various UI alignment issues.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.4</td>
                <td>
                  <ul>
                    <li>Improved calculation steps and error handling.</li>
                    <li>Implemented 60-day cap restriction response.</li>
                    <li>Corrected for bank holidays during calculations.</li>
                    <li>Added exceptions for faults closed in the first 3 days.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.5</td>
                <td>
                  <ul>
                    <li>Added DarkMode / LightMode Toggle</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.6</td>
                <td>
                  <ul>
                    <li>Bug Fixes</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td>Version 0.1.7</td>
                <td>
                  <ul>
                    <li>Added inital MSO and Order Calculator</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>

          <h2>Coming Soon</h2>
          <p>
            Implementation of delayed order calculations.<br />
            Check fault escalation from in-home to supplier fault.<br />
            MSO impact compensation calculation.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
