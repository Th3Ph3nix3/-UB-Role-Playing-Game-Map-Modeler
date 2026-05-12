// src/context/AuthContext.tsx
import { createContext, useContext, useState, type ReactNode } from 'react';
import Cookies from 'js-cookie';

interface User {
    id_user: number;
    nom: string;
    address_mail: string;
}

interface AuthContextType {
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(() => {
        const saved = Cookies.get('session');
        return saved ? (JSON.parse(saved) as User) : null;
    });

    const login = (userData: User) => {
        Cookies.set('session', JSON.stringify(userData), {
            secure: true,
            sameSite: 'Strict',
        });
        setUser(userData);
    };

    const logout = () => {
        Cookies.remove('session');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth doit être utilisé dans un AuthProvider');
    return context;
};