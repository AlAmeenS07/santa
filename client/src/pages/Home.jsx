import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import Button from '../components/UI/Button';
import { Star, Gift, ChevronRight, Sparkles, Mail, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <div className="relative h-[600px] w-full bg-gray-900 rounded-b-[3rem] overflow-hidden shadow-2xl mb-20">
                <img
                    src="/hero.png"
                    alt="Santa in Workshop"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-6xl md:text-8xl font-christmas text-white mb-6 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                            Make a Wish, <span className="text-santa-gold">Get a Gift</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
                            Welcome to the North Pole's official digital portal.
                            Connect directly with Santa's workshop and let the magic of Christmas bring your dreams to life.
                        </p>

                        <Link to={ROUTES.WISH_FORM}>
                            <Button className="text-xl md:text-2xl px-12 py-5 shadow-[0_0_20px_rgba(212,36,38,0.5)] hover:shadow-[0_0_30px_rgba(212,36,38,0.8)] border-4 border-white transform hover:-translate-y-1 transition-all duration-300">
                                <span className="flex items-center gap-3">
                                    <Sparkles className="animate-pulse" /> Write to Santa Now
                                </span>
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Introduction / Message Section */}
            <div className="container mx-auto px-4 mb-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <h2 className="text-5xl font-christmas text-santa-red mb-8">A Message from the North Pole</h2>
                    <p className="text-xl text-gray-600 leading-loose mb-12">
                        My dear children, the elves and I have been very busy this year preparing something special.
                        We've built this magical website just for you! No matter where you are in the world,
                        your wishes fly instantly to my desk. Remember, the spirit of Christmas is about kindness,
                        sharing, and believing in magic.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { icon: Mail, title: "1. Send Your Wish", desc: "Write a detailed letter to Santa explaining exactly what you hope for this year.", color: "text-blue-500" },
                        { icon: Heart, title: "2. Santa Reviews", desc: "Santa reads every single wish personally with help from his head elves.", color: "text-red-500" },
                        { icon: Gift, title: "3. Magic Delivers", desc: "If you've been nice, watch as the status changes and magic arrives!", color: "text-green-500" }
                    ].map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow text-center group"
                        >
                            <div className={`inline-block p-4 rounded-full bg-gray-50 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <step.icon size={40} className={step.color} />
                            </div>
                            <h3 className="text-3xl font-christmas text-gray-800 mb-4">{step.title}</h3>
                            <p className="text-gray-600">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Feature Section with Image */}
            <div className="bg-santa-red text-white py-24 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/snow.png')]"></div>

                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <img
                            src="/gifts.png"
                            alt="Santa Giving Gifts"
                            className="rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.3)] border-8 border-white/20 rotate-2 hover:rotate-0 transition-transform duration-500"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 text-left"
                    >
                        <h2 className="text-5xl font-christmas mb-6 leading-tight">Spreading Joy <br /> Around the World</h2>
                        <p className="text-xl text-white/90 mb-8 leading-relaxed">
                            Every gift we create is wrapped with love and sprinkled with a little bit of North Pole dust.
                            When you make a wish here, you become part of our great big family of believers.
                            Ready to join the fun?
                        </p>

                    </motion.div>
                </div>
            </div>

            {/* Footer Call to Action */}
            <div className="py-20 text-center bg-santa-cream">
                <h2 className="text-4xl font-christmas text-santa-dark mb-8">Don't wait! Christmas is coming soon.</h2>
                <Link to={ROUTES.WISH_FORM}>
                    <Button variant="primary" className="text-xl px-12 py-4 shadow-xl">
                        Start Your Wish List
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Home;
