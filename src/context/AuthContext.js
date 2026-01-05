import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../services/firebase/config';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            setUser(user);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = (email, password) => auth.signInWithEmailAndPassword(email, password);
    const register = (email, password) => auth.createUserWithEmailAndPassword(email, password);
    const logout = () => auth.signOut();

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
