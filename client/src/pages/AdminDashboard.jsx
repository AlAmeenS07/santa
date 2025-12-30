import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import Button from '../components/UI/Button';
import { Trash2, CheckCircle, Clock, User, Gift, Truck } from 'lucide-react';

const AdminDashboard = () => {
    const [wishes, setWishes] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTab, setActiveTab] = useState('wishes');
    const { user } = useAuth();
    const [filter, setFilter] = useState('all');

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Reset page when tab/filter changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab, filter]);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const [wishesRes, usersRes] = await Promise.all([
                    axios.get(`${API_BASE_URL}/wishes`, config),
                    axios.get(`${API_BASE_URL}/admin/users`, config)
                ]);
                setWishes(wishesRes.data);
                setUsers(usersRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (user && user.role === 'admin') {
            fetchAllData();
        }
    }, [user]);

    const updateStatus = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`${API_BASE_URL}/wishes/${id}/status`, { status }, config);
            setWishes(wishes.map(wish => wish._id === id ? { ...wish, status } : wish));
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm('Are you sure you want to remove this user? This cannot be undone.')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`${API_BASE_URL}/admin/users/${id}`, config);
                setUsers(users.filter(u => u._id !== id));
                // Also remove their wishes locally to keep UI sync
                setWishes(wishes.filter(w => w.user?._id !== id));
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    const filteredWishes = filter === 'all' ? wishes : wishes.filter(w => w.status === filter);

    // Pagination Logic
    const currentData = activeTab === 'wishes' ? filteredWishes : users;
    const totalPages = Math.ceil(currentData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = currentData.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <div className="max-w-7xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-sm relative z-10 font-sans">
            <div className="flex justify-between items-center mb-8 border-b pb-4">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <User className="text-blue-600" /> Admin Control Panel
                </h1>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('wishes')}
                        className={`px-4 py-2 rounded-md font-medium transition-all ${activeTab === 'wishes' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Wish Management
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`px-4 py-2 rounded-md font-medium transition-all ${activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        User Registry
                    </button>
                </div>
            </div>

            {activeTab === 'wishes' ? (
                <div>
                    <div className="flex gap-2 mb-4">
                        <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm rounded-full border ${filter === 'all' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-600'}`}>All</button>
                        <button onClick={() => setFilter('pending')} className={`px-3 py-1 text-sm rounded-full border ${filter === 'pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-white border-gray-200 text-gray-600'}`}>Pending</button>
                        <button onClick={() => setFilter('gifted')} className={`px-3 py-1 text-sm rounded-full border ${filter === 'gifted' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-gray-600'}`}>Gifted</button>
                    </div>
                    <div className="overflow-x-auto min-h-[400px]">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider border-b">
                                    <th className="p-4 font-semibold">User</th>
                                    <th className="p-4 font-semibold">Wish Title</th>
                                    <th className="p-4 font-semibold w-1/3">Description</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {paginatedData.map((wish) => (
                                    <tr key={wish._id} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{wish.user?.name || 'Unknown'}</div>
                                            <div className="text-xs text-gray-500">{wish.user?.email}</div>
                                        </td>
                                        <td className="p-4 font-medium">{wish.title}</td>
                                        <td className="p-4 text-gray-600 text-sm">{wish.description}</td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${wish.status === 'gifted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {wish.status === 'gifted' ? <Gift size={12} /> : <Clock size={12} />}
                                                {wish.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            {wish.status === 'pending' ? (
                                                <button onClick={() => updateStatus(wish._id, 'gifted')} className="text-sm bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700 transition">
                                                    Mark Gifted
                                                </button>
                                            ) : (
                                                <button onClick={() => updateStatus(wish._id, 'pending')} className="text-sm border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition">
                                                    Revert
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {paginatedData.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No wishes found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider border-b">
                                <th className="p-4 font-semibold">Name</th>
                                <th className="p-4 font-semibold">Email</th>
                                <th className="p-4 font-semibold">Role</th>
                                <th className="p-4 font-semibold">Joined</th>
                                <th className="p-4 font-semibold text-right">Manage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {paginatedData.map((u) => (
                                <tr key={u._id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium text-gray-900">{u.name}</td>
                                    <td className="p-4 text-gray-600">{u.email}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-right">
                                        {u.role !== 'admin' && (
                                            <button
                                                onClick={() => deleteUser(u._id)}
                                                className="text-red-600 hover:text-red-900 title='Delete User'"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {paginatedData.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center mt-6 pt-4 border-t">
                    <div className="text-sm text-gray-500">
                        Showing <span className="font-medium">{startIndex + 1}</span> to <span className="font-medium">{Math.min(startIndex + itemsPerPage, currentData.length)}</span> of <span className="font-medium">{currentData.length}</span> results
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`px-4 py-2 text-sm font-medium rounded-md border ${currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`px-4 py-2 text-sm font-medium rounded-md border ${currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
