
import React ,  { createContext ,useState } from "react";


export const AuthContext = createContext();

export const AuthProvider = ({children})=>{
    /* Read the saved session once on first render, so a page refresh
       doesn't log the user out. */
    const[user , setUser] = useState(()=>{
        try{
            const raw = localStorage.getItem("userInfo");
            return raw ? JSON.parse(raw) : null;
        }catch{
            return null;
        }
    });

    const login = (userData) =>{
        setUser(userData);
         localStorage.setItem("userInfo" ,JSON.stringify(userData));
    } ; 

    const logout = () =>{
        setUser(null);
        localStorage.removeItem("userInfo"); 
       
    };


    return(
        <AuthContext.Provider value = {{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
};