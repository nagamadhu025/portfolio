import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black/80 backdrop-blur-md py-8 border-t border-white/10">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <p className="flex items-center justify-center gap-2 mb-2">
                    Made with <Heart className="text-red-500 fill-current" size={16} /> by Nagamadhu S
                </p>
                <p className="text-sm">© {new Date().getFullYear()} All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
