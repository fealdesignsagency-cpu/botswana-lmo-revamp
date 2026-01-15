import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBanner from './components/StatsBanner';
import Footer from './components/Footer';
import UnemploymentChart from './components/UnemploymentChart';


// LAZY PAGES
const Register = lazy(() => import('./components/Register'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const VacancyReportsPage = lazy(() => import('./components/VacancyReportsPage'));

// INFO
const {
  RolesPage,
  LMISPage,
  ExchangePage,
  BenefitsPage,
} = {
  RolesPage: lazy(() => import('./components/InfoPages').then(m => ({ default: m.RolesPage }))),
  LMISPage: lazy(() => import('./components/InfoPages').then(m => ({ default: m.LMISPage }))),
  ExchangePage: lazy(() => import('./components/InfoPages').then(m => ({ default: m.ExchangePage }))),
  BenefitsPage: lazy(() => import('./components/InfoPages').then(m => ({ default: m.BenefitsPage }))),
};

// EXPLORE
const {
  KeyIndicatorsPage,
  EconomicStatsPage,
  EducationStatsPage,
  LabourStatsPage,
  SocialWelfarePage,
} = {
  KeyIndicatorsPage: lazy(() => import('./components/ExplorePages').then(m => ({ default: m.KeyIndicatorsPage }))),
  EconomicStatsPage: lazy(() => import('./components/ExplorePages').then(m => ({ default: m.EconomicStatsPage }))),
  EducationStatsPage: lazy(() => import('./components/ExplorePages').then(m => ({ default: m.EducationStatsPage }))),
  LabourStatsPage: lazy(() => import('./components/ExplorePages').then(m => ({ default: m.LabourStatsPage }))),
  SocialWelfarePage: lazy(() => import('./components/ExplorePages').then(m => ({ default: m.SocialWelfarePage }))),
};

// MEDIA HUB
const {
  LabourNewsPage,
  DocumentsCenterPage,
  ReportsPage,
  PolicyPage,
  LegislativePage,
  BudgetPage,
  GlossaryPage,
} = {
  LabourNewsPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.LabourNewsPage }))),
  DocumentsCenterPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.DocumentsCenterPage }))),
  ReportsPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.ReportsPage }))),
  PolicyPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.PolicyPage }))),
  LegislativePage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.LegislativePage }))),
  BudgetPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.BudgetPage }))),
  GlossaryPage: lazy(() => import('./components/MediaHubPages').then(m => ({ default: m.GlossaryPage }))),
};


function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('lmo_last_page') || 'home';
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    localStorage.setItem('lmo_last_page', currentPage);
  }, [currentPage]);

  // Helper to render the ONLY the middle content
  const renderPage = () => {
    switch (currentPage) {
      case 'register': return <Register />;
      case 'roles': return <RolesPage />;
      case 'lmis': return <LMISPage />;
      case 'exchange': return <ExchangePage />;
      case 'benefits': return <BenefitsPage />;

      // 2. NEW EXPLORE PAGES
      case 'key-indicators': return <KeyIndicatorsPage />;
      case 'economic-stats': return <EconomicStatsPage />;
      case 'education-stats': return <EducationStatsPage />;
      case 'labour-stats': return <LabourStatsPage />;
      case 'social-stats': return <SocialWelfarePage />;

      // NEW MEDIA HUB CASES
      case 'labour-news': return <LabourNewsPage />;
      case 'documents': return <DocumentsCenterPage />;
      case 'reports': return <ReportsPage />;
      case 'policies': return <PolicyPage />;
      case 'legislative': return <LegislativePage />;
      case 'budget': return <BudgetPage />;
      case 'glossary': return <GlossaryPage />;

      case 'contact': return <ContactPage />;
      case 'vacancy-reports': return <VacancyReportsPage />;

      // HOME CASE: Returns ONLY the home content, not the Navbar/Footer again
      case 'home':
      default:
        return (
          <>
            <Hero />
            <StatsBanner />
            <main className="flex-grow max-w-7xl mx-auto px-4 py-16 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8">
                  <div className="flex justify-between items-end mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Market Trends</h2>
                  </div>
                  <UnemploymentChart />
                </div>
                <div className="lg:col-span-4 space-y-6">
                  <div
                    onClick={() => setCurrentPage('register')}
                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer group"
                  >
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-lmo-blue">For Job Seekers</h3>
                    <p className="text-gray-500 text-sm mt-2 mb-4">Create your profile, upload your CV, and get matched with employers.</p>
                    <span className="text-lmo-blue font-semibold text-sm">Register Now &rarr;</span>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer group">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-lmo-blue">For Employers</h3>
                    <p className="text-gray-500 text-sm mt-2 mb-4">Post vacancies and search the national talent database.</p>
                    <span className="text-lmo-blue font-semibold text-sm">Post a Job &rarr;</span>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer group">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-lmo-blue">Download Reports</h3>
                    <p className="text-gray-500 text-sm mt-2 mb-4">Access the latest quarterly labour market analysis.</p>
                    <span className="text-lmo-blue font-semibold text-sm">Explore Data &rarr;</span>
                  </div>
                </div>
              </div>
            </main>
          </>
        );
    }
  };

  return (
    <Suspense fallback={<div className="p-6 text-center">Loading…</div>}>
      <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
        {/* 1. Navbar is OUTSIDE the switch, so it's always there */}
        <Navbar onNavigate={(page) => setCurrentPage(page)} />

        {/* 2. Render only the active page content */}
        {renderPage()}

        {/* 3. Footer is OUTSIDE the switch, so it's always there */}
        <Footer onNavigate={setCurrentPage} />
      </div>
    </Suspense>
  );
}

export default App;