import { createContext, useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {dummyUserData} from "../assets/assets.js";
import {dummyChats} from "../assets/assets.js";

const AppContext = createContext();

export const AppContextProvider = ({children}) => {
const navigate =useNavigate();
const[user,setUser]=useState();
const[chats,setChats]=useState([]);
const [selectedChat,setSelectedChat]=useState(null);
 const[theme,setTheme]=useState( localStorage.getItem('theme') || 'light');

    
 const  fetchUser=async()=>{
        setUser(dummyUserData); 
    }
  const  fetchUsercharts=async()=>{
        setChats(dummyChats);
      setSelectedChat(dummyChats[0]);
    }
useEffect(()=>{
    if(theme==='dark'){
        document.documentElement.classList.add('dark');
    }
    else{
        document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme',theme);
},[theme])

useEffect(()=>{
if(user){
    fetchUsercharts();
}
else{
    setChats([]);
   setSelectedChat(null);
}
},[user])

useEffect(()=>{
    fetchUser();

},[])
 
    
    
    
    const value = {
        user,
        setUser,
        chats,
        setChats,
        selectedChat,
        setSelectedChat,
        theme,
        setTheme,
        fetchUser,
        fetchUsercharts,
        navigate
        
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
export const useAppContext = () => useContext(AppContext);