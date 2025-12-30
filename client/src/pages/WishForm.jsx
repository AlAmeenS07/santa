import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL, ROUTES } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { motion } from 'framer-motion';

const WishForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    // Check if user already has a wish, if so, redirect
    useEffect(() => {
        const checkExistingWish = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get(`${API_BASE_URL}/wishes/my`, config);
                if (data.length > 0) {
                    navigate(ROUTES.DASHBOARD);
                }
            } catch (err) {
                console.error("Error checking wish status", err);
            }
        };

        if (user) {
            checkExistingWish();
        }
    }, [user, navigate]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post(
                `${API_BASE_URL}/wishes`,
                { title, description },
                config
            );

            navigate(ROUTES.DASHBOARD);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-12 relative z-10 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl overflow-hidden border border-white/50"
            >
                {/* Decorative Header */}
                <div className="bg-santa-red p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/assets/header-bg.png')] opacity-20 bg-cover bg-center"></div>
                    <h2 className="text-5xl font-christmas text-santa-gold mb-2 relative z-10 drop-shadow-md">Make a Wish</h2>
                    <p className="text-santa-cream relative z-10 font-medium text-lg">Tell Santa exactly what you want! Be descriptive.</p>
                </div>

                <div className="p-10">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-8 text-center shadow-sm flex items-center justify-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <Input
                            label="What is your wish? (e.g., A red bicycle)"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            placeholder="My specialized wish..."
                            className="bg-gray-50 border-gray-200 focus:bg-white"
                        />

                        <div>
                            <label className="block text-gray-700 font-bold mb-2 uppercase tracking-wide text-xs">Description / Details</label>
                            <textarea
                                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santa-red focus:border-transparent h-40 resize-none transition-all"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                placeholder="Dear Santa, I would love..."
                            ></textarea>
                            <p className="text-xs text-gray-400 mt-2 text-right">Be specific for the elves!</p>
                        </div>

                        <Button type="submit" variant="primary" className="w-full py-5 text-xl font-bold font-christmas tracking-widest shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all" disabled={isLoading}>
                            {isLoading ? 'Sending to North Pole...' : '✨ SEND TO SANTA ✨'}
                        </Button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default WishForm;
