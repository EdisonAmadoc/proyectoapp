import React, { useState } from 'react';
import Login from './components/Login';
import UserList from './components/UserList';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="App">
            <header className="app-header">
                <div className="header-content">
                    <h1>Sistema de Gestión de Usuarios</h1>
                    <div className="user-info">
                        <span>Bienvenido, {user?.nombre}</span>
                        <span className="user-role">({user?.rol})</span>
                        <button className="logout-btn" onClick={handleLogout}>
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </header>
            
            <main className="app-main">
                <UserList />
            </main>
        </div>
    );
}

export default App;