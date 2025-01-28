import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/styles.css';

const MenuBar = ({ currentPage }) => {
  const navigate = useNavigate();
  const [version, setVersion] = useState('');

  useEffect(() => {
    const fetchVersion = async () => {
      try {
        const response = await fetch('/package.json');
        const data = await response.json();
        setVersion(data.version);
      } catch (error) {
        console.error('Error fetching version:', error);
      }
    };

    fetchVersion();
  }, []);

  const pages = [
    { name: 'home', label: 'Home' },
    { name: 'fault', label: 'Fault Calc' },
    { name: 'order', label: 'Order Calc' },
    { name: 'mso', label: 'MSO Calc' },
    { name: 'info', label: 'About' },
  ];

  return (
    <nav className="menu-bar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ color: 'white', fontWeight: 'bold'}}>
        Version {version}
      </div>
      <div className="menu-buttons" style={{ display: 'flex', justifyContent: 'center', flex: 1, paddingRight: '97px' }}>
        {pages.map((page) => (
          page.name !== currentPage && (
            <button
              key={page.name}
              onClick={() => navigate(`/${page.name === 'home' ? '' : page.name}`)}
              style={{ margin: '0 10px' }}
            >
              {page.label}
            </button>
          )
        ))}
      </div>
    </nav>
  );
};

export default MenuBar;
