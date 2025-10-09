import React from 'react';

function App() {
  const handleButtonClick = () => {
    alert('¡Hola! Esta es una alerta desde React.js');
  };

  const handleWelcomeAlert = () => {
    alert('¡Bienvenido a nuestra aplicación React!');
  };

  const handleCustomAlert = () => {
    const userName = prompt('¿Cuál es tu nombre?');
    if (userName) {
      alert(`¡Hola ${userName}! Gracias por usar nuestra app.`);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Mi App React con Alertas</h1>
        <p style={styles.subtitle}>Una aplicación básica de React.js con funcionalidad de alertas</p>
      </header>
      
      <main style={styles.main}>
        <div style={styles.buttonContainer}>
          <button 
            onClick={handleButtonClick}
            style={styles.button}
          >
            Mostrar Alerta Simple
          </button>
          
          <button 
            onClick={handleWelcomeAlert}
            style={styles.button}
          >
            Alerta de Bienvenida
          </button>
          
          <button 
            onClick={handleCustomAlert}
            style={styles.button}
          >
            Alerta Personalizada
          </button>
        </div>
        
        <div style={styles.info}>
          <h3>Funcionalidades:</h3>
          <ul>
            <li>Alerta simple con mensaje predefinido</li>
            <li>Alerta de bienvenida</li>
            <li>Alerta personalizada con input del usuario</li>
          </ul>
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
