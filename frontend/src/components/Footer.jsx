import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import isteLogo from '/logo.png'; 

const Footer = () => {
    return (
        <footer className="bg-black text-white relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
                <div className="absolute top-20 right-20 w-24 h-24 border border-white transform rotate-45"></div>
                <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-20 h-20 border-2 border-white transform rotate-12"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white rounded-full opacity-30"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Logo and Description */}
                    <div className="lg:col-span-2 space-y-4 text-center md:text-left">
                        <div className="flex items-center space-x-3 justify-center md:justify-start">
                            {/* ISTE Logo */}
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
                                <img 
                                    src={isteLogo} 
                                    alt="ISTE Logo" 
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">ISTE MACE</h3>
                                <p className="text-gray-300 text-sm">Student Chapter</p>
                            </div>
                        </div>
                        
                        <p className="text-gray-300 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                            Indian Society for Technical Education Student Chapter at Mar Athanasius College of Engineering. 
                            Empowering students through technology, innovation, and continuous learning.
                        </p>

                        {/* Social Links */}
                        <div className="flex space-x-4 pt-2 justify-center md:justify-start">
                            <a 
                                href="#" 
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a 
                                href="#" 
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300"
                                aria-label="Twitter"
                            >
                                <Twitter size={18} />
                            </a>
                            <a 
                                href="#" 
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a 
                                href="#" 
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-300"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4 text-center md:text-left">
                        <h4 className="text-lg font-semibold">Contact Info</h4>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3 justify-center md:justify-start">
                                <MapPin size={16} className="mt-1 text-gray-400 flex-shrink-0" />
                                <div className="text-left">
                                    <p className="text-gray-300 text-sm">
                                        Mar Athanasius College of Engineering<br />
                                        Kothamangalam, Kerala 686666
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-3 justify-center md:justify-start">
                                <Mail size={16} className="text-gray-400 flex-shrink-0" />
                                <a 
                                    href="mailto:iste@mace.ac.in" 
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                                >
                                    iste@mace.ac.in
                                </a>
                            </div>
                            
                            <div className="flex items-center space-x-3 justify-center md:justify-start">
                                <Phone size={16} className="text-gray-400 flex-shrink-0" />
                                <a 
                                    href="tel:+914862732831" 
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                                >
                                    +91 486 273 2831
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-800 mt-12 pt-6">
                    <div className="flex justify-center">
                        <p className="text-gray-400 text-sm text-center">
                        &copy; {new Date().getFullYear()} ISTE MACE Student Chapter. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;