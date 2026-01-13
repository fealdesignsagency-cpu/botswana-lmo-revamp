import React from 'react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, AreaChart, Area
} from 'recharts';
import { ChevronRight, Activity, TrendingUp, GraduationCap, Briefcase, HeartHandshake } from 'lucide-react';

// --- DATASETS ---

const inflationData = [
    { year: '2016', rate: 2.8 },
    { year: '2017', rate: 3.3 },
    { year: '2018', rate: 3.2 },
    { year: '2019', rate: 2.8 },
    { year: '2020', rate: 1.9 },
    { year: '2021', rate: 8.7 },
    { year: '2022', rate: 12.2 },
];

const gdpData = [
    { quarter: 'Q1 2019', growth: 4.3 },
    { quarter: 'Q2 2019', growth: 3.8 },
    { quarter: 'Q3 2019', growth: 3.1 },
    { quarter: 'Q4 2019', growth: 2.5 },
    { quarter: 'Q1 2020', growth: 2.7 },
    { quarter: 'Q2 2020', growth: -24.0 },
    { quarter: 'Q3 2020', growth: -6.0 },
    { quarter: 'Q4 2020', growth: -1.2 },
    { quarter: 'Q1 2021', growth: 0.8 },
];

const educationData = [
    { year: '2011', enrolment: 14.5 },
    { year: '2013', enrolment: 16.2 },
    { year: '2015', enrolment: 18.1 },
    { year: '2017', enrolment: 19.5 },
    { year: '2019', enrolment: 20.4 },
    { year: '2021', enrolment: 21.0 },
];

const unemploymentTrendData = [
    { year: '2001', rate: 19.5 },
    { year: '2004', rate: 24.6 },
    { year: '2008', rate: 26.2 },
    { year: '2011', rate: 20.0 },
    { year: '2016', rate: 17.6 },
    { year: '2022', rate: 25.4 },
];

const povertyData = [
    { period: '2002/03', rate: 30.6 },
    { period: '2009/10', rate: 19.3 },
    { period: '2015/16', rate: 16.3 },
];


// --- SHARED LAYOUT COMPONENTS ---

