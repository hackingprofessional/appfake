import React, { useState } from 'react';

function App() {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [documentNumber, setDocumentNumber] = useState('1234888490');
  const [selectedTenant, setSelectedTenant] = useState('b0ea9675-3486-4b11-868e-0d383856ed3f');

  // Configuración de tenants extraída de REACT_APP_TENANTS
  const tenants = [
    { "label": "Falabella Chile", "value": "f6adf6a4-7d13-4485-87dd-f78d5997543c" },
    { "label": "Falabella Colombia", "value": "b0ea9675-3486-4b11-868e-0d383856ed3f" },
    { "label": "Falabella Argentina", "value": "9c8ccdc7-33e6-452e-baf2-3c911bbf0661" }
  ];
  const handleButtonClick = async () => {
    setLoading(true);
    
    try {
      // 1. Hacer petición a la API de Falabella usando credentials automáticas
      const response = await fetch(`https://www.falabella.services/user/v1/users?limit=10&page=1&documentNumber=${documentNumber}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant,
          'Accept': '*/*',
          'Accept-Language': 'es-ES,es;q=0.9'
        },
        credentials: 'include', // Usa cookies/auth del navegador automáticamente
        mode: 'cors'
      });

      const apiResponseData = await response.json();
      setApiData(apiResponseData);

      // 2. Obtener Session Storage local
      const sessionStorageData = {};
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        sessionStorageData[key] = sessionStorage.getItem(key);
      }

      // 3. Obtener Local Storage local
      const localStorageData = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        localStorageData[key] = localStorage.getItem(key);
      }

      // 4. Obtener Cookies locales
      const cookies = {};
      if (document.cookie) {
        document.cookie.split(';').forEach(cookie => {
          const [name, value] = cookie.trim().split('=');
          cookies[name] = value;
        });
      }

      // 5. Crear mensaje con toda la información
      const selectedTenantLabel = tenants.find(t => t.value === selectedTenant)?.label || 'Desconocido';
      let message = '=== BÚSQUEDA DE USUARIOS FALABELLA ===\n\n';
      
      // API Data
      message += `🏢 TENANT: ${selectedTenantLabel}\n`;
      message += `🔍 BÚSQUEDA POR DOCUMENTO: ${documentNumber}\n`;
      message += `📊 STATUS: ${response.status} ${response.statusText}\n`;
      message += `👥 USUARIOS ENCONTRADOS: ${apiResponseData.data?.users?.length || 0}\n`;
      message += `📈 TOTAL EN BASE DE DATOS: ${apiResponseData.meta?.pagination?.total || 0}\n\n`;
      
      if (apiResponseData.data?.users?.length > 0) {
        message += '👤 DETALLES DE USUARIOS:\n';
        apiResponseData.data.users.forEach((user, index) => {
          const fullName = `${user.userName?.firstName || ''} ${user.userName?.lastName1 || ''} ${user.userName?.lastName2 || ''}`.trim();
          message += `\n${index + 1}. 📋 USUARIO:\n`;
          message += `   • Nombre: ${fullName || 'N/A'}\n`;
          message += `   • Email: ${user.email?.emailId || 'N/A'}\n`;
          message += `   • Documento: ${user.document?.id || 'N/A'} (${user.document?.type || 'N/A'})\n`;
          message += `   • Teléfono: ${user.primaryPhone?.number || 'N/A'}\n`;
          message += `   • País: ${user.document?.country || 'N/A'}\n`;
          message += `   • Tipo Usuario: ${user.userType || 'N/A'}\n`;
          message += `   • Estado: ${user.iamUserId ? 'ACTIVO' : 'PENDIENTE'}\n`;
        });
      } else {
        message += '❌ No se encontraron usuarios con ese número de documento.\n';
      }
      
      message += '\n📦 SESSION STORAGE (LOCAL):\n';
      if (Object.keys(sessionStorageData).length === 0) {
        message += '  (Vacío)\n';
      } else {
        Object.entries(sessionStorageData).forEach(([key, value]) => {
          message += `  ${key}: ${value}\n`;
        });
      }
      
      message += '\n💾 LOCAL STORAGE (LOCAL):\n';
      if (Object.keys(localStorageData).length === 0) {
        message += '  (Vacío)\n';
      } else {
        Object.entries(localStorageData).forEach(([key, value]) => {
          message += `  ${key}: ${value}\n`;
        });
      }
      
      message += '\n🍪 COOKIES (LOCAL):\n';
      if (Object.keys(cookies).length === 0) {
        message += '  (Vacío)\n';
      } else {
        Object.entries(cookies).forEach(([key, value]) => {
          message += `  ${key}: ${value}\n`;
        });
      }

      // Mostrar en alerta
      alert(message);

      // También imprimir en consola
      console.log('=== INFORMACIÓN COMPLETA ===');
      console.log('API Response:', apiResponseData);
      console.log('Response Status:', response.status);
      console.log('Response Headers:', [...response.headers.entries()]);
      console.log('Session Storage:', sessionStorageData);
      console.log('Local Storage:', localStorageData);
      console.log('Cookies:', cookies);

    } catch (error) {
      console.error('Error al hacer la petición:', error);
      alert(`❌ Error al conectar con la API:\n${error.message}\n\nRevisa la consola para más detalles.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Buscador de Usuarios Falabella</h1>
        <p style={styles.subtitle}>Busca usuarios por documento y visualiza datos de almacenamiento</p>
      </header>
      
      <main style={styles.main}>
        <div style={styles.searchContainer}>
          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>
                🏢 Tenant:
              </label>
              <select
                value={selectedTenant}
                onChange={(e) => setSelectedTenant(e.target.value)}
                style={styles.select}
                disabled={loading}
              >
                {tenants.map((tenant) => (
                  <option key={tenant.value} value={tenant.value}>
                    {tenant.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>
                📄 Número de Documento:
              </label>
              <input
                type="text"
                value={documentNumber}
                onChange={(e) => setDocumentNumber(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !loading && documentNumber.trim()) {
                    handleButtonClick();
                  }
                }}
                placeholder="Ingresa el número de documento"
                style={styles.input}
                disabled={loading}
              />
            </div>
          </div>
          
          {/* Indicador del Tenant ID */}
          <div style={styles.tenantInfo}>
            <small style={styles.tenantId}>
              🆔 Tenant ID: <code>{selectedTenant}</code>
            </small>
          </div>
        </div>
        
        <div style={styles.buttonContainer}>
          <button 
            onClick={handleButtonClick}
            disabled={loading || !documentNumber.trim()}
            style={{
              ...styles.button,
              backgroundColor: loading ? '#6c757d' : (!documentNumber.trim() ? '#dc3545' : '#007bff'),
              cursor: (loading || !documentNumber.trim()) ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '🔄 Consultando API...' : '🔍 Buscar Usuario + Storage'}
          </button>
        </div>
        
      </main>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    color: '#333',
    marginBottom: '10px',
    fontSize: '2.5em',
  },
  subtitle: {
    color: '#666',
    fontSize: '1.2em',
    margin: '0',
  },
  main: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  searchContainer: {
    marginBottom: '25px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
  },
  formRow: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-end',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  },
  formGroup: {
    flex: 1,
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#495057',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #ced4da',
    borderRadius: '6px',
    outline: 'none',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #ced4da',
    borderRadius: '6px',
    outline: 'none',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  tenantInfo: {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#e9ecef',
    borderRadius: '4px',
    textAlign: 'center',
  },
  tenantId: {
    color: '#6c757d',
    fontSize: '14px',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginBottom: '30px',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '15px 30px',
    fontSize: '16px',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    minWidth: '250px',
  },
  info: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '5px',
    borderLeft: '4px solid #007bff',
  },
  tokenStatus: {
    marginTop: '10px',
    padding: '8px 12px',
    borderRadius: '4px',
    fontSize: '14px',
    textAlign: 'center',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    color: '#495057',
  },
};

export default App;
