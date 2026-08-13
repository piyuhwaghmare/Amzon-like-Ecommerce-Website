import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'

import { AuthDataContext, UserDataContext } from './Context';

const UserContext = ({children}) => {
    
    let [userData, setUserData] = useState(null);
    let [loading, setLoading] = useState(false); 
    
    let authContext = useContext(AuthDataContext);
    let serverUrl = authContext?.serverUrl || null;

    const getcurrentUser = useCallback(async () => {
        if (!serverUrl) {
            setLoading(false);
            return;
        }
        
        setLoading(true);
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000);
            
            let result = await axios.get(serverUrl + '/api/user/getcurrentuser', {
                withCredentials: true,
                signal: controller.signal,
                timeout: 3000 
            });

            clearTimeout(timeoutId);
            setUserData(result.data);
            console.log(result.data);
        }
        catch (error) {
           
            if (error.name === 'AbortError' || error.code === 'ECONNABORTED' || error.code === 'ECONNREFUSED') {
                console.log('Request timeout or connection refused - server may be unavailable');
            } else if (error.response?.status === 401) {
               
                console.log('User not authenticated');
            } else {
                console.log('Error fetching user:', error.message);
            }
            setUserData(null);
        }
        finally {
            setLoading(false);
        }
    }, [serverUrl])

    useEffect(() => {
       
       if (serverUrl) {
           getcurrentUser();
       }
    }, [serverUrl, getcurrentUser]) 

     let value = {
       userData, setUserData, getcurrentUser, loading
    }

  return (
      <UserDataContext.Provider value={value}>
        {children}
      </UserDataContext.Provider>
  )
}

export default UserContext
