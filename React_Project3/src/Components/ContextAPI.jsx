import React from "react";
import { createContext,useContext,useState } from "react";

const ContextApi = createContext()

export function ContextProvider({children}){
    const[logged,SetLogged] = useState(false)
    const [theme,SetTheme] = useState('white')
    const [bookmarked,SetBM] = useState([])

    return(
        <ContextApi.Provider value={{logged,SetLogged,theme,SetTheme,bookmarked,SetBM}}>
            {children}
        </ContextApi.Provider>
    )
}

export  function useMycontext(){
    const context = useContext(ContextApi);
    return context
}