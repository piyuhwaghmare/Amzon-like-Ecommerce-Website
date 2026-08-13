import React from 'react'
import { createContext } from 'react'
import { AuthDataContext } from "./Context";

const AuthContext = ({children}) => {

  let serverUrl = "http://localhost:9000"
  
  const value = {
    serverUrl
  }

  return (
    <AuthDataContext.Provider value={value}>
      {children}
    </AuthDataContext.Provider>
  )
}

export default AuthContext
