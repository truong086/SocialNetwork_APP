import { User } from '@/type';
import { create } from 'zustand';

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    isLoading: boolean;

    setIsAuthenticated: (value: boolean) => void;
    setUser: (value: User | null) => void;
    setLoading: (value: boolean) => void;
    
}

const useAuthBear = create<AuthState>((set) => ({
    isAuthenticated: false, 
    user: null, 
    isLoading: true,
    setIsAuthenticated: (value) => set({isAuthenticated: value}),
    setLoading: (value) => set({isLoading: value}),
    setUser: (user) => set({user})
}))

export default useAuthBear