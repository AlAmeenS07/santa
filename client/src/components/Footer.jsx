import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-santa-green text-santa-cream mt-auto py-6">
            <div className="container mx-auto px-4 text-center">
                <p className="font-christmas text-xl">&copy; {new Date().getFullYear()} Santa's Workshop. Making dreams come true!</p>
                <p className="text-sm opacity-80 mt-2">North Pole, Arctic Circle</p>
            </div>
        </footer>
    );
};

export default Footer;
