import React, { useState, useEffect } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { Plus, UserPlus, Mail, Shield, Trash2, Loader2, AlertCircle } from 'lucide-react';
import api from '../services/api';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'staff'
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await api.get('/users');
            setUsers(res.data.data.users);
            setError(null);
        } catch (err) {
            console.error('Error fetching users:', err);
            if (!err.response) {
                setError('Could not connect to backend. Showing demo users.');
                setUsers([
                    { user_id: 1, name: 'Admin User', email: 'admin@smartstock.com', role: 'admin', created_at: new Date().toISOString() },
                    { user_id: 2, name: 'John Staff', email: 'john@smartstock.com', role: 'staff', created_at: new Date().toISOString() },
                ]);
            } else {
                setError('Failed to load users. You might not have permission.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/users', formData);
            setUsers([...users, res.data.data.user]);
            setIsModalOpen(false);
            setFormData({ name: '', email: '', password: '', role: 'staff' });
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating user');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await api.delete(`/users/${id}`);
            setUsers(users.filter(u => u.user_id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Error deleting user');
        }
    };

    const columns = [
        { header: 'Name', accessor: 'name' },
        { header: 'Email', accessor: 'email' },
        {
            header: 'Role',
            render: (row) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${row.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                    {row.role.toUpperCase()}
                </span>
            )
        },
        {
            header: 'Joined',
            render: (row) => new Date(row.created_at).toLocaleDateString()
        },
    ];

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage system users and their access levels.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary flex items-center shadow-sm"
                >
                    <Plus className="w-4 h-4 mr-2" /> Add New User
                </button>
            </div>

            {error && (
                <div className="bg-amber-50 border border-amber-100 text-amber-800 px-4 py-3 rounded-lg flex items-center shadow-sm">
                    <AlertCircle className="w-4 h-4 mr-3 text-amber-500" />
                    <span className="text-sm">{error}</span>
                </div>
            )}

            <div className="card shadow-md border-0 bg-white rounded-xl">
                <Table
                    columns={columns}
                    data={users}
                    onDelete={(row) => handleDelete(row.user_id)}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New User"
            >
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <UserPlus className="h-4 w-4 text-gray-400" />
                                </div>
                                <input
                                    required
                                    type="text"
                                    className="input pl-10"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-gray-400" />
                                </div>
                                <input
                                    required
                                    type="email"
                                    className="input pl-10"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                required
                                type="password"
                                className="input mt-1"
                                placeholder="Min 6 characters"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 font-semibold">Assigned Role</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'staff' })}
                                    className={`flex items-center justify-center p-3 rounded-lg border ${formData.role === 'staff'
                                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                            : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                        }`}
                                >
                                    <Users className="w-4 h-4 mr-2" />
                                    Staff
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'admin' })}
                                    className={`flex items-center justify-center p-3 rounded-lg border ${formData.role === 'admin'
                                            ? 'border-purple-600 bg-purple-50 text-purple-700'
                                            : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                                        }`}
                                >
                                    <Shield className="w-4 h-4 mr-2" />
                                    Admin
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-colors"
                        >
                            Create User
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Users;
