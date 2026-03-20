import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, Mail, MapPin, Calendar,
  Shield, Settings, Wallet, FileText, 
  Newspaper, Home
} from 'lucide-react';
import logoImg from '../assets/images/logo.gif';

interface NavbarProps {
  currentView: string;
  setView: (v: string) => void;
  navigateTo: (v: string, sv?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, navigateTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'services', label: 'SERVICES', icon: Settings, hasDropdown: true },
    { 
      id: 'procurement', 
      label: 'PROCUREMENT', 
      icon: Wallet, 
      hasDropdown: true,
      dropdownItems: [
        { id: 'tenders', label: 'Tenders' },
        { id: 'quotations', label: 'Quotations' },
        { id: 'supply-chain-documents', label: 'Supply Chain Documents' },
        { id: 'reports', label: 'Reports' },
        { id: 'public-notices', label: 'Public Notices' },
      ]
    },
    { id: 'vacancies', label: 'VACANCIES', icon: Shield },
    { 
      id: 'documents', 
      label: 'DOCUMENTS', 
      icon: FileText, 
      hasDropdown: true,
      dropdownItems: [
        { id: 'sdbip', label: 'SDBIP' },
        { id: 'idp', label: 'IDP' },
        { id: 'annual-reports', label: 'Annual Reports' },
        { id: 'budgets', label: 'Budgets' },
        { id: 'financial-statements', label: 'Financial Statements' },
        { id: 'performance-agreements', label: 'Performance Agreements' },
        { id: 'performance-reports', label: 'Performance Reports' },
        { id: 'in-year-reports', label: 'In-Year Reports' },
        { id: 'policies', label: 'Policies' },
        { id: 'by-laws', label: 'By-Laws' },
      ]
    },
    { id: 'media', label: 'EVENTS & MEDIA', icon: Newspaper },
    { id: 'contacts', label: 'CONTACTS', icon: Phone },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white shadow-md transition-all duration-300">
      {/* Top Bar - Big5 Hlabisa Style */}
      <div className="hidden lg:block bg-white text-caput py-3 border-b border-caput/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center text-[11px] font-bold">
          <div className="flex items-center space-x-6 mr-6">
            <span className="flex items-center"><Phone size={14} className="mr-2 text-caput" /> +27 35 838 8500</span>
            <span className="flex items-center"><Calendar size={14} className="mr-2 text-caput" /> Mon-Fri: 08:00am - 16:00pm</span>
            <span className="flex items-center"><Mail size={14} className="mr-2 text-caput" /> communications@big5hlabisa.gov.za</span>
            <span className="flex items-center"><MapPin size={14} className="mr-2 text-caput" /> Lot 808, Off Main Road, Hlabisa, KwaZulu-Natal</span>
          </div>
          <button className="bg-[#F9A825] text-caput px-6 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-widest hover:bg-[#F57F17] transition-all shadow-md">
            Report An Issue
          </button>
        </div>
      </div>

      {/* Main Nav - Theme Caput */}
      <div className="bg-caput py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer relative" onClick={() => setView('home')}>
              <div className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center mr-3 bg-white p-1 shadow-lg border-4 border-caput absolute -top-6">
                <img src={logoImg} alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="hidden lg:block ml-24">
                <h1 className="font-black text-lg leading-tight tracking-tighter uppercase text-white">BIG5 HLABISA</h1>
                <p className="text-[8px] uppercase tracking-[0.3em] font-black text-white/70">Local Municipality</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <div 
                  key={item.id} 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => navigateTo(item.id)}
                    className={`text-[11px] font-black uppercase tracking-widest transition-all hover:text-white/70 flex items-center py-2 ${
                      currentView === item.id 
                        ? 'text-white underline underline-offset-8 decoration-2' 
                        : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && item.dropdownItems && activeDropdown === item.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full left-0 w-56 bg-white shadow-2xl rounded-xl py-4 mt-2 z-[60] border border-caput/5"
                    >
                      {item.dropdownItems.map((subItem) => (
                        <button
                          key={subItem.id}
                          onClick={() => navigateTo(item.id, subItem.id)}
                          className="w-full text-left px-6 py-3 text-xs font-bold text-caput/70 hover:bg-olive/5 hover:text-olive transition-all uppercase tracking-wider"
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-caput"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-paper border-t border-caput/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setView(item.id); setIsOpen(false); }}
                  className={`flex items-center w-full px-3 py-4 text-base font-medium rounded-lg ${
                    currentView === item.id ? 'bg-caput/10 text-caput' : 'text-caput/70 hover:bg-caput/5'
                  }`}
                >
                  <item.icon size={20} className="mr-3" />
                  {item.label}
                </button>
              ))}
              <div className="pt-4">
                <button className="w-full bg-caput text-paper px-5 py-3 rounded-xl font-bold">
                  Contact Us
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
