import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import type { DataLogin, DataRegister, UserInfo, AuthAPI, LoginResponse, ChildrenType } from "../types/AuthTypes";
import { authAPI } from "../service/api";

type LoginResult = 
    { success: true } | 
    { success: false; error: string
}

const AuthContext = createContext<AuthAPI|null>(null);

export const useAuth = ()=>{
    const context = useContext(AuthContext);
    if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
export default function AuthProvider({children}:ChildrenType){
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<UserInfo | null>(null);


    useEffect(()=>{
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')
        if(userData && token){
            setUser(JSON.parse(userData))
        }
        setLoading(false)
    },[])

    const login = async (data:DataLogin):Promise<LoginResult> =>{
        setLoading(true)
        try{
            const response = await authAPI.login(data)
            const {user, access_token}:LoginResponse = response.data.data
            localStorage.setItem('token', access_token)
            localStorage.setItem('user', JSON.stringify(user))
            setUser(user)
            if(response.status === 201){
                return {success:true}
            }
            return {success:false, error:response.data.data?.message}
        }
        catch(e){
            let message = "Unknown error"
            if (axios.isAxiosError(e)) {
                message = e.response?.data?.message || e.message 
            }
            return {success: false, error : message}
        }
        finally{
            setLoading(false)
        }
    }
    const register = async (userData:DataRegister) =>{
        try{
            setLoading(true)
            const response = await authAPI.register(userData)
            const {user, access_token}:LoginResponse = response.data.data
            localStorage.setItem('token', access_token)
            localStorage.setItem('user', JSON.stringify(user))
            setUser(user)
            return {success : true }
        }
        catch(e){
            let message = "Unknown error"
            if (axios.isAxiosError(e)) {
                message = e.response?.data?.message || e.message 
            }
            return {success: false, error : message}
        }
        finally{
            setLoading(false)
        }
    }
    const logout = ()=>{
        setUser(null)
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }

    const value:AuthAPI = {
        login,
        user,
        loading,
        logout,
        register,
        isAuthenticated: !!user
    }

    return(
        <AuthContext.Provider value={value} >
            {children}
        </AuthContext.Provider>
    )
}
