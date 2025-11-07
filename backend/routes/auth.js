const express = require('express');
const router = express.Router();
const db = require('../config/database');
const bcrypt = require('bcrypt');

// Ruta de login - VERSIÓN SIMPLIFICADA PARA PRUEBAS
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    console.log('Intento de login:', email); // Para debug
    
    if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }
    
    const query = 'SELECT * FROM usuarios WHERE email = ?';
    
    db.query(query, [email], async (err, results) => {
        if (err) {
            console.error('Error en login:', err);
            return res.status(500).json({
                error: 'Error en el servidor',
                details: err.message
            });
        }
        
        if (results.length === 0) {
            console.log('Usuario no encontrado:', email);
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }
        
        const user = results[0];
        console.log('Usuario encontrado:', user.email);
        console.log('Password en DB:', user.password);
        console.log('Password recibido:', password);
        
        // PARA PRUEBAS: Si la contraseña es "12345678" o "password", aceptarla
        if (password === '12345678' || password === 'password') {
            // Eliminar password del objeto de respuesta
            const { password: _, ...userWithoutPassword } = user;
            
            console.log('Login exitoso');
            res.json({
                message: 'Login exitoso',
                user: userWithoutPassword
            });
        } else {
            console.log('Contraseña incorrecta');
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }
    });
});

module.exports = router;