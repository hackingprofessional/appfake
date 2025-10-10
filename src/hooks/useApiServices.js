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
  
  // Bank Accounts service state
  const [userUid, setUserUid] = useState('6f81b550-bc93-11ee-8ce5-1d47617044ff');
  
  // User Update service state
  const [firstName, setFirstName] = useState('');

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
      const response = await fetch(`https://www.falabella.services/user/v1/users?limit=10&page=1&documentNumber=${documentNumber}&includes=addresses,preferences`, {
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
          'Accept-Language': 'es-ES,es;q=0.9'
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

  // Bank Accounts Search Function
  const handleBankAccountsSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`https://www.falabella.services/user/v1/users/${userUid}/bank-accounts`, {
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

      const responseData = await response.json();
      
      setApiData({
        service: 'bankAccounts',
        response: responseData,
        status: response.status,
        statusText: response.statusText,
        tenant: tenants.find(t => t.value === selectedTenant)?.label || 'Desconocido',
        userUid,
        endpoint: 'user/bank-accounts'
      });

      console.log('=== BANK ACCOUNTS API RESPONSE ===', responseData);

    } catch (error) {
      console.error('Error en Bank Accounts API:', error);
      setError(`Error al conectar con Bank Accounts API: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Update User Name Function
  const handleUpdateUserName = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`https://www.falabella.services/user/v1/users/${userUid}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant,
          'Accept': '*/*',
          'Accept-Language': 'es-ES,es;q=0.9'
        },
        credentials: 'include',
        mode: 'cors',
        body: JSON.stringify({
          data: {
            user: {
              userName: {
                firstName: firstName
              }
            }
          }
        })
      });

      const responseData = await response.json();
      
      setApiData({
        service: 'updateUserName',
        response: responseData,
        status: response.status,
        statusText: response.statusText,
        tenant: tenants.find(t => t.value === selectedTenant)?.label || 'Desconocido',
        userUid,
        firstName,
        endpoint: 'user/update-name'
      });

      console.log('=== UPDATE USER NAME API RESPONSE ===', responseData);

    } catch (error) {
      console.error('Error en Update User Name API:', error);
      setError(`Error al conectar con Update User Name API: ${error.message}`);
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
    userUid,
    setUserUid,
    firstName,
    setFirstName,
    tenants,
    
    // Functions
    handleUsersSearch,
    handleCommerceSearch,
    handleBankAccountsSearch,
    handleUpdateUserName,
    setError
  };
};
