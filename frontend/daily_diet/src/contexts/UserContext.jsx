import { createContext, useState, useEffect, useRef } from 'react';
import { api } from '../lib/api';

export const UserContext = createContext({
    user: null,
    setUser: () => {},
    login: () => {},
    logout: () => {}
});

export function UserProvider({ children }) {
    const [user, setUser] = useState(null);
    const initialized = useRef(false); // impede execução dupla no React 18

    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;

        const storedUserId = localStorage.getItem('@daily-diet:userId');
        const storedUserName = localStorage.getItem('@daily-diet:userName');

        if (!storedUserId || !storedUserName) return;

        async function validateUser() {
            try {
                await api.get('/meals/metrics/overview', {
                    headers: { 'user-id': storedUserId }
                });

                setUser({ id: storedUserId, name: storedUserName });

            } catch (error) {
                console.log('Invalid or expired user ID, clearing...');
                logout();
            }
        }

        validateUser();
    }, []);

    function logout() {
        localStorage.removeItem('@daily-diet:userId');
        localStorage.removeItem('@daily-diet:userName');
        setUser(null);
    }

    function login(userId, userName) {
        localStorage.setItem('@daily-diet:userId', userId);
        localStorage.setItem('@daily-diet:userName', userName);
        setUser({ id: userId, name: userName });
    }

    return (
        <UserContext.Provider value={{ user, setUser, logout, login }}>
            {children}
        </UserContext.Provider>
    );
}
