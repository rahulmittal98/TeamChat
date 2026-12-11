import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function useAuth(){
    const context = useContext(AuthContext);

    if(!context){
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}

export function AuthProvider({ children }){
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [currentUser, setCurrentUser] = useState(null);

    async function fetchCurrentUser(){
        

        if(!localStorage.getItem("token")){
            setCurrentUser(null);
            setIsLoggedIn(false);
            return null;
        }

        try{
            const response = await api.get("/api/auth/profile");

            const result = response.data;

            const user = result.data?.user || result.data || result.user;

            setCurrentUser(user);
            setIsLoggedIn(true);

            return user;
        }catch(error){
            if(error.response?.status === 401 || error.response?.status === 403){
                localStorage.removeItem("token");
                setCurrentUser(null);
                setIsLoggedIn(false);
            }
            throw error;
        }
    }

    useEffect(()=>{
        async function checkAuth(){
            try{
                await fetchCurrentUser();
            }catch(error){
                console.error("Authorization check failed: ", error.message);
            }finally{
                setIsCheckingAuth(false);
            }
        }
        checkAuth();
    }, []);

    async function loginSuccess(){
        await fetchCurrentUser();
        navigate("/dashboard", {replace: true})
    }

    function logOut(){
        localStorage.removeItem("token");
        setCurrentUser(null);
        setIsLoggedIn(false);
        navigate("/", {replace: true});
    }

    const value={
        isLoggedIn,
        isCheckingAuth,
        currentUser,
        fetchCurrentUser,
        loginSuccess,
        logOut
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;