// Updated Layout to match InfoPages exactly
const ExplorePageLayout = ({ title, parent = "Explore", icon: Icon, children }) => (
    <div className="bg-white min-h-screen">
        {/* Page Header */}
        <div className="bg-lmo-blue text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-blue-200 text-sm mb-2">
                    <span>Home</span>
                    <ChevronRight size={14} />
                    <span>{parent}</span>
                    <ChevronRight size={14} />
                    <span className="text-white font-semibold">{title}</span>
                </div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    {Icon && <Icon className="text-blue-300" size={32} />}
                    {title}
                </h1>
            </div>
        </div>

        {/* Page Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="space-y-8 text-gray-700 leading-relaxed">
                {children}
            </div>
        </div>
    </div>
);

const SectionCard = ({ title, children }) => (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
        {children}
    </div>
);

// --- PAGES ---

export const KeyIndicatorsPage = () => {
    return (
        <ExplorePageLayout title="Key Indicators" icon={Activity}>
            <SectionCard title="LMIS Indicators Overview">
                <p className="text-gray-600 leading-relaxed mb-6">
                    The LMIS covers key indicators of labour market performance in Botswana, including employment indicators specific to the country’s development objectives (NDP11). These are vital for analyzing trends, determining skill requirements, and allocating resources for education.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                        <h4 className="font-bold text-lmo-blue mb-3 text-lg">First Order Indicators</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li>• <strong>Economy:</strong> GDP, inflation, interest rates.</li>
                            <li>• <strong>Labour Market:</strong> Participation rate, Unemployment, Formal/Informal sector stats.</li>
                        </ul>
                    </div>
                    <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
                        <h4 className="font-bold text-indigo-900 mb-3 text-lg">Second Order Indicators</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li>• <strong>Demography:</strong> Population size, Household characteristics.</li>
                            <li>• <strong>Health:</strong> Illness rates among employed.</li>
                            <li>• <strong>Education:</strong> Enrolment & absorption rates.</li>
                        </ul>
                    </div>
                </div>
            </SectionCard>
        </ExplorePageLayout>
    );
};

export const EconomicStatsPage = () => {
    return (
        <ExplorePageLayout title="Economic Statistics" icon={TrendingUp}>
            {/* Inflation Chart */}
            <SectionCard title="Average Annual Inflation Rates (2016-2022)">
                <div className="h-80 w-full mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={inflationData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="year" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                            <Legend />
                            <ReferenceLine y={3} label="Min Target" stroke="green" strokeDasharray="3 3" />
                            <ReferenceLine y={6} label="Max Target" stroke="red" strokeDasharray="3 3" />
                            <Line type="monotone" dataKey="rate" name="Inflation Rate (%)" stroke="#2563EB" strokeWidth={3} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-gray-600 text-sm">
                    Botswana saw a historic low of 1.9% in 2020. The rate breached the Bank of Botswana’s 3-6% objective range in 2021 due to commodity price surges and supply chain lags.
                </p>
            </SectionCard>

            {/* GDP Chart */}
            <SectionCard title="Real GDP Trends (Quarterly Growth)">
                <div className="h-80 w-full mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={gdpData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="quarter" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px' }} />
                            <ReferenceLine y={0} stroke="#000" />
                            <Bar dataKey="growth" name="GDP Growth (%)" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-gray-600 text-sm">
                    The sharp decline in Q2 2020 (-24%) reflects the impact of COVID-19 lockdowns. The economy has since shown signs of recovery.
                </p>
            </SectionCard>

            <div className="bg-blue-900 text-white p-8 rounded-xl shadow-lg">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h3 className="text-2xl font-bold mb-2">Global Competitiveness</h3>
                        <p className="text-blue-100">Ranked <strong>91st out of 141</strong> countries.</p>
                    </div>
                    <div className="h-12 w-px bg-blue-700 hidden md:block"></div>
                    <div>
                        <h3 className="text-2xl font-bold mb-2">Foreign Reserves</h3>
                        <p className="text-blue-100"><strong>P56,037 million</strong> (Feb 2023)</p>
                    </div>
                </div>
            </div>
        </ExplorePageLayout>
    );
};

export const EducationStatsPage = () => {
    return (
        <ExplorePageLayout title="Education Statistics" icon={GraduationCap}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-green-500">
                    <span className="block text-3xl font-bold text-gray-900 mb-1">90%</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Literacy Rate</span>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-blue-500">
                    <span className="block text-3xl font-bold text-gray-900 mb-1">21.0%</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Tertiary Enrolment</span>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-indigo-500">
                    <span className="block text-3xl font-bold text-gray-900 mb-1">96.9%</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Primary Enrolment</span>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 border-t-4 border-t-purple-500">
                    <span className="block text-3xl font-bold text-gray-900 mb-1">70.7%</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Secondary Enrolment</span>
                </div>
            </div>

            <SectionCard title="Gross Tertiary Enrolment Ratio Trends">
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={educationData}>
                            <defs>
                                <linearGradient id="colorEnrol" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="year" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Area type="monotone" dataKey="enrolment" stroke="#2563EB" fillOpacity={1} fill="url(#colorEnrol)" name="Enrolment %" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </SectionCard>
        </ExplorePageLayout>
    );
};

