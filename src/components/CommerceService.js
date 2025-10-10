import React from 'react';

const CommerceService = ({ 
  loading, 
  commerceTenant, 
  setCommerceTenant, 
  tenants, 
  handleCommerceSearch 
}) => {
  return (
    <div className="search-panel glass neon-border">
      <h2 className="search-title neon-glow">🛒 COMMERCE CONFIG - EVENT CONFIGURATIONS</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">🏢 COMMERCE TENANT:</label>
          <select
            value={commerceTenant}
            onChange={(e) => setCommerceTenant(e.target.value)}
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
      </div>
      
      <div className="tenant-info">
        <small className="tenant-id">
          🆔 TENANT ID: <code>{commerceTenant}</code>
        </small>
        <div className="api-info">
          <p>📡 <strong>Host:</strong> commerce-production.falabella.com</p>
          <p>🔗 <strong>Endpoint:</strong> /s/commerce-config/v1/[tenant]/event-configurations</p>
          <p>⏰ <strong>Timestamp:</strong> Auto-generado</p>
        </div>
      </div>
      
      <div className="button-container">
        <button 
          onClick={handleCommerceSearch}
          disabled={loading}
          className="search-button"
        >
          {loading ? (
            <>
              <span className="loading"></span>
              INFILTRANDO COMMERCE API...
            </>
          ) : (
            '🔍 OBTENER CONFIGURACIONES'
          )}
        </button>
      </div>
    </div>
  );
};

export default CommerceService;
