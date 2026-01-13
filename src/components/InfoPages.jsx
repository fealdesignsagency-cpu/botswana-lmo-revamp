import React from 'react';
import { ChevronRight, FileText, Users, Briefcase, Database } from 'lucide-react';

// 1. THE REUSABLE TEMPLATE (Internal Component)
// This handles the layout so you don't have to repeat code.
const InfoPageLayout = ({ title, parent, icon: Icon, children }) => (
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                {children}
            </div>
        </div>
    </div>
);

// 2. EXPORT: Roles and Functions Page
export const RolesPage = () => (
    <InfoPageLayout title="Roles and Functions" parent="About LMO" icon={FileText}>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Roles and Functions of the Botswana LMO</h3>

        <div className="space-y-8">
            <Section title="1. Collect all information on labour market information">
                <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>All data, reports, information on planned activities, government policies, (major) private and public investments, legal information, international practices, etc.</li>
                    <li>The LMO will use data collected by others and only in exceptional cases execute their own surveys on a limited scale.</li>
                    <li>The labour market issues cover demand and supply of labour and mismatches between the two, what determines the demand and supply of labour and what can be done to mitigate the mismatches; labour conditions like safety, work related accidents and illnesses, labour disputes, hours of work, wages, in‐company and external training, residents and non‐residents participating in the labour force, etc.</li>
                    <li>Information on vacancies and jobseekers.</li>
                </ul>
            </Section>

            <Section title="2. Analyse the information">
                <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>Assess the quality of the information and make recommendations for improvement when applicable.</li>
                    <li>Determine which information is missing, show how missing information can be approximated, recommend on additional questions in existing surveys or administrations, assist in obtaining additional funding if required, etc.</li>
                    <li>Conduct or subcontract analytical studies.</li>
                    <li>Harmonise data.</li>
                </ul>
            </Section>

            <Section title="3. Construct and populate a Labour Market Information System" />
            <Section title="4. Forecast the labour demand and supply and mismatches between the two." />

            <Section title="5. Disseminate the information on the labour market through:">
                <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>Labour market bulletins and reports</li>
                    <li>Website</li>
                    <li>Seminars and workshops</li>
                </ul>
            </Section>

            <Section title="6. Prepare labour market plans recommending measures to reduce the mismatches" />
        </div>
    </InfoPageLayout>
);

// 3. EXPORT: About LMIS Page
export const LMISPage = () => (
    <InfoPageLayout title="About LMIS" parent="About LMO" icon={Database}>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Labour Market Information System</h3>
        <p className="mb-6">
            The LMIS is an information system and an active labour market policy instrument that collects, analyses, monitors and captures labour market information such as labour indicators, data, labour demand and supply forecasts and any other labour market data. In other words, it is a system that collects statistical and non-statistical information concerning labour market actors and their environment.
        </p>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8">
            <h4 className="font-bold text-lmo-blue mb-2">Why is it important?</h4>
            <p className="text-sm">
                The availability of reliable, comprehensive, cost effective and up-to date labour market information is a necessary condition for effective human resource planning and its implementation. Such information is not only required by Government and its agencies, but also by employers for their personnel planning decisions. Individuals also need information on the state of the labour market to make their training and career choices.
            </p>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-4">Types of LMIS Data</h3>
        <div className="grid gap-4">
            <DataItem title="Labour market conditions data" desc="Provide information on the overall structure and condition of the labour market, including its demographic composition and trends in employment and unemployment." />
            <DataItem title="Industry data" desc="Organize employment, wages, and other information by the type of production processes used." />
            <DataItem title="Occupational data" desc="Organize employment, wages, and other information by the type of work performed and identifies the skill requirements." />
            <DataItem title="Labour market projections" desc="Examine labour force, industry, and occupational trends, and provide a picture of future employment and job openings." />
            <DataItem title="Current job vacancies" desc="Information identifies job openings for which employers are actively seeking workers." />
            <DataItem title="Education and training resources" desc="Identifies education and training institutions, programs and courses, information on access and quality." />
        </div>
    </InfoPageLayout>
);

