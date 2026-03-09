import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Signup from './pages/Signup';
import Main from './pages/Main';

const AppContent: React.FC = () => {
    const { username } = useAuth();

    return (
        <>
            {!username ? <Signup /> : <Main />}
        </>
    );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;
