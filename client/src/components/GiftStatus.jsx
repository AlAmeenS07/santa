import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, Clock, Truck, Gift } from 'lucide-react';

const GiftStatus = ({ status, onReveal, isGiftRevealed }) => {
    // Status can be: 'pending', 'moving', 'gifted'

    const getStatusContent = () => {
        switch (status) {
            case 'gifted':
                return {
                    icon: <Gift size={48} className="text-santa-red" />,
                    title: "Delivered!",
                    message: "Santa has dropped off your gift.",
                    color: "text-santa-green",
                    animation: { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 2 } }
                };
            case 'moving':
                return {
                    icon: <Truck size={48} className="text-santa-gold" />,
                    title: "On the Way",
                    message: "The sleigh is moving towards you!",
                    color: "text-santa-gold",
                    animation: { x: [-10, 10, -10], transition: { repeat: Infinity, duration: 3, ease: "linear" } }
                };
            default: // pending
                return {
                    icon: <Clock size={48} className="text-gray-400" />,
                    title: "Pending Review",
                    message: "The elves are checking your list.",
                    color: "text-gray-500",
                    animation: { opacity: [0.5, 1, 0.5], transition: { repeat: Infinity, duration: 2 } }
                };
        }
    };

    const content = getStatusContent();

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-santa-cream/30 rounded-xl border-2 border-dashed border-santa-gold/50">
            <h3 className="text-xl font-bold uppercase tracking-widest text-santa-dark mb-6">Status Tracker</h3>

            <div className="relative w-full max-w-lg mb-8 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-santa-red to-santa-gold"
                    initial={{ width: "0%" }}
                    animate={{
                        width: status === 'gifted' ? "100%" : status === 'moving' ? "60%" : "20%"
                    }}
                    transition={{ duration: 1 }}
                />
            </div>

            <motion.div
                animate={content.animation}
                className="mb-4"
            >
                {content.icon}
            </motion.div>

            <h2 className={`text-3xl font-christmas font-bold ${content.color} mb-2`}>
                {content.title}
            </h2>
            <p className="text-gray-600 mb-6 font-medium">
                {content.message}
            </p>

            {status === 'gifted' && !isGiftRevealed && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onReveal}
                    className="bg-santa-red text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-santa-darkRed transition-all flex items-center gap-2"
                >
                    <Gift size={20} />
                    Open My Gift
                </motion.button>
            )}
        </div>
    );
};

export default GiftStatus;
