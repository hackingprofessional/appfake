import React from 'react';

const UsersService = ({ 
  loading, 
  documentNumber, 
  setDocumentNumber, 
  selectedTenant, 
  setSelectedTenant, 
  tenants, 
  handleUsersSearch,
  userUid,
  setUserUid,
  firstName,
  setFirstName,
  handleUpdateUserName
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
      
      {/* User Name Update Section */}
      <div className="update-section">
        <h3 className="update-title neon-glow">✏️ ACTUALIZAR NOMBRE DE USUARIO</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">🆔 USER UID:</label>
            <input
              type="text"
              value={userUid}
              onChange={(e) => setUserUid(e.target.value)}
              placeholder="ID del usuario a modificar"
              className="form-input"
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">👤 NUEVO NOMBRE:</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !loading && firstName.trim() && userUid.trim()) {
                  handleUpdateUserName();
                }
              }}
              placeholder="Nuevo nombre del usuario"
              className="form-input"
              disabled={loading}
            />
          </div>
        </div>
        
        <div className="tenant-info">
          <small className="tenant-id">
            🆔 USER UID: <code>{userUid}</code>
          </small>
        </div>
        
        <div className="button-container">
          <button 
            onClick={handleUpdateUserName}
            disabled={loading || !firstName.trim() || !userUid.trim()}
            className="update-button"
          >
            {loading ? (
              <>
                <span className="loading"></span>
                ACTUALIZANDO NOMBRE...
              </>
            ) : (
              '✏️ ACTUALIZAR NOMBRE'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersService;
