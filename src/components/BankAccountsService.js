import React from 'react';

const BankAccountsService = ({ 
  loading, 
  userUid, 
  setUserUid, 
  selectedTenant, 
  setSelectedTenant, 
  tenants, 
  handleBankAccountsSearch 
}) => {
  return (
    <div className="search-panel glass neon-border">
      <h2 className="search-title neon-glow">🏦 BANK ACCOUNTS - USER ACCOUNTS</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">🏢 TARGET TENANT:</label>
          <select
            value={selectedTenant}
            onChange={(e) => setSelectedTenant(e.target.value)}
            className="select-input"
            disabled={loading}
          >
            {tenants.map((tenant) => (
              <option key={tenant.value} value={tenant.value}>
                {tenant.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label className="form-label">🆔 USER UID:</label>
          <input
            type="text"
            value={userUid}
            onChange={(e) => setUserUid(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !loading && userUid.trim()) {
                handleBankAccountsSearch();
              }
            }}
            placeholder="ej: 6f81b550-bc93-11ee-8ce5-1d47617044ff"
            className="form-input"
            disabled={loading}
          />
        </div>
      </div>
      
      <div className="tenant-info">
        <small className="tenant-id">
          🆔 TENANT ID: <code>{selectedTenant}</code>
        </small>
        <div className="api-info">
          <p>📡 <strong>Host:</strong> www.falabella.services</p>
          <p>🔗 <strong>Endpoint:</strong> /user/v1/users/[uid]/bank-accounts</p>
          <p>🏦 <strong>Método:</strong> GET</p>
        </div>
      </div>
      
      <div className="button-container">
        <button 
          onClick={handleBankAccountsSearch}
          disabled={loading || !userUid.trim()}
          className="search-button"
        >
          {loading ? (
            <>
              <span className="loading"></span>
              CONSULTANDO CUENTAS...
            </>
          ) : (
            '🏦 OBTENER CUENTAS BANCARIAS'
          )}
        </button>
      </div>
    </div>
  );
};

export default BankAccountsService;
