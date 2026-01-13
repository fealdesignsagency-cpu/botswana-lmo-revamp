import React, { useState } from 'react';
import {
    FileText, Download, Search, BookOpen, Newspaper, Gavel, Scale, FileBarChart, ChevronRight, Filter
} from 'lucide-react';

// --- DATA: MASTER DOCUMENTS LIST ---
const ALL_DOCUMENTS = [
    { title: "Economic Diversification Drive Botswana", year: "2011", type: "Policy Document" },
    { title: "National Employment Policy", year: "2021", type: "Policy Document" },
    { title: "Botswana Excellence Strategy", year: "2008", type: "Policy Document" },
    { title: "Revised National Youth Policy", year: "2010", type: "Policy Document" },
    { title: "Priority Skills for Sectors", year: "2023", type: "Report" },
    { title: "2023-2024 Priority Skills for Local Training", year: "2023", type: "Report" },
    { title: "2023-2024 Priority Skills for External Training", year: "2023", type: "Report" },
    { title: "Priority Occupations in Demand", year: "2022", type: "Report" },
    { title: "The Global Competitiveness Report", year: "2017-2018", type: "Report" },
    { title: "Global Competitiveness Report", year: "2013-14", type: "Report" },
    { title: "Interim Sector Skills in Demand", year: "2016", type: "Report" },
    { title: "Botswana Budget Speech 2022", year: "2022", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2021", year: "2021", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2020", year: "2020", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2019", year: "2019", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2018", year: "2018", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2017", year: "2017", type: "Budget Speech" },
    { title: "Botswana Budget Speech 2016", year: "2016", type: "Budget Speech" },
    { title: "Employment Act", year: "Law", type: "Legislative" },
    { title: "Employment of Non-Citizens", year: "Law", type: "Legislative" },
    { title: "HRDC_Metadata_Handbook_Digital", year: "N/A", type: "Others" },
];

// --- DATA: GLOSSARY TERMS ---
const GLOSSARY_TERMS = [
    { term: "Labour force participation rate", def: "A measure of the proportion of a country’s working-age (15-64 years) population that engages actively in the labour market, either by working or looking for work." },
    { term: "Employment to population ratio", def: "The proportion of a country’s working-age population that is employed. High ratio means high employment; low ratio implies high unemployment or inactivity." },
    { term: "Status in employment", def: "Distinguishes between (a) wage and salaried workers (employees) and (b) self-employed workers." },
    { term: "Employment by sector", def: "Divides employment into broad categories: Agriculture, Mining, Manufacturing, Construction, Retail, Finance, Public Admin, Education, Health, etc." },
    { term: "Employment by occupation", def: "Statistics on jobs classified according to major groups defined by the International Standard Classification of Occupations (ISCO)." },
    { term: "Part-time workers", def: "Individuals whose working hours total less than 'full time', as a proportion of total employment." },
    { term: "Hours of work", def: "Time that the employed devote to work activities, measured in hours worked per week or actual hours worked." },
    { term: "Employment in the informal economy", def: "A measure of employment in the informal economy as a percentage of total non-agricultural employment." },
    { term: "Unemployment rate", def: "The percentage of the total labor force that is unemployed but actively seeking employment and willing to work." },
    { term: "Youth unemployment", def: "Unemployment among persons aged 15 to 24 years." },
    { term: "Long-term unemployment", def: "The duration of unemployment, specifically looking for a job for one year or longer." },
    { term: "Time-related underemployment", def: "Employed persons whose hours of work are insufficient in relation to a more desirable employment situation." },
    { term: "Inactivity rate", def: "The proportion of the working-age population that is not in the labour force." },
    { term: "Educational attainment", def: "Reflects the levels and distribution of the knowledge and skills base of the labour force." },
    { term: "Skills mismatch", def: "The extent to which the supply of skills matches the demand for skills." },
    { term: "Labour productivity", def: "Measures the efficiency with which labour inputs are used to produce goods and services." },
    { term: "Working poverty", def: "The proportion of employed persons living with their families below the poverty line." },
];

// --- SHARED LAYOUT (Matching "Info" & "Explore" styles) ---
const MediaPageLayout = ({ title, parent = "Media Hub", icon: Icon, children }) => (
    <div className="bg-white min-h-screen">
        {/* Blue Header */}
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
        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {children}
        </div>
    </div>
);

// --- COMPONENT: DOCUMENT LIBRARY (Reused for all doc pages) ---
const DocumentLibrary = ({ title, filterType }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // 1. Filter by category (if provided)
    let filteredDocs = filterType
        ? ALL_DOCUMENTS.filter(doc => doc.type.includes(filterType) || (filterType === 'Legislative' && doc.type === 'Law'))
        : ALL_DOCUMENTS;

    // 2. Filter by Search Term
    filteredDocs = filteredDocs.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <MediaPageLayout title={title} icon={filterType === 'Budget Speech' ? Scale : filterType === 'Report' ? FileBarChart : FileText}>

            {/* Search Bar */}
            <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder={`Search ${title}...`}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-lmo-blue focus:border-lmo-blue"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="text-sm text-gray-500 font-medium">
                    Showing {filteredDocs.length} documents
                </div>
            </div>

            {/* Documents Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Document Title</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Year</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {filteredDocs.length > 0 ? (
                            filteredDocs.map((doc, index) => (
                                <tr key={index} className="hover:bg-blue-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <FileText className="text-lmo-blue mr-3" size={20} />
                                            <span className="text-sm font-medium text-gray-900">{doc.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{doc.year}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full 
                      ${doc.type.includes('Policy') ? 'bg-green-100 text-green-800' :
                                                doc.type.includes('Report') ? 'bg-purple-100 text-purple-800' :
                                                    doc.type.includes('Legislative') || doc.type.includes('Law') ? 'bg-red-100 text-red-800' :
                                                        'bg-blue-100 text-blue-800'}`}>
                                            {doc.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-lmo-blue hover:text-blue-800 font-medium text-sm flex items-center justify-end gap-1 ml-auto">
                                            <Download size={16} /> Download
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                                    No documents found matching "{searchTerm}"
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </MediaPageLayout>
    );
};

// --- PAGES ---

// 1. LABOUR NEWS
export const LabourNewsPage = () => {
    return (
        <MediaPageLayout title="Labour News" icon={Newspaper}>
            <div className="max-w-4xl mx-auto">
                <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="h-48 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
                        <h2 className="text-4xl font-bold text-white tracking-tight">Labour Day 2024 & 2025</h2>
                    </div>
                    <div className="p-8">
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">Public Holiday</span>
                            <span>May 1, 2024</span>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            Labour Day on <strong>1 May</strong> has taken on great significance as a national holiday in Botswana. It is also referred to as Workers Day or May Day. Whatever name it goes by, it is a day to focus on workers’ rights and the empowerment of labour unions.
                        </p>

                        <div className="bg-gray-50 border-l-4 border-lmo-blue p-6 rounded-r-lg mb-8">
                            <h3 className="font-bold text-gray-900 mb-2">Upcoming Dates</h3>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="font-bold text-gray-500">Year</div>
                                <div className="font-bold text-gray-500">Date</div>
                                <div className="font-bold text-gray-500">Day</div>

                                <div>2024</div>
                                <div>1 May</div>
                                <div>Wednesday</div>

                                <div>2025</div>
                                <div>1 May</div>
                                <div>Thursday</div>
                            </div>
                        </div>

                        <p className="text-gray-600">
                            Labour Day is a time to reflect on the contributions of workers to the nation's economy and to advocate for fair labour practices, safety in the workplace, and sustainable employment policies.
                        </p>
                    </div>
                </article>
            </div>
        </MediaPageLayout>
    );
};

// 2. GLOSSARY
export const GlossaryPage = () => {
    const [filter, setFilter] = useState('');

    const filteredTerms = GLOSSARY_TERMS.filter(item =>
        item.term.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <MediaPageLayout title="Glossary of Terms" icon={BookOpen}>
            <div className="mb-8">
                <div className="relative max-w-xl mx-auto">
                    <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search for a definition (e.g., 'Unemployment')..."
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-lmo-blue focus:border-lmo-blue"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid gap-4">
                {filteredTerms.map((item, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:border-lmo-blue transition-colors">
                        <h3 className="text-lg font-bold text-lmo-blue mb-2">{item.term}</h3>
                        <p className="text-gray-700 leading-relaxed">{item.def}</p>
                    </div>
                ))}
                {filteredTerms.length === 0 && (
                    <div className="text-center text-gray-500 py-12">No definitions found for "{filter}"</div>
                )}
            </div>

            <div className="mt-8 text-xs text-gray-400 text-center">
                Source: KILM 8 of the International Labour Organisation (ILO)
            </div>
        </MediaPageLayout>
    );
};

// 3. EXPORT SPECIFIC DOCUMENT PAGES (Using the reused Library component)
export const DocumentsCenterPage = () => <DocumentLibrary title="Documents Center" filterType="" />;
export const ReportsPage = () => <DocumentLibrary title="Reports" filterType="Report" />;
export const PolicyPage = () => <DocumentLibrary title="Policy Documents" filterType="Policy" />;
export const LegislativePage = () => <DocumentLibrary title="Legislative Documents" filterType="Legislative" />;
export const BudgetPage = () => <DocumentLibrary title="Budget Speeches" filterType="Budget Speech" />;