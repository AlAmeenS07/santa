import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Gift } from 'lucide-react';
import Button from './UI/Button';

import { GIFTS } from '../utils/gifts';

const GiftReveal = ({ isOpen, onClose, onGiftSelected }) => {
    const [step, setStep] = useState('closed'); // closed, shaking, open
    const [gift, setGift] = useState(null);

    const handleReveal = () => {
        if (step !== 'closed') return;
        setStep('shaking');

        // Pick random gift
        const randomGift = GIFTS[Math.floor(Math.random() * GIFTS.length)];

        // Notify parent immediately so it can start saving
        // Parent will trigger the 'open' state via props or we manage state locally while saving
        // For now, let's keep local state but notify parent

        setTimeout(() => {
            setStep('open');
            setGift(randomGift);
            if (onGiftSelected) {
                onGiftSelected(randomGift);
            }
        }, 2000);
    };

    const handleClose = () => {
        setStep('closed');
        setGift(null);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-santa-scrim backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    <motion.div
                        className="bg-white rounded-2xl p-8 max-w-md w-full relative z-10 text-center shadow-2xl border-4 border-santa-gold overflow-hidden"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-santa-red transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="mb-6">
                            <h2 className="text-3xl font-christmas text-santa-red font-bold">
                                {step === 'open' ? 'Merry Christmas!' : 'A Gift from Santa!'}
                            </h2>
                            <p className="text-gray-600 mt-2">
                                {step === 'open' ? 'You have been very good this year.' : 'Tap the box to see what you got!'}
                            </p>
                        </div>

                        <div className="flex justify-center items-center h-64 relative cursor-pointer" onClick={handleReveal}>
                            <AnimatePresence mode="wait">
                                {step === 'open' && gift ? (
                                    <motion.div
                                        key="gift"
                                        initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
                                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                        transition={{ type: "spring", bounce: 0.5 }}
                                        className="text-center"
                                    >
                                        <div className="text-9xl mb-4 filter drop-shadow-xl">{gift.image}</div>
                                        <h3 className="text-2xl font-bold text-santa-dark">{gift.name}</h3>
                                        <p className="text-santa-green font-medium">{gift.description}</p>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="box"
                                        animate={step === 'shaking' ? {
                                            x: [-5, 5, -5, 5, 0],
                                            rotate: [-5, 5, -5, 5, 0],
                                        } : {}}
                                        transition={{ duration: 0.5, repeat: step === 'shaking' ? Infinity : 0 }}
                                        whileHover={{ scale: 1.05 }}
                                        className="relative"
                                    >
                                        <img
                                            src="/assets/gift-box.png"
                                            alt="Magic Gift Box"
                                            className="w-48 h-48 object-contain drop-shadow-2xl"
                                        />
                                        {step === 'shaking' && (
                                            <motion.div
                                                className="absolute inset-0 flex items-center justify-center"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                            >
                                                <Sparkles className="text-santa-gold w-64 h-64 animate-spin-slow opacity-50" />
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="mt-8">
                            {step === 'open' ? (
                                <Button onClick={handleClose} variant="primary" className="w-full">
                                    Awesome!
                                </Button>
                            ) : (
                                <p className="text-sm text-gray-400 italic">
                                    {step === 'shaking' ? 'Unwrapping magic...' : 'Click the box to open'}
                                </p>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default GiftReveal;
