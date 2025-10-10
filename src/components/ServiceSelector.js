import React from 'react';

const ServiceSelector = ({ currentService, setCurrentService, loading }) => {
  return (
    <div className="service-selector glass neon-border">
      <h2 className="search-title neon-glow">🎯 SELECCIONAR SERVICIO</h2>
      <div className="service-buttons">
        <button 
          className={`service-button ${currentService === 'users' ? 'active' : ''}`}
          onClick={() => setCurrentService('users')}
          disabled={loading}
        >
          👥 USERS SERVICE
        </button>
        <button 
          className={`service-button ${currentService === 'commerce' ? 'active' : ''}`}
          onClick={() => setCurrentService('commerce')}
          disabled={loading}
        >
          🛒 COMMERCE CONFIG
        </button>
        <button 
          className={`service-button ${currentService === 'bankAccounts' ? 'active' : ''}`}
          onClick={() => setCurrentService('bankAccounts')}
          disabled={loading}
        >
          🏦 BANK ACCOUNTS
        </button>
      </div>
    </div>
  );
};

export default ServiceSelector;
