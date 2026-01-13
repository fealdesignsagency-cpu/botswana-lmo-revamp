import React from 'react';
import { Mail, Phone, MapPin, Printer, Globe, Send, ChevronRight } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Page Header (Matching the new Design System) */}
            <div className="bg-lmo-blue text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-blue-200 text-sm mb-2">
                        <span>Home</span>
                        <ChevronRight size={14} />
                        <span className="text-white font-semibold">Contact Us</span>
                    </div>
                    <h1 className="text-3xl font-bold">Contact Us</h1>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT: Contact Info Card (Replaces the dark banner in the screenshot) */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 text-white p-8 rounded-xl shadow-lg h-full">
                            <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4">Contact Details</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Physical Address</p>
                                        <p className="text-gray-300 leading-relaxed">Plot 60113, Block 7,<br />Gaborone</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Mail className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Post Address</p>
                                        <p className="text-gray-300 leading-relaxed">Private Bag BR 108,<br />Gaborone, Botswana</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Phone className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Telephone</p>
                                        <p className="text-gray-300">+267 393 0741</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Printer className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Fax</p>
                                        <p className="text-gray-300">+267 393 0740</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Mail className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Email</p>
                                        <a href="mailto:enquiries@botswanalmo.org.bw" className="text-gray-300 hover:text-white transition-colors">enquiries@botswanalmo.org.bw</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Globe className="text-blue-400 mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="font-semibold text-blue-100 text-sm uppercase tracking-wider mb-1">Website</p>
                                        <a href="http://www.botswanalmo.org.bw" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors">www.botswanalmo.org.bw</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Contact Form (Replica of the screenshot fields) */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Email Address *</label>
                                        <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                                    <textarea rows="6" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"></textarea>
                                </div>

                                {/* Visual Captcha Replica */}
                                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                                    <label className="block text-sm font-medium text-gray-700 mb-3">Security Check</label>
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                        {/* Fake Captcha Image */}
                                        <div className="select-none bg-white px-6 py-3 border border-gray-300 rounded-md text-2xl font-mono font-bold tracking-widest text-slate-600 italic line-through decoration-slate-300 decoration-2">
                                            9 a H G G
                                        </div>
                                        <div className="flex-1 w-full sm:w-auto">
                                            <input
                                                type="text"
                                                placeholder="Enter the code shown"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <button type="button" className="inline-flex items-center gap-2 bg-lmo-blue text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold shadow-sm hover:shadow-md">
                                        <Send size={18} />
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
export default ContactPage;