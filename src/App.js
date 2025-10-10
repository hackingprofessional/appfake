import React, { useState } from 'react';
import './cyberpunk.css';
import ServiceSelector from './components/ServiceSelector';
import UsersService from './components/UsersService';
import CommerceService from './components/CommerceService';
import BankAccountsService from './components/BankAccountsService';
import ResultsPanel from './components/ResultsPanel';
import { useApiServices } from './hooks/useApiServices';

function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  
  // Application state
  const [currentService, setCurrentService] = useState('users');
  
  // API Services Hook
  const {
    apiData,
    loading,
    error,
    documentNumber,
    setDocumentNumber,
    selectedTenant,
    setSelectedTenant,
    commerceTenant,
    setCommerceTenant,
    userUid,
    setUserUid,
    firstName,
    setFirstName,
    tenants,
    handleUsersSearch,
    handleCommerceSearch,
    handleBankAccountsSearch,
    handleUpdateUserName,
    setError
  } = useApiServices();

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
    setError(null);
    alert('🔒 Sesión Terminada\n\nHasta la vista, hacker.');
  };

  const handleLoginInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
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
        <ServiceSelector 
          currentService={currentService} 
          setCurrentService={setCurrentService} 
          loading={loading} 
        />

        {currentService === 'users' && (
          <UsersService
            loading={loading}
            documentNumber={documentNumber}
            setDocumentNumber={setDocumentNumber}
            selectedTenant={selectedTenant}
            setSelectedTenant={setSelectedTenant}
            tenants={tenants}
            handleUsersSearch={handleUsersSearch}
            userUid={userUid}
            setUserUid={setUserUid}
            firstName={firstName}
            setFirstName={setFirstName}
            handleUpdateUserName={handleUpdateUserName}
          />
        )}


        {currentService === 'commerce' && (
          <CommerceService
            loading={loading}
            commerceTenant={commerceTenant}
            setCommerceTenant={setCommerceTenant}
            tenants={tenants}
            handleCommerceSearch={handleCommerceSearch}
          />
        )}

        {currentService === 'bankAccounts' && (
          <BankAccountsService
            loading={loading}
            userUid={userUid}
            setUserUid={setUserUid}
            selectedTenant={selectedTenant}
            setSelectedTenant={setSelectedTenant}
            tenants={tenants}
            handleBankAccountsSearch={handleBankAccountsSearch}
          />
        )}

        {error && (
          <div className="error-panel glass">
            <h3 className="error-title">❌ ERROR DE CONEXIÓN</h3>
            <p className="error-message">{error}</p>
          </div>
        )}

        <ResultsPanel apiData={apiData} />
      </main>
      
      <footer className="cyberpunk-footer">
        <p className="footer-text">Desarrollado por Gerardo Eliasib - RedTeamFTC</p>
      </footer>
    </div>
  );
}


export default App;
