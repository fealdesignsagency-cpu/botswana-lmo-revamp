import React, { useState } from 'react';
import { Menu, X, User, Search, ChevronDown } from 'lucide-react';

const Navbar = ({ onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#', action: () => onNavigate('home') },
        {
            name: 'About LMO',
            href: '#',
            submenu: [
                { name: 'Roles and Functions', id: 'roles', href: '#' },
                { name: 'About LMIS', id: 'lmis', href: '#' },
                { name: 'Labour Exchange', id: 'exchange', href: '#' },
                { name: 'Benefits', id: 'benefits', href: '#' },
            ]
        },
        {
            name: 'Explore',
            href: '#',
            submenu: [
                { name: 'Key Indicators', id: 'key-indicators', href: '#' },
                { name: 'Economic Statistics', id: 'economic-stats', href: '#' },
                { name: 'Education Statistics', id: 'education-stats', href: '#' },
                { name: 'Labour Statistics', id: 'labour-stats', href: '#' },
                { name: 'Social Welfare Statistics', id: 'social-stats', href: '#' },
            ]
        },
        {
            name: 'Media Hub',
            href: '#',
            submenu: [
                { name: 'Labor News', id: 'labour-news', href: '#' },
                { name: 'Documents Center', id: 'documents', href: '#' },
                { name: 'Reports', id: 'reports', href: '#' },
                { name: 'Policy Documents', id: 'policies', href: '#' },
                { name: 'Legislative Documents', id: 'legislative', href: '#' },
                { name: 'Budget Speech Documents', id: 'budget', href: '#' },
                { name: 'Glossary', id: 'glossary', href: '#' },
            ]
        },
        // --- UPDATED LINK BELOW ---
        {
            name: 'Contact Us',
            href: '#',
            action: () => onNavigate('contact')
        },
    ];

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">

                    {/* Logo Section */}
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-lmo-blue">Botswana</span>
                            <span className="text-xs text-gray-500 tracking-wider">Labour Market Observatory</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-1">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                <button
                                    onClick={link.action ? link.action : undefined}
                                    className={`flex items-center gap-1 text-gray-700 hover:text-lmo-blue font-medium transition px-3 py-4 rounded-md text-sm ${link.submenu ? 'cursor-default' : 'cursor-pointer'}`}
                                >
                                    {link.name}
                                    {link.submenu && <ChevronDown size={14} className="mt-0.5 group-hover:rotate-180 transition-transform duration-200" />}
                                </button>

                                {link.submenu && (
                                    <div className="absolute left-0 mt-0 w-64 bg-white border border-gray-100 shadow-xl rounded-md overflow-hidden transform opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top-left invisible group-hover:visible z-50">
                                        <div className="py-2">
                                            {link.submenu.map((subItem) => (
                                                <button
                                                    key={subItem.name}
                                                    onClick={() => subItem.id && onNavigate(subItem.id)}
                                                    className="block w-full text-left px-4 py-3 text-sm text-gray-600 hover:bg-lmo-blue hover:text-white transition-colors"
                                                >
                                                    {subItem.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Desktop Right Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="relative">
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                            <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-lmo-blue w-40 lg:w-64 transition-all" />
                        </div>
                        <button
                            onClick={() => onNavigate('register')}
                            className="flex items-center gap-2 bg-lmo-blue text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-md hover:shadow-lg"
                        >
                            <User size={18} />
                            <span>Login / Register</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-lmo-blue focus:outline-none p-2">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen bg-opacity-95 backdrop-blur-sm overflow-y-auto pb-20">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                <div
                                    className="block px-3 py-3 rounded-md text-base font-bold text-gray-800 border-b border-gray-50"
                                    onClick={() => {
                                        if (link.action) { link.action(); setIsOpen(false); }
                                    }}
                                >
                                    {link.name}
                                </div>
                                {link.submenu && (
                                    <div className="pl-4 space-y-1 mt-1 mb-2">
                                        {link.submenu.map((sub) => (
                                            <button
                                                key={sub.name}
                                                onClick={() => {
                                                    if (sub.id) onNavigate(sub.id);
                                                    setIsOpen(false);
                                                }}
                                                className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-lmo-blue hover:bg-blue-50"
                                            >
                                                {sub.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="border-t border-gray-100 my-4 pt-4">
                            <button
                                onClick={() => { onNavigate('register'); setIsOpen(false); }}
                                className="w-full flex justify-center items-center gap-2 bg-lmo-blue text-white px-5 py-3 rounded-lg font-bold shadow-md"
                            >
                                <User size={18} />
                                <span>Login / Register</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;