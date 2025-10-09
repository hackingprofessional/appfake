import React from 'react';

function App() {
  const handleButtonClick = () => {
    // Obtener Session Storage
    const sessionStorageData = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      sessionStorageData[key] = sessionStorage.getItem(key);
    }

    // Obtener Local Storage
    const localStorageData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      localStorageData[key] = localStorage.getItem(key);
    }

    // Obtener Cookies
    const cookies = {};
    if (document.cookie) {
      document.cookie.split(';').forEach(cookie => {
        const [name, value] = cookie.trim().split('=');
        cookies[name] = value;
      });
    }

    // Crear mensaje con toda la información
    let message = '=== INFORMACIÓN DE ALMACENAMIENTO ===\n\n';
    
    message += '📦 SESSION STORAGE:\n';
    if (Object.keys(sessionStorageData).length === 0) {
      message += '  (Vacío)\n';
    } else {
      Object.entries(sessionStorageData).forEach(([key, value]) => {
        message += `  ${key}: ${value}\n`;
      });
    }
    
    message += '\n💾 LOCAL STORAGE:\n';
    if (Object.keys(localStorageData).length === 0) {
      message += '  (Vacío)\n';
    } else {
      Object.entries(localStorageData).forEach(([key, value]) => {
        message += `  ${key}: ${value}\n`;
      });
    }
    
    message += '\n🍪 COOKIES:\n';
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
    console.log('=== INFORMACIÓN DE ALMACENAMIENTO ===');
    console.log('Session Storage:', sessionStorageData);
    console.log('Local Storage:', localStorageData);
    console.log('Cookies:', cookies);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Inspector de Almacenamiento Web</h1>
        <p style={styles.subtitle}>Visualiza Session Storage, Local Storage y Cookies del navegador</p>
      </header>
      
      <main style={styles.main}>
        <div style={styles.buttonContainer}>
          <button 
            onClick={handleButtonClick}
            style={styles.button}
          >
            Mostrar Información de Almacenamiento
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
};

export default App;
