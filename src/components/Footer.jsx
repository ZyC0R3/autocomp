import React, { useEffect, useState } from 'react'

// Define the Footer component
const Footer = () => {
  const [showFooter, setShowFooter] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFooter(false)
    }, 12000) // Hide the footer after 15 seconds

    return () => clearTimeout(timer) // Cleanup the timer on component unmount
  }, [])

  // Return the JSX for the Footer component
  return (
    showFooter && (
      <footer className="app-footer fixed-footer">
        <div className="footer-bubble">
          <button
            onClick={() => setShowFooter(false)}
            style={{
              float: 'right',
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
          Disclaimer: This tool has not been endorsed, authorized, or produced
          by any entity or company. <br />
          It is solely my personal creation, intended to assist with
          calculations. <br />
          It should not be considered definitive, final, or legally binding.{' '}
          <br />
          Users are encouraged to verify the accuracy of calculations and report
          any issues or discrepancies.
          <br />
        </div>
      </footer>
    )
  )
}

export default Footer
