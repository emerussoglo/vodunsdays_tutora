/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { CookieConsent } from './components/CookieConsent';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CulturePage } from './pages/CulturePage';
import { ProgramPage } from './pages/ProgramPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { PracticalPage } from './pages/PracticalPage';
import { NewsPage } from './pages/NewsPage';
import { GalleryPage } from './pages/GalleryPage';
import { EditionsPage } from './pages/EditionsPage';
import { PressPage } from './pages/PressPage';
import { ContactPage } from './pages/ContactPage';
import { SearchPage } from './pages/SearchPage';

const PageRouter: React.FC = () => {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'culture':
      return <CulturePage />;
    case 'program':
      return <ProgramPage />;
    case 'activities':
      return <ActivitiesPage />;
    case 'practical':
      return <PracticalPage />;
    case 'news':
      return <NewsPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'editions':
      return <EditionsPage />;
    case 'press':
      return <PressPage />;
    case 'contact':
      return <ContactPage />;
    case 'search':
      return <SearchPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  const [cookiesModalOpen, setCookiesModalOpen] = useState(false);

  return (
    <ErrorBoundary>
      <AppProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#191D1A]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#E5B71A] focus:text-[#191D1A] focus:font-semibold focus:rounded-md"
          >
            Aller au contenu principal
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageRouter />
          </main>
          <Footer onOpenCookies={() => setCookiesModalOpen(true)} />
          <BackToTopButton />
          <CookieConsent
            forceOpen={cookiesModalOpen}
            onCloseForced={() => setCookiesModalOpen(false)}
          />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}
