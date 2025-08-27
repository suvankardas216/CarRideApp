import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

//split this is context/UserDataContext.js and  context/UserContext.jsx
export const UserDataContext = createContext()

const UserContext = ({children}) => {
    const [user, setUser] = useState({
        email: '',
        fullName:{
            firstName: '',
            lastName: ''    
        }
    })

    return (
        <div>
            <UserDataContext.Provider value={{user, setUser}}>
                {children}
            </UserDataContext.Provider>
        </div>
    )
}

export default UserContext
