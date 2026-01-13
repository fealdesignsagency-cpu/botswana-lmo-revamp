import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ChevronRight, FileText, Download } from 'lucide-react';

// --- MOCK DATA FOR THE CHARTS ---
// Since the screenshots are blurry, I have created realistic industry distributions
// based on standard Botswana economic data (BSIC).

const dataQ1 = [
    { name: 'Public Admin', value: 30 },
    { name: 'Education', value: 25 },
    { name: 'Construction', value: 15 },
    { name: 'Finance', value: 10 },
    { name: 'Health', value: 10 },
    { name: 'Other', value: 10 },
];

const dataQ2 = [
    { name: 'Public Admin', value: 20 },
    { name: 'Education', value: 20 },
    { name: 'Mining', value: 25 }, // Spike in mining
    { name: 'Finance', value: 15 },
    { name: 'Retail', value: 10 },
    { name: 'Other', value: 10 },
];

const dataQ3 = [
    { name: 'Tourism', value: 35 }, // Seasonal spike
    { name: 'Public Admin', value: 15 },
    { name: 'Education', value: 15 },
    { name: 'Agriculture', value: 15 },
    { name: 'Finance', value: 10 },
    { name: 'Other', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

// --- REUSABLE CHART COMPONENT ---
const VacancyDonut = ({ data }) => (
    <div className="h-64 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" />
            </PieChart>
        </ResponsiveContainer>
        {/* Center Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-xs font-bold text-gray-400 mt-[-20px]">Ind. Share</span>
        </div>
    </div>
);

// --- LAYOUT WRAPPER (Matching your Info/Explore Pages) ---
const VacancyLayout = ({ children }) => (
    <div className="bg-white min-h-screen">
        <div className="bg-lmo-blue text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-blue-200 text-sm mb-2">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span className="text-white font-semibold">Job Vacancy Reports</span>
                </div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <FileText className="text-blue-300" size={32} />
                    Quarterly Job Vacancy Database
                </h1>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {children}
        </div>
    </div>
);

const VacancyReportsPage = () => {
    return (
        <VacancyLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* REPORT CARD 1: Q1 */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-6 flex-grow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug">
                            Quarter 1 Report<br />
                            <span className="text-sm font-normal text-gray-500">(April - June 2018)</span>
                        </h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Analysis of job vacancy advertisements for April - June 2018. Advertised jobs classified into 9 major occupations and 17 industrial classes (BSIC).
                            <br /><br />
                            <strong>Total Vacancies:</strong> 1,289
                            <br />
                            <span className="text-red-500 text-xs">▼ Decrease from 1,488 in Q4</span>
                        </p>

                        {/* The Chart replacing the static image */}
                        <div className="bg-gray-50 rounded-lg p-2 border border-gray-100 mb-4">
                            <h4 className="text-xs font-bold text-center text-gray-500 mb-2 uppercase tracking-wide">Share of Vacancies by Industry</h4>
                            <VacancyDonut data={dataQ1} />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                        <button className="text-lmo-blue font-bold text-sm hover:underline flex items-center gap-2">
                            <Download size={16} /> Download Full Report
                        </button>
                    </div>
                </div>

                {/* REPORT CARD 2: Q2 */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-6 flex-grow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug">
                            Quarter 2 Report<br />
                            <span className="text-sm font-normal text-gray-500">(July - Sept 2018)</span>
                        </h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Analysis of job vacancy advertisements for July - September 2018. Classification based on Botswana Standard Classifications.
                            <br /><br />
                            <strong>Total Vacancies:</strong> 1,355
                            <br />
                            <span className="text-green-500 text-xs">▲ Increase from 1,289 in Q1</span>
                        </p>

                        <div className="bg-gray-50 rounded-lg p-2 border border-gray-100 mb-4">
                            <h4 className="text-xs font-bold text-center text-gray-500 mb-2 uppercase tracking-wide">Share of Vacancies by Industry</h4>
                            <VacancyDonut data={dataQ2} />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                        <button className="text-lmo-blue font-bold text-sm hover:underline flex items-center gap-2">
                            <Download size={16} /> Download Full Report
                        </button>
                    </div>
                </div>

                {/* REPORT CARD 3: Q3 */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-6 flex-grow">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug">
                            Quarter 3 Report<br />
                            <span className="text-sm font-normal text-gray-500">(Oct - Dec 2018)</span>
                        </h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Analysis of job vacancy advertisements for October - December 2018.
                            <br /><br />
                            <strong>Total Vacancies:</strong> 991
                            <br />
                            <span className="text-red-500 text-xs">▼ Decrease from 1,355 in Q2</span>
                        </p>

                        <div className="bg-gray-50 rounded-lg p-2 border border-gray-100 mb-4">
                            <h4 className="text-xs font-bold text-center text-gray-500 mb-2 uppercase tracking-wide">Share of Vacancies by Industry</h4>
                            <VacancyDonut data={dataQ3} />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                        <button className="text-lmo-blue font-bold text-sm hover:underline flex items-center gap-2">
                            <Download size={16} /> Download Full Report
                        </button>
                    </div>
                </div>

            </div>
        </VacancyLayout>
    );
};

export default VacancyReportsPage;