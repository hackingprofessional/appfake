import React from 'react';

const UsersService = ({ 
  loading, 
  documentNumber, 
  setDocumentNumber, 
  selectedTenant, 
  setSelectedTenant, 
  tenants, 
  handleUsersSearch 
}) => {
  return (
    <div className="search-panel glass neon-border">
      <h2 className="search-title neon-glow">👥 USERS - FALABELLA SERVICES</h2>
      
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
          <label className="form-label">📄 DOCUMENTO OBJETIVO:</label>
          <input
            type="text"
            value={documentNumber}
            onChange={(e) => setDocumentNumber(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !loading && documentNumber.trim()) {
                handleUsersSearch();
              }
            }}
            placeholder="Número de documento a infiltrar"
            className="form-input"
            disabled={loading}
          />
        </div>
      </div>
      
      <div className="tenant-info">
        <small className="tenant-id">
          🆔 TENANT ID: <code>{selectedTenant}</code>
        </small>
      </div>
      
      <div className="button-container">
        <button 
          onClick={handleUsersSearch}
          disabled={loading || !documentNumber.trim()}
          className="search-button"
        >
          {loading ? (
            <>
              <span className="loading"></span>
              INFILTRANDO USERS API...
            </>
          ) : (
            '🔍 BUSCAR USUARIOS'
          )}
        </button>
      </div>
    </div>
  );
};

export default UsersService;
