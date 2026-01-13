import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MapPin } from 'lucide-react';

// 1. Accept onNavigate as a prop
const Footer = ({ onNavigate }) => {
    return (
        <footer className="bg-black text-slate-300 pt-16 pb-8 text-sm font-sans relative z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand & Contact */}
                    <div className="space-y-4">
                        <h3 className="text-white text-lg font-bold">Botswana LMO</h3>
                        <p className="text-slate-400 leading-relaxed">
                            The official Labour Market Observatory for Botswana. Connecting talent with opportunity through data-driven insights.
                        </p>
                        <div className="pt-4 space-y-2">
                            <div className="flex items-center gap-3">
                                <MapPin size={16} className="text-lmo-blue" />
                                <span>Gaborone, Botswana</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={16} className="text-lmo-blue" />
                                <span>contact@lmo.gov.bw</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Key Services - WIRED UP NOW */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Our Services</h4>
                        <ul className="space-y-4">
                            <li>
                                <button
                                    onClick={() => onNavigate('exchange')}
                                    className="text-left hover:text-white hover:underline decoration-lmo-blue underline-offset-4 transition"
                                >
                                    Labour Exchange
                                </button>
                                <p className="text-xs text-slate-500 mt-1">
                                    Post vacancies and apply for jobs online free of charge.
                                </p>
                            </li>
                            <li>
                                <button
                                    onClick={() => onNavigate('lmis')}
                                    className="text-left hover:text-white hover:underline decoration-lmo-blue underline-offset-4 transition"
                                >
                                    About LMIS
                                </button>
                                <p className="text-xs text-slate-500 mt-1">
                                    Learn about the Labour Market Information System policy.
                                </p>
                            </li>
                            <li>
                                {/* THIS IS THE LINK WE MOVED FROM NAVBAR */}
                                <button
                                    onClick={() => onNavigate('vacancy-reports')}
                                    className="text-left hover:text-white hover:underline decoration-lmo-blue underline-offset-4 transition"
                                >
                                    Job Vacancy Reports
                                </button>
                                <p className="text-xs text-slate-500 mt-1">
                                    Download the latest reports on job vacancies in Botswana.
                                </p>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Quick Links & News */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Updates & News</h4>
                        <ul className="space-y-3">
                            <li>
                                <button onClick={() => onNavigate('labour-news')} className="block group text-left">
                                    <span className="block text-white group-hover:text-lmo-blue transition">Labour Days Event</span>
                                    <span className="text-xs text-slate-500">Archived: 06/02/2019</span>
                                </button>
                            </li>
                            <li>
                                <button onClick={() => onNavigate('reports')} className="block group text-left">
                                    <span className="block text-white group-hover:text-lmo-blue transition">Quarterly Report Q1</span>
                                    <span className="text-xs text-slate-500">Latest Release</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => onNavigate('labour-news')}
                                    className="block text-lmo-blue hover:text-white transition mt-4"
                                >
                                    View Media Hub &rarr;
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Logos / Partners */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Powered By</h4>
                        <div className="grid grid-cols-3 gap-4 bg-white/5 p-4 rounded-lg">
                            <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px]">Gov</div>
                            <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px]">HRDC</div>
                            <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px]">Stats</div>
                        </div>
                        <div className="flex gap-4 mt-8">
                            <Facebook size={20} className="hover:text-white cursor-pointer transition text-slate-400" />
                            <Twitter size={20} className="hover:text-white cursor-pointer transition text-slate-400" />
                            <Linkedin size={20} className="hover:text-white cursor-pointer transition text-slate-400" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; 2025 Botswana Labour Market Observatory. All rights reserved.</p>
                    <div className="flex gap-6">
                        <button className="hover:text-white transition">Privacy Policy</button>
                        <button className="hover:text-white transition">Terms of Use</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;