export const LabourStatsPage = () => {
    return (
        <ExplorePageLayout title="Labour Statistics" icon={Briefcase}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                    <div className="text-4xl font-bold text-lmo-blue mb-2">25.4%</div>
                    <div className="text-sm font-medium text-gray-500">Unemployment Rate (Q4 2022)</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                    <div className="text-4xl font-bold text-lmo-blue mb-2">P6,803</div>
                    <div className="text-sm font-medium text-gray-500">Avg Earnings (Formal Sector)</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                    <div className="text-4xl font-bold text-lmo-blue mb-2">40,421</div>
                    <div className="text-sm font-medium text-gray-500">Informal Sector Businesses</div>
                </div>
            </div>

            <SectionCard title="Unemployment Rate Trends (Historical)">
                <div className="h-80 w-full mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={unemploymentTrendData}>
                            <defs>
                                <linearGradient id="colorUnemp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="year" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Area type="monotone" dataKey="rate" stroke="#EF4444" fill="url(#colorUnemp)" name="Unemployment %" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-gray-600 text-sm">
                    The highest unemployment rate was recorded in 2008 (26.2%). While trends have fluctuated, structural unemployment remains a key challenge.
                </p>
            </SectionCard>

            <SectionCard title="Minimum Wage Rates (2021/2022)">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 font-bold uppercase">
                            <tr>
                                <th className="px-6 py-4 rounded-tl-lg">Industry / Trade</th>
                                <th className="px-6 py-4 rounded-tr-lg">Minimum Wage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr><td className="px-6 py-4 text-gray-900">Construction, Exploration, Quarry</td><td className="px-6 py-4 font-bold text-lmo-blue">P7.34 / hour</td></tr>
                            <tr><td className="px-6 py-4 text-gray-900">Wholesale Distributive Trade</td><td className="px-6 py-4 font-bold text-lmo-blue">P7.34 / hour</td></tr>
                            <tr><td className="px-6 py-4 text-gray-900">Retail Distributive Trade</td><td className="px-6 py-4 font-bold text-lmo-blue">P6.31 / hour</td></tr>
                            <tr><td className="px-6 py-4 text-gray-900">Security Guards</td><td className="px-6 py-4 font-bold text-lmo-blue">P7.34 / hour</td></tr>
                            <tr><td className="px-6 py-4 text-gray-900">Domestic Service</td><td className="px-6 py-4 font-bold text-lmo-blue">P1,084 / month</td></tr>
                            <tr><td className="px-6 py-4 text-gray-900">Agricultural Sector</td><td className="px-6 py-4 font-bold text-lmo-blue">P1,084 / month</td></tr>
                        </tbody>
                    </table>
                </div>
            </SectionCard>
        </ExplorePageLayout>
    );
};

export const SocialWelfarePage = () => {
    return (
        <ExplorePageLayout title="Social Welfare Statistics" icon={HeartHandshake}>
            {/* Poverty Chart */}
            <SectionCard title="National Poverty Incidence">
                <div className="h-80 w-full mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={povertyData} barSize={60}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="period" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Bar dataKey="rate" name="Poverty Rate (%)" fill="#10B981" radius={[8, 8, 0, 0]} label={{ position: 'top', fill: '#047857', fontWeight: 'bold' }} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-gray-600 text-sm">
                    Poverty incidence has dropped significantly from 30.6% in 2002 to 16.3% in 2016, showing the effectiveness of social protection programs despite economic challenges.
                </p>
            </SectionCard>

            {/* Allowances Grid */}
            <SectionCard title="Social Safety Nets (Allowances)">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-5 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition duration-200">
                        <div className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-2">Old Age Pension</div>
                        <div className="text-3xl font-bold text-gray-900">P530</div>
                        <div className="text-xs text-gray-400 mt-1">per month</div>
                    </div>
                    <div className="p-5 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition duration-200">
                        <div className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-2">WWII Veterans</div>
                        <div className="text-3xl font-bold text-gray-900">P600</div>
                        <div className="text-xs text-gray-400 mt-1">per month</div>
                    </div>
                    <div className="p-5 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition duration-200">
                        <div className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-2">Destitute Persons</div>
                        <div className="text-3xl font-bold text-gray-900">P300</div>
                        <div className="text-xs text-gray-400 mt-1">cash allowance</div>
                    </div>
                    <div className="p-5 border border-gray-100 rounded-xl bg-gray-50 hover:bg-white hover:shadow-md transition duration-200">
                        <div className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-2">Disability Care</div>
                        <div className="text-3xl font-bold text-gray-900">P400</div>
                        <div className="text-xs text-gray-400 mt-1">cash transfer</div>
                    </div>
                </div>
            </SectionCard>
        </ExplorePageLayout>
    );
};