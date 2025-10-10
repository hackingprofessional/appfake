import { useState } from 'react';

export const useApiServices = () => {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Users service state
  const [documentNumber, setDocumentNumber] = useState('1234888490');
  const [selectedTenant, setSelectedTenant] = useState('b0ea9675-3486-4b11-868e-0d383856ed3f');
  
  // Commerce Config service state
  const [commerceTenant, setCommerceTenant] = useState('f6adf6a4-7d13-4485-87dd-f78d5997543c');

  // Tenants configuration
  const tenants = [
    { "label": "Falabella Chile", "value": "f6adf6a4-7d13-4485-87dd-f78d5997543c" },
    { "label": "Falabella Colombia", "value": "b0ea9675-3486-4b11-868e-0d383856ed3f" }
  ];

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

  return {
    // State
    apiData,
    loading,
    error,
    documentNumber,
    setDocumentNumber,
    selectedTenant,
    setSelectedTenant,
    commerceTenant,
    setCommerceTenant,
    tenants,
    
    // Functions
    handleUsersSearch,
    handleCommerceSearch,
    setError
  };
};
