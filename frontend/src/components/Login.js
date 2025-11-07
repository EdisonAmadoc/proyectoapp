import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login({ onLogin }) {
    const [formData, setFormData] = useState({
        email: 'juan.perez@email.com', // Pre-llenado para pruebas
        password: 'password' // Pre-llenado para pruebas
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        if (errors[name] || errors.submit) {
            setErrors(prev => ({
                ...prev,
                [name]: '',
                submit: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.email || !formData.password) {
            setErrors({ submit: 'Email y contraseña son obligatorios' });
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            console.log('Enviando login:', formData);
            const response = await axios.post('http://localhost:5001/api/auth/login', formData);
            console.log('Respuesta login:', response.data);
            
            if (response.data.user) {
                onLogin(response.data.user);
            } else {
                setErrors({ submit: 'Error en la respuesta del servidor' });
            }
            
        } catch (error) {
            console.error('Error completo en login:', error);
            console.error('Respuesta de error:', error.response);
            
            if (error.response?.data?.error) {
                setErrors({ submit: error.response.data.error });
            } else if (error.code === 'NETWORK_ERROR' || error.message.includes('Network')) {
                setErrors({ submit: 'Error de conexión. Verifica que el servidor esté ejecutándose en http://localhost:5001' });
            } else {
                setErrors({ submit: 'Error en el servidor. Intenta nuevamente.' });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="logo">
                        <h1>🏢 MiEmpresa</h1>
                    </div>
                    <h2>Iniciar Sesión</h2>
                    <p>Bienvenido al Sistema de Gestión de Usuarios</p>
                </div>
                
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="tu@email.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                        />
                    </div>

                    {errors.submit && (
                        <div className="error-message">
                            <strong>Error:</strong> {errors.submit}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="login-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <div className="login-footer">
                    <div className="demo-credentials">
                        <h4>Credenciales de Prueba (usa password):</h4>
                        <div className="credential-item">
                            <strong>Administrador:</strong>
                            <span>juan.perez@email.com</span>
                            <span>password</span>
                        </div>
                        <div className="credential-item">
                            <strong>Usuario Normal:</strong>
                            <span>maria.garcia@email.com</span>
                            <span>password</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;