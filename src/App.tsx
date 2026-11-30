import { useState } from 'react';
import {
  InsightArticle,
  PageRoute,
  PortfolioProject,
  SERVICES,
} from './data/studioData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { ArticleModal, ProjectModal } from './components/Modals';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(
    undefined
  );
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireService = (serviceTitle: string) => {
    setPreselectedInterest(serviceTitle);
    navigateTo('contact-us');
  };

  const handleStartSimilarProject = (projectTitle: string) => {
    setActiveProject(null);
    setPreselectedInterest(`Website Design & Development (Inspired by ${projectTitle})`);
    navigateTo('contact-us');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf8ff] text-[#1c1a29]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
      />

      <main className="flex-grow pt-14 md:pt-[72px]">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectService={(serviceId) => setSelectedServiceId(serviceId)}
            onOpenProject={(project) => setActiveProject(project)}
            onOpenArticle={(article) => setActiveArticle(article)}
          />
        )}

        {currentPage === 'about-us' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'services' && (
          <ServicesPage
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onInquireService={handleInquireService}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioPage
            onOpenProject={(project) => setActiveProject(project)}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'contact-us' && (
          <ContactPage preselectedInterest={preselectedInterest} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectService={(serviceId) => setSelectedServiceId(serviceId)}
      />

      <BottomNav currentPage={currentPage} onNavigate={navigateTo} />

      <WhatsAppFloatingButton />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={handleStartSimilarProject}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onDiscussProject={() => {
          setActiveArticle(null);
          navigateTo('contact-us');
        }}
      />

      <CustomCursor />
    </div>
  );
}
