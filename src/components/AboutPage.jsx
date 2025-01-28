import React from 'react';
import '../styles/styles.css';
import MenuBar from './MenuBar';
import Footer from './Footer';

const AboutPage = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh', position: 'relative', paddingBottom: '60px' }}>
      <MenuBar currentPage="info" />

      <header style={{ textAlign: 'center'}}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#0056d6' }}>About AutoComp Tools</h1>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>Learn more about this tool</p>
      </header>

      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '30px',
          padding: '20px',
        }}
      >
        <div
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            textAlign: 'left',
            width: '80%',
            maxWidth: '800px',
          }}
        >
          <h2 style={{ color: '#0056d6', marginBottom: '15px' }}>What is AutoComp Tools?</h2>
          <p>
            AutoComp Tools is a personal creation designed to simplify calculations for various use cases, including fault compensation and service orders. It is not affiliated with or endorsed by any entity or company.
          </p>

          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>How Does It Work?</h2>
          <p>
            The tools use user-provided input to calculate compensation or provide insights. It factors in specific business rules, such as working days, bank holidays, and service types, to ensure accurate outputs.
          </p>

          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>Disclaimer</h2>
          <p>
            This tool has not been endorsed, authorized, or produced by any entity or company. It is solely my personal creation, intended to assist with calculations. It should not be considered definitive, final, or legally binding. Users are encouraged to verify the accuracy of calculations and report any issues or discrepancies.
          </p>

          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>Change Log</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', lineHeight: '1.6' }}>
            <tbody>
              <tr>
                <td style={{ padding: '10px 0', verticalAlign: 'top', fontWeight: 'bold', color: '#0056d6' }}>Version 0.1.0</td>
                <td style={{ padding: '10px 0' }}>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Initial release with fault compensation calculation.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px 0', verticalAlign: 'top', fontWeight: 'bold', color: '#0056d6' }}>Version 0.1.1</td>
                <td style={{ padding: '10px 0' }}>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Added dynamic handling for UK bank holidays.</li>
                    <li>Improved error handling for API failures.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px 0', verticalAlign: 'top', fontWeight: 'bold', color: '#0056d6' }}>Version 0.1.2</td>
                <td style={{ padding: '10px 0' }}>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Enhanced UI/UX for all tools.</li>
                    <li>Added an About page to explain the tool's purpose.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px 0', verticalAlign: 'top', fontWeight: 'bold', color: '#0056d6' }}>Version 0.1.3</td>
                <td style={{ padding: '10px 0' }}>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Introduced dismissible footer notifications.</li>
                    <li>Fixed various UI alignment issues.</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px 0', verticalAlign: 'top', fontWeight: 'bold', color: '#0056d6' }}>Version 0.1.4</td>
                <td style={{ padding: '10px 0' }}>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    <li>Improved calculationsteps and error handling.</li>
                    <li>Implimented 60 day cap restriction responce.</li>
                    <li>Corrected for bank holidays during calculations.</li>
                    <li>Added exceptions for faults closed in first 3 days.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <h2 style={{ color: '#0056d6', marginBottom: '15px', marginTop: '20px' }}>Coming Soon</h2>
          <p>
          Implementation of Delayed order calculations.<br />
          Check Fault escalation from In Home to Suplier fault.<br />
          MSO impact compensation calculation.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;