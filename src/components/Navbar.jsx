import { useState } from 'react';

export default function Navbar() {
    const [isMoreOpen, setIsMoreOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 backdrop-blur-sm z-50 border-b" style={{ backgroundColor: 'rgba(251, 251, 251, 0.9)', borderColor: '#E8E8E8' }}>
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="text-xl font-semibold italic">
                        Logo
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#home" className="text-gray-700 hover:text-gray-900 transition-colors">
                            Home
                        </a>
                        <a href="#portfolio" className="text-gray-700 hover:text-gray-900 transition-colors">
                            Portfolio
                        </a>
                        <a href="#blog" className="text-gray-700 hover:text-gray-900 transition-colors">
                            Blog
                        </a>

                        {/* More Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsMoreOpen(!isMoreOpen)}
                                className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1"
                            >
                                More
                                <svg
                                    className={`w-4 h-4 transition-transform ${isMoreOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {isMoreOpen && (
                                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[150px] border border-gray-100">
                                    <a href="#about" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                                        About
                                    </a>
                                    <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                                        Contact
                                    </a>
                                </div>
                            )}
                        </div>

                        <a href="#light" className="text-gray-700 hover:text-gray-900 transition-colors">
                            Light
                        </a>

                        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium">
                            Dark
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-gray-700">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
