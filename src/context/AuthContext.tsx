import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { getToken, removeToken, saveToken } from "../utils/tokenStorage";
type AuthContextType = {
    user: any;
    loading: boolean;
    login: (token: string, user: any) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>(null!)

export const AuthProvider = ({children}: any) => {
    const [user, setUser] = useState<any | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        restoreLogin()
    }, [])

    const restoreLogin = async () => {
        try{
            const token = await getToken()
            const userInfo = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO)

            if(token && userInfo){
                setUser(JSON.parse(userInfo))
            }
        }catch(err){
            console.log("Error: ", err)
        }finally{
            setLoading(false)
        }
    }

    const login = async (token: string, users: any) => {
        
        await saveToken(token)
        await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(users))
        setUser(users)
       
    }

    const logout = async () => {
        setUser(null)
        await removeToken()
        await AsyncStorage.removeItem(STORAGE_KEYS.USER_INFO)
        
    }

    return (
        <AuthContext.Provider value={{user, loading, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)