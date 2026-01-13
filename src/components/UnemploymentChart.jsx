import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data - In the real app, we could fetch this or just hardcode the latest stats
const data = [
    { year: '2019', rate: 20.1 },
    { year: '2020', rate: 23.3 },
    { year: '2021', rate: 26.0 },
    { year: '2022', rate: 25.4 },
    { year: '2023', rate: 24.5 }, // Hypothetical data
];

const UnemploymentChart = () => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800">Unemployment Rate Trends</h3>
                <p className="text-sm text-gray-500">Quarterly statistics (2019 - 2023)</p>
            </div>

            {/* This container makes the chart responsive automatically */}
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="year" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <Tooltip />
                        <Area
                            type="monotone"
                            dataKey="rate"
                            stroke="#2563eb"
                            fillOpacity={1}
                            fill="url(#colorRate)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default UnemploymentChart;