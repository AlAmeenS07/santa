import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(name, email, password);
            navigate(ROUTES.DASHBOARD);
        } catch (err) {
            setError(err.toString());
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-xl border-t-8 border-santa-green">
            <h2 className="text-3xl font-bold text-center mb-6 text-santa-green">Join the Nice List</h2>
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}
            <form onSubmit={handleSubmit}>
                <Input
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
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
                <Button type="submit" variant="secondary" className="w-full mt-4">Sign Up</Button>
            </form>
            <p className="mt-4 text-center">
                Already have an account? <a href={ROUTES.LOGIN} className="text-santa-green font-bold hover:underline">Login</a>
            </p>
        </div>
    );
};

export default Signup;
