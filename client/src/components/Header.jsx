import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';
import Button from './UI/Button';
import { Gift, User } from 'lucide-react';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN);
    };

    return (
        <header className="relative bg-santa-darkRed text-white shadow-xl z-50 overflow-hidden">
            {/* Background Image Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: 'url(/assets/header-bg.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />

            <div className="container mx-auto px-4 py-6 flex justify-between items-center relative z-10">
                <Link to={ROUTES.HOME} className="flex items-center space-x-3 group">
                    <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-all duration-300">
                        <Gift size={32} className="text-santa-gold" />
                    </div>
                    <span className="text-3xl font-christmas font-bold tracking-wider group-hover:text-santa-gold transition-colors shadow-sm">
                        Santa's Wish List
                    </span>
                </Link>

                <nav className="flex items-center space-x-6">
                    {user ? (
                        <>
                            <div className="flex items-center gap-2 group cursor-pointer bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-all">
                                <div className="bg-santa-gold p-1 rounded-full">
                                    <User size={16} className="text-santa-red" />
                                </div>
                                <span className="font-sans font-bold text-white text-sm">{user.name}</span>
                            </div>

                            {user.role === 'admin' ? (
                                <Link to={ROUTES.ADMIN} className="hover:text-santa-gold transition-colors font-semibold uppercase tracking-wide text-xs">Admin Panel</Link>
                            ) : (
                                <Link to={ROUTES.DASHBOARD} className="hover:text-santa-gold transition-colors font-semibold uppercase tracking-wide text-xs hidden md:inline">My Wish</Link>
                            )}
                            <button onClick={handleLogout} className="text-santa-cream hover:text-white transition-colors text-sm font-medium">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to={ROUTES.LOGIN} className="hover:text-santa-gold transition-colors font-semibold uppercase tracking-wide text-sm">Login</Link>
                            <Link to={ROUTES.SIGNUP}>
                                <Button variant="gold" className="px-6 py-2 text-sm font-bold shadow-lg hover:shadow-gold/50">Sign Up</Button>
                            </Link>
                        </>
                    )}
                </nav>
            </div>

            {/* Decorative Gold Line */}
            <div className="h-1 bg-gradient-to-r from-transparent via-santa-gold to-transparent opacity-50 absolute bottom-0 w-full" />
        </header>
    );
};

export default Header;
