import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserForm from './UserForm';
import './UserList.css';

function UserList() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState('');

    const loadUsers = () => {
        axios.get('http://localhost:5001/api/usuarios')
            .then(res => setUsers(res.data))
            .catch(err => console.error('Error loading users:', err));
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
            axios.delete(`http://localhost:5001/api/usuarios/${id}`)
                .then(() => {
                    setMessage('Usuario eliminado exitosamente');
                    loadUsers();
                    setTimeout(() => setMessage(''), 3000);
                })
                .catch(err => {
                    console.error('Error deleting user:', err);
                    setMessage('Error al eliminar usuario');
                    setTimeout(() => setMessage(''), 3000);
                });
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setShowForm(true);
    };

    const handleCreate = () => {
        setEditingUser(null);
        setShowForm(true);
    };

    const handleFormClose = () => {
        setShowForm(false);
        setEditingUser(null);
        loadUsers();
    };

    return (
        <div className="user-list-container">
            <div className="header">
                <h2>Gestión de Usuarios</h2>
                <button className="btn btn-primary" onClick={handleCreate}>
                    + Nuevo Usuario
                </button>
            </div>

            {message && (
                <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            {showForm && (
                <UserForm 
                    user={editingUser} 
                    onClose={handleFormClose}
                    onSuccess={handleFormClose}
                />
            )}

            <div className="table-container">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Email</th>
                            <th>Teléfono</th>
                            <th>Rol</th>
                            <th>Fecha Registro</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.nombre}</td>
                                <td>{user.email}</td>
                                <td>{user.telefono || 'N/A'}</td>
                                <td>
                                    <span className={`role-badge ${user.rol}`}>
                                        {user.rol}
                                    </span>
                                </td>
                                <td>{new Date(user.fecha_registro).toLocaleDateString()}</td>
                                <td className="actions">
                                    <button 
                                        className="btn btn-edit"
                                        onClick={() => handleEdit(user)}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        className="btn btn-delete"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default UserList;