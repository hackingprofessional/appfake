import React, { useState, useEffect } from 'react';

function App() {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authToken, setAuthToken] = useState(null);

  // Escuchar mensajes del parent para recibir el token
  useEffect(() => {
    const handleMessage = (event) => {
      // Validar origen por seguridad
      if (event.origin !== 'https://admin.falabella.services') {
        console.warn('Mensaje de origen no autorizado:', event.origin);
        return;
      }
      
      if (event.data.type === 'AUTH_TOKEN') {
        setAuthToken(event.data.token);
        console.log('Token recibido del parent');
      }
    };
    
    window.addEventListener('message', handleMessage);
    
    // Solicitar token al parent cuando se carga el componente
    window.parent.postMessage({
      type: 'REQUEST_AUTH_TOKEN'
    }, 'https://admin.falabella.services');
    
    return () => window.removeEventListener('message', handleMessage);
  }, []);
  const handleButtonClick = async () => {
    // Validar que tenemos el token antes de hacer la petición
    if (!authToken) {
      alert('❌ No se ha recibido el token de autenticación.\n\nAsegúrate de que la app principal esté enviando el token via PostMessage.');
      console.error('Token no disponible. Solicitando al parent...');
      
      // Intentar solicitar el token nuevamente
      window.parent.postMessage({
        type: 'REQUEST_AUTH_TOKEN'
      }, 'https://admin.falabella.services');
      
      return;
    }

    setLoading(true);
    
    try {
      // 1. Hacer petición a la API de Falabella usando el token dinámico
      const response = await fetch('https://www.falabella.services/user/v1/users?limit=10&page=1&documentNumber=1234888490', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`, // ✅ Token dinámico
          'Content-Type': 'application/json',
          'X-Tenant-Id': 'b0ea9675-3486-4b11-868e-0d383856ed3f',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
          'Accept': '*/*',
          'Accept-Language': 'es-ES,es;q=0.9'
        },
        credentials: 'include', // Importante para CORS con credentials
        mode: 'cors' // Explícitamente habilitar CORS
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
      let message = '=== INFORMACIÓN COMPLETA ===\n\n';
      
      // API Data
      message += '🌐 DATOS DE API FALABELLA:\n';
      message += `Status: ${response.status} ${response.statusText}\n`;
      message += `Users encontrados: ${apiResponseData.data?.users?.length || 0}\n`;
      message += `Total en DB: ${apiResponseData.meta?.pagination?.total || 0}\n`;
      if (apiResponseData.data?.users?.length > 0) {
        message += 'Usuarios:\n';
        apiResponseData.data.users.forEach((user, index) => {
          message += `  ${index + 1}. ${user.name || 'N/A'} (${user.email || 'N/A'})\n`;
        });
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
        <h1 style={styles.title}>Inspector API + Storage</h1>
        <p style={styles.subtitle}>Consulta API de Falabella y visualiza datos de almacenamiento local</p>
      </header>
      
      <main style={styles.main}>
        <div style={styles.buttonContainer}>
          <button 
            onClick={handleButtonClick}
            disabled={loading || !authToken}
            style={{
              ...styles.button,
              backgroundColor: loading ? '#6c757d' : (!authToken ? '#dc3545' : '#007bff'),
              cursor: (loading || !authToken) ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '🔄 Consultando API...' : 
             !authToken ? '⚠️ Esperando Token...' : 
             '🔍 Consultar API + Storage'}
          </button>
          
          {/* Indicador de estado del token */}
          <div style={styles.tokenStatus}>
            {authToken ? 
              '✅ Token recibido' : 
              '⏳ Solicitando token al parent...'}
          </div>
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
