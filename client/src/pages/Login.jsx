import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const userData = await login(email, password);
            if (userData.role === 'admin') {
                navigate(ROUTES.ADMIN);
            } else {
                navigate(ROUTES.DASHBOARD);
            }
        } catch (err) {
            setError(err.toString());
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-xl border-t-8 border-santa-red">
            <h2 className="text-3xl font-bold text-center mb-6 text-santa-red">Santa Login</h2>
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}
            <form onSubmit={handleSubmit}>
                <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Input
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <Button type="submit" className="w-full mt-4">Login</Button>
            </form>
            <p className="mt-4 text-center">
                Don't have an account? <a href={ROUTES.SIGNUP} className="text-santa-red font-bold hover:underline">Sign Up</a>
            </p>
        </div>
    );
};

export default Login;
