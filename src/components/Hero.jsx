import React from 'react';

const Hero = () => {
    return (
        <div className="relative bg-lmo-dark text-white">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-blue-900/80 z-0"></div>
            <div
                className="absolute inset-0 bg-cover bg-center z-[-1]"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000')" }}
            >
                {/* You can replace this URL with one of their actual banner images later */}
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="max-w-2xl">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
                        Botswana Labour Market Observatory
                    </h1>
                    <p className="text-xl text-blue-100 mb-8">
                        Your gateway to labour market insights, job trends, and career opportunities in Botswana.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-8 py-3 bg-white text-blue-900 font-bold rounded-lg hover:bg-gray-100 transition shadow-lg">
                            Register as Job Seeker
                        </button>
                        <button className="px-8 py-3 bg-blue-600 border border-blue-500 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                            View Latest Statistics
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;