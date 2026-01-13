import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';

const StatsBanner = () => {
    const stats = [
        {
            label: "Unemployment Rate",
            value: "27.6%",
            sub: "Q1 2024",
            icon: <Users className="text-red-500" />,
            trend: "high"
        },
        {
            label: "Inflation Rate",
            value: "1.9%",
            sub: "May 2025",
            icon: <TrendingDown className="text-green-500" />,
            trend: "low"
        },
        {
            label: "Avg. Formal Earnings",
            value: "P7,493",
            sub: "Q1 2024",
            icon: <DollarSign className="text-blue-500" />,
            trend: "neutral"
        },
        {
            label: "Literacy Rate",
            value: "88.6%",
            sub: "Ages 15-65",
            icon: <TrendingUp className="text-purple-500" />,
            trend: "positive"
        },
        {
            label: "National Poverty",
            value: "16.3%",
            sub: "2015/16 Survey",
            icon: <TrendingUp className="text-purple-500" />,
            trend: "positive"
        },
    ];

    return (
        <div className="bg-white border-y border-gray-200 py-8 relative z-20 -mt-8 mx-4 rounded-xl shadow-xl max-w-7xl lg:mx-auto">
            {/* FIX: Changed lg:grid-cols-4 to lg:grid-cols-5 to fit all 5 items.
               FIX: Changed divider logic to lg:divide-x so lines only show on full desktop width.
            */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 px-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center text-center pt-4 lg:pt-0">
                        <div className="mb-2 p-3 bg-gray-50 rounded-full shadow-sm">
                            {stat.icon}
                        </div>
                        <span className="text-2xl lg:text-3xl font-extrabold text-gray-900">{stat.value}</span>
                        <span className="text-xs lg:text-sm font-bold text-gray-600 uppercase tracking-wide mt-1">{stat.label}</span>
                        <span className="text-xs text-gray-400 mt-1">{stat.sub}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StatsBanner;