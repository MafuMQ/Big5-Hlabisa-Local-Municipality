import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import { Navbar, Footer } from './components';

// Pages
import { 
  Home, 
  Departments, 
  Documents, 
  Media, 
  Procurement, 
  Vacancies, 
  Contact 
} from './pages';

export default function App() {
  const [view, setView] = useState('home');
  const [subView, setSubView] = useState('');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, subView]);

  const navigateTo = (v: string, sv: string = '') => {
    setView(v);
    setSubView(sv);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-olive/20 selection:text-caput">
      <Navbar currentView={view} setView={setView} navigateTo={navigateTo} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${view}-${subView}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'home' && <Home setView={setView} />}
            {view === 'departments' && <Departments />}
            {view === 'documents' && <Documents initialTab={subView || 'All'} />}
            {(view === 'news' || view === 'media') && <Media />}
            {view === 'procurement' && <Procurement initialTab={subView || 'tenders'} />}
            {view === 'vacancies' && <Vacancies />}
            {view === 'contacts' && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
