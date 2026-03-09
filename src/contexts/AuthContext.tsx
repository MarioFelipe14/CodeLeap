import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
    username: string | null;
    login: (username: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [username, setUsername] = useState<string | null>(() => {
        return localStorage.getItem('codeleap_username');
    });

    const login = (name: string) => {
        localStorage.setItem('codeleap_username', name);
        setUsername(name);
    };

    const logout = () => {
        localStorage.removeItem('codeleap_username');
        setUsername(null);
    };

    return (
        <AuthContext.Provider value={{ username, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
