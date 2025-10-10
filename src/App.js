import React, { useState } from 'react';
import './cyberpunk.css';

function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  
  // Application state
  const [currentService, setCurrentService] = useState('users'); // 'users', 'audit', or 'commerce'
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Users service state
  const [documentNumber, setDocumentNumber] = useState('1234888490');
  const [selectedTenant, setSelectedTenant] = useState('b0ea9675-3486-4b11-868e-0d383856ed3f');
  
  // Audit service state
  const [auditTenant, setAuditTenant] = useState('f6adf6a4-7d13-4485-87dd-f78d5997543c');
  
  // Commerce Config service state
  const [commerceTenant, setCommerceTenant] = useState('f6adf6a4-7d13-4485-87dd-f78d5997543c');

  // Configuración de tenants extraída de REACT_APP_TENANTS
  const tenants = [
    { "label": "Falabella Chile", "value": "f6adf6a4-7d13-4485-87dd-f78d5997543c" },
    { "label": "Falabella Colombia", "value": "b0ea9675-3486-4b11-868e-0d383856ed3f" }
  ];

  // Authentication functions
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    
    // Credenciales válidas
    const validCredentials = {
      username: 'gerardo',
      password: 'redteamftc'
    };
    
    // Simulate authentication
    setTimeout(() => {
      if (loginData.username === validCredentials.username && 
          loginData.password === validCredentials.password) {
        setIsAuthenticated(true);
        alert(`🔓 Acceso Concedido\n\n👤 Usuario: ${loginData.username}\n🛡️ Sistema de Seguridad: ACTIVADO\n🔐 Nivel de Acceso: ADMINISTRADOR\n\n[SISTEMA FALABELLA - MODO HACKER ACTIVADO]`);
      } else {
        alert('❌ ACCESO DENEGADO\n\nCredenciales inválidas. Intenta nuevamente.\n\n💡 Pista: Contacta al desarrollador para obtener acceso.');
      }
      setLoginLoading(false);
    }, 1500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginData({ username: '', password: '' });
    alert('🔒 Sesión Terminada\n\nHasta la vista, hacker.');
  };

  const handleLoginInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };
  // Users Search Function
  const handleUsersSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`https://www.falabella.services/user/v1/users?limit=10&page=1&documentNumber=${documentNumber}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant,
          'Accept': '*/*',
          'Accept-Language': 'es-ES,es;q=0.9'
        },
        credentials: 'include',
        mode: 'cors'
      });

      const apiResponseData = await response.json();
      
      // Set data for display
      setApiData({
        service: 'users',
        response: apiResponseData,
        status: response.status,
        statusText: response.statusText,
        tenant: tenants.find(t => t.value === selectedTenant)?.label || 'Desconocido',
        documentNumber
      });

      console.log('=== USERS API RESPONSE ===', apiResponseData);

    } catch (error) {
      console.error('Error en Users API:', error);
      setError(`Error al conectar con Users API: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Audit Search Function
  const handleAuditSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`https://seller-settlements.falabella.services/audit/v2/audit/traces/search?tenantId=${auditTenant}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': '*/*',
          'Accept-Language': 'es-ES,es;q=0.9',
          'Origin': 'https://falabellaapp.netlify.app/'
        },
        credentials: 'include',
        mode: 'cors',
        body: JSON.stringify({})
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch {
        responseData = await response.text();
      }

      setApiData({
        service: 'audit',
        response: responseData,
        status: response.status,
        statusText: response.statusText,
        tenant: auditTenant,
        endpoint: 'audit/traces/search'
      });

      console.log('=== AUDIT API RESPONSE ===', responseData);

    } catch (error) {
      console.error('Error en Audit API:', error);
      setError(`Error al conectar con Audit API: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Commerce Config Search Function
  const handleCommerceSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const timestamp = Date.now();
      const response = await fetch(`https://commerce-production.falabella.com/s/commerce-config/v1/${commerceTenant}/event-configurations?timestamp=${timestamp}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json, text/plain, */*',
          'Accept-Language': 'es-ES,es;q=0.9',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
          'Sec-Ch-Ua': '"Chromium";v="142", "Google Chrome";v="142", "Not_A Brand";v="99"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"Windows"',
          'Sec-Fetch-Site': 'cross-site',
          'Sec-Fetch-Mode': 'cors',
          'Sec-Fetch-Dest': 'empty',
          'Priority': 'u=1, i'
        },
        credentials: 'include',
        mode: 'cors'
      });

      const responseData = await response.json();
      
      setApiData({
        service: 'commerce',
        response: responseData,
        status: response.status,
        statusText: response.statusText,
        tenant: tenants.find(t => t.value === commerceTenant)?.label || 'Desconocido',
        endpoint: 'commerce-config/event-configurations',
        timestamp
      });

      console.log('=== COMMERCE CONFIG API RESPONSE ===', responseData);

    } catch (error) {
      console.error('Error en Commerce Config API:', error);
      setError(`Error al conectar con Commerce Config API: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Render login form if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="cyberpunk-container">
        <header className="cyberpunk-header">
          <h1 className="cyberpunk-title neon-glow">FALABELLA HACKER SYSTEM</h1>
          <p className="cyberpunk-subtitle">Sistema de Infiltración de Datos - Acceso Restringido</p>
        </header>
        
        <div className="login-container">
          <form className="login-form" onSubmit={handleLogin}>
            <h2 className="login-title neon-glow">ACCESO AUTORIZADO</h2>
            
            <div className="form-group">
              <label className="form-label">👤 USUARIO:</label>
              <input
                type="text"
                name="username"
                value={loginData.username}
                onChange={handleLoginInputChange}
                placeholder="Nombre de usuario"
                className="form-input"
                disabled={loginLoading}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">🔐 CONTRASEÑA:</label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginInputChange}
                placeholder="Contraseña de acceso"
                className="form-input"
                disabled={loginLoading}
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="cyberpunk-button"
              disabled={loginLoading || !loginData.username || !loginData.password}
            >
              {loginLoading ? (
                <>
                  <span className="loading"></span>
                  VERIFICANDO ACCESO...
                </>
              ) : (
                '🚀 INICIAR SESIÓN'
              )}
            </button>
          </form>
        </div>
        
        <footer className="cyberpunk-footer">
          <p className="footer-text">Desarrollado por Gerardo Eliasib - RedTeamFTC</p>
        </footer>
      </div>
    );
  }

  // Main application interface (after login)
  return (
    <div className="cyberpunk-container">
      <header className="cyberpunk-header">
        <button className="logout-button" onClick={handleLogout}>
          🔒 LOGOUT
        </button>
        <h1 className="cyberpunk-title neon-glow">FALABELLA DATA HUNTER</h1>
        <p className="cyberpunk-subtitle">Sistema de Búsqueda Avanzada - Modo Hacker Activado</p>
      </header>
      
      <main className="cyberpunk-main">
        {/* Service Selection */}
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
              className={`service-button ${currentService === 'audit' ? 'active' : ''}`}
              onClick={() => setCurrentService('audit')}
              disabled={loading}
            >
              📋 AUDIT SERVICE
            </button>
            <button 
              className={`service-button ${currentService === 'commerce' ? 'active' : ''}`}
              onClick={() => setCurrentService('commerce')}
              disabled={loading}
            >
              🛒 COMMERCE CONFIG
            </button>
          </div>
        </div>

        {/* Users Service Panel */}
        {currentService === 'users' && (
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
        )}

        {/* Audit Service Panel */}
        {currentService === 'audit' && (
          <div className="search-panel glass neon-border">
            <h2 className="search-title neon-glow">📋 AUDIT - SELLER SETTLEMENTS</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">🏢 AUDIT TENANT:</label>
                <select
                  value={auditTenant}
                  onChange={(e) => setAuditTenant(e.target.value)}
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
                🆔 TENANT ID: <code>{auditTenant}</code>
              </small>
            </div>
            
            <div className="button-container">
              <button 
                onClick={handleAuditSearch}
                disabled={loading}
                className="search-button"
              >
                {loading ? (
                  <>
                    <span className="loading"></span>
                    INFILTRANDO AUDIT API...
                  </>
                ) : (
                  '🔍 BUSCAR AUDIT TRACES'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Commerce Config Service Panel */}
        {currentService === 'commerce' && (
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
                <p>🔗 <strong>Endpoint:</strong> /s/commerce-config/v1/{tenant}/event-configurations</p>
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
        )}

        {/* Error Display */}
        {error && (
          <div className="error-panel glass">
            <h3 className="error-title">❌ ERROR DE CONEXIÓN</h3>
            <p className="error-message">{error}</p>
          </div>
        )}

        {/* Results Display */}
        {apiData && (
          <div className="results-panel glass neon-border">
            <h2 className="results-title neon-glow">
              📊 RESULTADOS - {apiData.service.toUpperCase()} SERVICE
            </h2>
            
            <div className="results-content">
              <div className="result-section">
                <h3 className="section-title">📈 INFORMACIÓN DE RESPUESTA</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Status:</span>
                    <span className={`info-value status-${apiData.status}`}>
                      {apiData.status} {apiData.statusText}
                    </span>
                  </div>
                  {apiData.tenant && (
                    <div className="info-item">
                      <span className="info-label">Tenant:</span>
                      <span className="info-value">{apiData.tenant}</span>
                    </div>
                  )}
                  {apiData.documentNumber && (
                    <div className="info-item">
                      <span className="info-label">Documento:</span>
                      <span className="info-value">{apiData.documentNumber}</span>
                    </div>
                  )}
                  {apiData.timestamp && (
                    <div className="info-item">
                      <span className="info-label">Timestamp:</span>
                      <span className="info-value">{apiData.timestamp}</span>
                    </div>
                  )}
                  {apiData.endpoint && (
                    <div className="info-item">
                      <span className="info-label">Endpoint:</span>
                      <span className="info-value">{apiData.endpoint}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="result-section">
                <h3 className="section-title">🔍 DATOS DE RESPUESTA</h3>
                <div className="json-display">
                  <pre>{JSON.stringify(apiData.response, null, 2)}</pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <footer className="cyberpunk-footer">
        <p className="footer-text">Desarrollado por Gerardo Eliasib - RedTeamFTC</p>
      </footer>
    </div>
  );
}


export default App;
