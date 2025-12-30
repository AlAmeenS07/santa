import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL, ROUTES } from '../utils/constants';
import { useAuth } from '../context/AuthContext';
import Button from '../components/UI/Button';
import { Gift, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import GiftStatus from '../components/GiftStatus';
import GiftReveal from '../components/GiftReveal';
import { GIFTS } from '../utils/gifts';


const Dashboard = () => {
    const [wish, setWish] = useState(null);
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [isRevealOpen, setIsRevealOpen] = useState(false);

    useEffect(() => {
        const fetchWishes = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get(`${API_BASE_URL}/wishes/my`, config);
                if (data.length > 0) {
                    setWish(data[0]);
                } else {
                    // Redirect to wish form if no wish exists
                    navigate(ROUTES.WISH_FORM);
                }
            } catch (error) {
                console.error('Error fetching wishes:', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchWishes();
        }
    }, [user, navigate]);

    const handleGiftSelected = async (gift) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`${API_BASE_URL}/wishes/${wish._id}/reveal`, { gift }, config);
            // Update local state to show persisted gift
            setWish(prev => ({ ...prev, gift }));
        } catch (error) {
            console.error("Failed to save gift", error);
        }
    };

    if (loading) return <div className="text-center mt-20 text-3xl font-christmas text-santa-red animate-pulse">Loading North Pole Magic...</div>;

    return (
        <div className="max-w-5xl mx-auto mt-12 relative z-10 px-4">

            {wish ? (
                <>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-3xl shadow-2xl border-4 border-santa-gold/30 overflow-hidden relative"
                    >
                        {/* Decorative Corner Ribbons */}
                        <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden z-10">
                            <div className="bg-santa-gold text-white font-bold text-center py-1 right-[-40px] top-[30px] w-[170px] transform rotate-45 border-dashed border-white border-2 shadow-lg">
                                Nice List
                            </div>
                        </div>

                        <div className="bg-santa-red p-8 text-center bg-cover bg-center" style={{ backgroundImage: "url('/assets/header-bg.png')" }}>
                            <div className="bg-santa-darkRed/80 p-4 rounded-xl inline-block backdrop-blur-sm">
                                <h2 className="text-4xl md:text-5xl font-christmas text-santa-gold drop-shadow-md">Your Wish is Recorded!</h2>
                            </div>
                        </div>

                        <div className="p-8 md:p-12">
                            <div className="mb-12 text-center">
                                <h3 className="text-3xl font-bold mb-4 text-santa-dark">{wish.title}</h3>
                                <div className="inline-block relative max-w-2xl mx-auto">
                                    <Sparkles className="absolute -top-6 -left-8 text-santa-gold w-8 h-8 animate-pulse" />
                                    <p className="text-xl text-gray-600 italic px-8 py-4 bg-gray-50 rounded-xl border border-gray-100">
                                        "{wish.description}"
                                    </p>
                                    <Sparkles className="absolute -bottom-6 -right-8 text-santa-gold w-8 h-8 animate-pulse" />
                                </div>
                            </div>

                            <GiftStatus
                                status={wish.status}
                                onReveal={() => setIsRevealOpen(true)}
                                isGiftRevealed={!!wish.gift}
                            />

                            {/* Persistent Gift View */}
                            {wish.gift && (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="mt-12 p-8 bg-gradient-to-br from-santa-cream/50 to-white rounded-2xl border-2 border-santa-gold shadow-inner text-center relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-santa-red via-santa-gold to-santa-green"></div>
                                    <h3 className="text-3xl font-christmas text-santa-red mb-6">🎁 Your Gift from Santa 🎁</h3>
                                    <div className="flex flex-col items-center">
                                        <div className="text-8xl mb-4 filter drop-shadow-2xl animate-float">{wish.gift.image}</div>
                                        <div className="text-2xl font-bold text-santa-dark mb-2">{wish.gift.name}</div>
                                        <p className="text-gray-600 max-w-md mx-auto">{wish.gift.description}</p>
                                    </div>
                                    <div className="mt-6 inline-block px-4 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold uppercase tracking-wider">
                                        ✨ Officially Delivered to {user.name} ✨
                                    </div>
                                </motion.div>
                            )}

                            {/* Santa's Message Board */}
                            <div className="mt-16 grid md:grid-cols-2 gap-8">
                                <div className="bg-santa-red/5 p-6 rounded-xl border border-santa-red/10">
                                    <h4 className="text-xl font-christmas text-santa-red mb-4 flex items-center gap-2">
                                        <span className="text-2xl">🎅</span> Message from Santa
                                    </h4>
                                    <p className="text-gray-700 italic leading-relaxed">
                                        "Ho Ho Ho, {user.name}! The elves have been working very hard on your special gift.
                                        {wish.status === 'gifted'
                                            ? " I hope you love what we brought you! Remember to be kind all year round!"
                                            : " We checked the list twice, and you are definitely on the Nice List this year. Hang tight, magic is coming!"}
                                    </p>
                                </div>
                                <div className="bg-santa-green/5 p-6 rounded-xl border border-santa-green/10">
                                    <h4 className="text-xl font-christmas text-santa-green mb-4 flex items-center gap-2">
                                        <span className="text-2xl">🦌</span> Reindeer Status
                                    </h4>
                                    <p className="text-gray-700 italic leading-relaxed">
                                        Rudolph and the team are fueling up on magical carrots. The weather looks perfect for a flight tonight.
                                        Keep an eye on the sky!
                                    </p>
                                </div>
                            </div>

                            {/* Gift Gallery Preview */}
                            {!wish.gift && (
                                <div className="mt-16 pt-10 border-t border-gray-100">
                                    <h4 className="text-center text-2xl font-christmas text-gray-400 mb-8">Sneak Peek from Santa's Workshop</h4>
                                    <div className="flex flex-wrap justify-center gap-4 opacity-60 hover:opacity-100 transition-opacity duration-500">
                                        {GIFTS.slice(0, 5).map((g, i) => (
                                            <div key={i} className="text-3xl grayscale hover:grayscale-0 transition-all cursor-help" title={g.name}>
                                                {g.image}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </motion.div>

                    <GiftReveal
                        isOpen={isRevealOpen}
                        onClose={() => setIsRevealOpen(false)}
                        onGiftSelected={handleGiftSelected}
                    />
                </>
            ) : (
                <div className="text-center py-24">
                    {/* Empty state is less likely now due to redirect, but keeping as fallback */}
                    <div className="inline-block bg-white p-6 rounded-full shadow-2xl mb-8 animate-bounce">
                        <Gift size={64} className="text-santa-red" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