// 4. EXPORT: Labour Exchange Page
export const ExchangePage = () => (
    <InfoPageLayout title="Labour Exchange" parent="About LMO" icon={Briefcase}>
        <p className="text-lg text-gray-600 mb-6">
            Employers and jobseekers are encouraged to take advantage of the Botswana Labour Market Observatory (LMO) employment exchange service which brings them together by allowing employers to post vacancies free of charge while job seekers react by submitting their credentials and applying online.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">For Employers</h4>
                <p className="text-sm">The registration process entails completion of forms and provision of the necessary information for validation by the website administrator. After validation, employers would then be able to post vacancies on the website and to search for skills.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">For Job Seekers</h4>
                <p className="text-sm">After registering online, post your resume for the attention of employers and apply for the posted jobs on-line. Job-seekers not registered can only view the advertised jobs but cannot apply online.</p>
            </div>
        </div>

        <div className="bg-blue-900 text-white p-6 rounded-xl">
            <h4 className="font-bold text-lg mb-2">Contact Us</h4>
            <p className="mb-2 opacity-90">Questions and queries regarding the LMO, the registration process or on the website in general may be directed to:</p>
            <div className="font-mono text-blue-200">
                <p>Telephone: +267 3930741</p>
                <p>Email: info@botswanalmo.org.bw</p>
            </div>
        </div>
    </InfoPageLayout>
);

// 5. EXPORT: Benefits Page
export const BenefitsPage = () => (
    <InfoPageLayout title="Benefits" parent="About LMO" icon={Users}>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Who will benefit from the LMO?</h3>

        <div className="space-y-6">
            <BenefitItem who="Planners" desc="Will be able to identify areas where skill needs are in highest demand and how to target resources at these areas. The LMO will also enable planners to monitor process of policies towards defined objectives." />
            <BenefitItem who="Institutional Managers" desc="Will have an improved understanding of the nature and extent of demand for skills. This will help institutions determine which programmes of study should be expanded in the near future and which ones should be cut back." />
            <BenefitItem who="Employers" desc="Will want to have timely and accurate information about labour market for investment purposes. The LMO can work with local businesses to help ensure projects have the appropriate quality and quantity of skills to achieve their objectives." />
            <BenefitItem who="Unions" desc="Would find LMO information useful for bargaining purposes. For instance, they would want to know average wage levels for specific occupations in different industrial sectors." />
            <BenefitItem who="Community Groups" desc="Would also want to obtain information about local skill requirements and opportunities, particularly for vulnerable groups and those who have difficulty accessing the labour market." />
            <BenefitItem who="Students & Young People" desc="Improved information about career prospects. They would want to know which programmes of study are most likely to result in productive employment." />
            <BenefitItem who="Job Seekers" desc="Will be able to discover employment opportunities through the labour market observatory website, view available vacancies, and react by posting resumes." />
        </div>
    </InfoPageLayout>
);

// Helper Components for formatting
const Section = ({ title, children }) => (
    <div className="pb-4 border-b border-gray-100 last:border-0">
        <h4 className="font-bold text-gray-900 text-lg">{title}</h4>
        {children}
    </div>
);

const DataItem = ({ title, desc }) => (
    <div className="flex gap-4 items-start">
        <div className="min-w-[12px] mt-2 h-3 w-3 rounded-full bg-lmo-blue" />
        <div>
            <span className="font-bold text-gray-900 block">{title}</span>
            <span className="text-gray-600 text-sm">{desc}</span>
        </div>
    </div>
);

const BenefitItem = ({ who, desc }) => (
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="sm:w-1/4">
            <span className="font-bold text-lmo-blue text-lg">{who}</span>
        </div>
        <div className="sm:w-3/4 text-gray-600">
            {desc}
        </div>
    </div>
);