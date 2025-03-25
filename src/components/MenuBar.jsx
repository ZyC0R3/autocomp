import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styles.css";
import { FaSun, FaMoon } from "react-icons/fa";

// Define the MenuBar component
const MenuBar = ({ currentPage }) => {
  const navigate = useNavigate();
  const [version, setVersion] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  let versionLive = `0.2.4`;

  // Fetch the version from the package.json file
  useEffect(() => {
    const fetchVersion = async () => {
      try {
        const response = await fetch("/package.json");
        const data = await response.json();
        setVersion(data.version);
      } catch (error) {
        console.error("Error fetching version:", error);
      }
    };

    fetchVersion();

    // Load dark mode preference from localStorage
    const storedDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(storedDarkMode);

    // Apply the dark mode class to the body
    document.body.classList.toggle("dark-mode", storedDarkMode);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);

    // Toggle the dark mode class on the body
    document.body.classList.toggle("dark-mode", newMode);
  };

  // Define the pages and their labels
  const pages = [
    { name: "home", label: "Home" },
    { name: "fault", label: "Fault Calc" },
    { name: "order", label: "Order Calc" },
    { name: "mso", label: "MSO Calc" },
    { name: "info", label: "About" },
  ];

  // Return the JSX for the MenuBar component
  return (
    <nav
      className="menu-bar"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ color: "white", fontWeight: "bold", marginLeft: "20px" }}>
        Version {versionLive}
      </div>
      <div
        className="menu-buttons"
        style={{ display: "flex", justifyContent: "center", flex: 1 }}
      >
        {pages.map(
          (page) =>
            page.name !== currentPage && (
              <button
                key={page.name}
                onClick={() =>
                  navigate(`/${page.name === "home" ? "" : page.name}`)
                }
                style={{ margin: "0 10px" }}
              >
                {page.label}
              </button>
            )
        )}
      </div>
      <div
        style={{
          marginRight: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          onClick={toggleDarkMode}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "white",
            fontSize: "1.5rem",
          }}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
};

export default MenuBar;
