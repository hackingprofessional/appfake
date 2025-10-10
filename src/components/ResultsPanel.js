import React from 'react';

const ResultsPanel = ({ apiData }) => {
  if (!apiData) return null;

  return (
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
            {apiData.userUid && (
              <div className="info-item">
                <span className="info-label">User UID:</span>
                <span className="info-value">{apiData.userUid}</span>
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
  );
};

export default ResultsPanel;
