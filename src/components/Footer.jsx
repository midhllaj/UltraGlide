import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#050505] border-t border-accent pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                {/* Brand Section */}
                <div className="flex flex-col gap-6">
                    <Link to="/" className="flex items-center gap-3 group">
                        <img
                            src="/assets/logo_ultra.png"
                            alt="UltraGlide Logo"
                            className="h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300 transform origin-left drop-shadow-lg"
                        />
                    </Link>
                    <p className="text-gray-400 font-sans text-sm leading-relaxed">
                        Unleash frictionless power. Premium automotive lubricants engineered for high performance and precision in motion.
                    </p>
                    <div className="flex gap-4 mt-2">
                        <a href="#" className="w-10 h-10 rounded-full border border-accent flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary transition-all duration-300">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-accent flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary transition-all duration-300">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full border border-accent flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary transition-all duration-300">
                            <Twitter size={18} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="flex flex-col gap-6">
                    <h4 className="text-white font-display font-semibold tracking-widest uppercase">Quick Links</h4>
                    <ul className="flex flex-col gap-3">
                        {['Home', 'Products', 'About', 'Contact'].map((link) => (
                            <li key={link}>
                                <Link to={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`} className="text-gray-400 hover:text-secondary text-sm font-sans uppercase tracking-wider transition-colors">
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Products */}
                <div className="flex flex-col gap-6">
                    <h4 className="text-white font-display font-semibold tracking-widest uppercase">Our Products</h4>
                    <ul className="flex flex-col gap-3">
                        {[
                            'Chain Lube (150ml/500ml)',
                            'Chain Cleaner (500ml)',
                            'Throttle Body Cleaner',
                            'Rust Off'
                        ].map((product) => (
                            <li key={product}>
                                <Link to="/products" className="text-gray-400 hover:text-secondary text-sm font-sans transition-colors">
                                    {product}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact info */}
                <div className="flex flex-col gap-6">
                    <h4 className="text-white font-display font-semibold tracking-widest uppercase">Contact Us</h4>
                    <ul className="flex flex-col gap-4">
                        <li className="flex gap-3 text-gray-400 items-start">
                            <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                            <span className="text-sm font-sans leading-relaxed">
                                Alappat Arcade, P.O. Edathum,<br />
                                Thrissur, Kerala 680568
                            </span>
                        </li>
                        <li className="flex gap-3 text-gray-400 items-center">
                            <Phone size={18} className="text-secondary shrink-0" />
                            <div className="flex flex-col text-sm font-sans">
                                <span>+91 94468 70535</span>
                                <span>+91 99644 43444, 88911 73511</span>
                            </div>
                        </li>
                        <li className="flex gap-3 text-gray-400 items-center">
                            <Mail size={18} className="text-secondary shrink-0" />
                            <a href="mailto:trinitymotorsedm@gmail.com" className="text-sm font-sans hover:text-secondary transition-colors">
                                trinitymotorsedm@gmail.com
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-accent pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-500 text-xs font-sans tracking-wider uppercase text-center md:text-left">
                    &copy; {new Date().getFullYear()} UltraGlide Lubricants. All rights reserved.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="text-gray-500 hover:text-secondary text-xs uppercase tracking-wider transition-colors">Privacy Policy</a>
                    <a href="#" className="text-gray-500 hover:text-secondary text-xs uppercase tracking-wider transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
