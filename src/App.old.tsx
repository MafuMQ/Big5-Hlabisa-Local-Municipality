import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, Mail, MapPin, Search, Download, 
  ChevronRight, Facebook, Twitter, Instagram, 
  Shield, Users, Wallet, Heart, Settings, Map,
  FileText, Newspaper, Image as ImageIcon, Home,
  ArrowRight, Calendar, ExternalLink, Edit, Megaphone,
  Clock
} from 'lucide-react';
import { DEPARTMENTS, DOCUMENTS, NEWS, GALLERY, EVENTS } from './constants';
import { Department, Document, NewsItem, GalleryImage } from './types';

// --- Components ---

const Navbar = ({ currentView, setView, navigateTo }: { currentView: string, setView: (v: string) => void, navigateTo: (v: string, sv?: string) => void }) => {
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
                <img src="/images/logo.gif" alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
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
                    {item.hasDropdown && <ChevronRight size={12} className={`ml-1 transition-transform ${activeDropdown === item.id ? 'rotate-90' : ''}`} />}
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
                          onClick={() => { navigateTo(item.id, subItem.id); setActiveDropdown(null); }}
                          className="w-full text-left px-6 py-3 text-[10px] font-black text-caput uppercase tracking-widest hover:bg-caput/5 hover:text-blue-600 transition-colors"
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

const Footer = () => {
  return (
    <footer className="bg-[#0D1B2A] text-paper pt-24 pb-12 border-t border-paper/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-paper rounded-full overflow-hidden flex items-center justify-center mr-4">
                <img src="/images/logo.gif" alt="Logo" className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="font-black text-xl tracking-tighter uppercase">BIG5 HLABISA</h3>
                <p className="text-[9px] uppercase tracking-[0.3em] text-paper/60 font-black">Local Municipality</p>
              </div>
            </div>
            <p className="text-paper/60 text-sm leading-relaxed">
              Committed to sustainable development and efficient service delivery for all our residents in the heart of KwaZulu-Natal.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-paper/10 flex items-center justify-center hover:bg-olive transition-colors group">
                  <Icon size={18} className="text-paper group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Departments', 'Tenders & Docs', 'Vacancies', 'Public Notices', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-paper/60 hover:text-olive transition-colors text-sm flex items-center group uppercase font-black tracking-widest text-[10px]">
                    <ChevronRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-8">Contact Information</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin size={18} className="mr-4 text-olive shrink-0" />
                <span className="text-paper/60 text-sm leading-relaxed">
                  Lot 808, Off Main Road<br />Hlabisa, 3937<br />KwaZulu-Natal, South Africa
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-4 text-olive shrink-0" />
                <span className="text-paper/60 text-sm">+27 35 838 8500</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-4 text-olive shrink-0" />
                <span className="text-paper/60 text-sm">info@big5hlabisa.gov.za</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-8">Newsletter</h4>
            <p className="text-paper/60 text-sm mb-6 leading-relaxed">
              Subscribe to receive the latest municipal news and public notices directly in your inbox.
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full bg-paper/5 border border-paper/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-olive transition-colors"
              />
              <button className="w-full py-3 bg-olive text-paper rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-olive-light transition-all shadow-lg shadow-olive/20">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-paper/40">
          <p>© 2025 Big5 Hlabisa Local Municipality. All Rights Reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-olive transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-olive transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-olive transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Hero = ({ title, subtitle, bgImage }: { title: string, subtitle?: string, bgImage: string }) => {
  return (
    <div className="relative h-[50vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Hero background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-paper">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-caput/40 backdrop-blur-sm p-10 rounded-3xl border border-paper/10 inline-block"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight max-w-3xl tracking-tighter uppercase">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-olive-light max-w-2xl font-medium leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

// --- Views ---

const HomeView = ({ setView }: { setView: (v: string) => void }) => {
  return (
    <div className="bg-paper">
      {/* Main Hero Banner */}
      <div className="relative h-[60vh] flex items-center overflow-hidden bg-caput">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/background.avif" 
            alt="Municipality Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Mayor's Foreword Section - Overlapping slightly */}
      <section className="relative z-20 -mt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Mayor Image */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="relative group">
                <div className="relative rounded-[32px] overflow-hidden border-[12px] border-paper shadow-lg">
                  <img 
                    src="/images/mayor.jpg" 
                    alt="Mayor of Big5 Hlabisa" 
                    className="w-full h-auto scale-105 group-hover:scale-100 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-caput p-6 border-t-4 border-olive">
                    <p className="text-olive-light text-[10px] font-black uppercase tracking-[0.3em] mb-1">Honorable Mayor</p>
                    <h3 className="text-2xl font-black text-paper uppercase tracking-tight">Cllr. CT Khumalo</h3>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Foreword Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 lg:pt-32"
            >
              <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Mayor's Foreword</span>
              <h2 className="text-4xl md:text-6xl font-black text-caput mb-8 tracking-tighter uppercase leading-tight">
                A Message of <span className="text-olive italic serif">Hope</span> and Progress.
              </h2>
              <div className="space-y-6 text-caput/70 text-lg leading-relaxed font-medium">
                <p>
                  As the Mayor of Big5 Hlabisa Local Municipality, it is my distinct honor to welcome you to our official digital portal. Our municipality stands as a beacon of resilience and growth in the heart of KwaZulu-Natal.
                </p>
                <p>
                  We are committed to a vision of an economically vibrant, smart, and agricultural hub. Our mission is to improve the livelihood of every citizen through innovation, strong stakeholder relations, and unwavering good governance.
                </p>
                <p>
                  Together, we are building a future where service delivery is not just a promise, but a lived reality for all our wards. I invite you to explore our services, engage with our departments, and join us on this journey of transformation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Priorities Section */}
      <section className="py-16 bg-paper relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Emergency Bar */}
          <div className="bg-[#F9A825] rounded-t-3xl p-6 flex flex-wrap justify-around items-center text-caput font-black text-xs gap-6 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="bg-caput/10 p-2 rounded-lg"><Phone size={20} /></div>
              <div>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">Municipality</p>
                <p className="text-sm">+27 35 838 8500</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-caput/10 p-2 rounded-lg"><Shield size={20} /></div>
              <div>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">Police</p>
                <p className="text-sm">10111</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-caput/10 p-2 rounded-lg"><Heart size={20} /></div>
              <div>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">Ambulance / Fire</p>
                <p className="text-sm">10177</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-caput/10 p-2 rounded-lg"><Phone size={20} /></div>
              <div>
                <p className="text-[10px] opacity-70 uppercase tracking-widest">Fraud Line</p>
                <p className="text-sm">+27 80 070 1701</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row shadow-2xl rounded-b-[40px] overflow-hidden bg-white">
            {/* Main Content */}
            <div className="lg:w-2/3 p-10 md:p-16">
              <h2 className="text-3xl font-black text-caput mb-12 tracking-tight uppercase border-l-4 border-olive pl-6">Our Economic Drivers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Agriculture', value: '50%', color: 'bg-green-800/80', img: 'https://picsum.photos/seed/agri/600/400' },
                  { label: 'Community Services', value: '30%', color: 'bg-purple-800/80', img: 'https://picsum.photos/seed/comm/600/400' },
                  { label: 'Trade', value: '10%', color: 'bg-red-800/80', img: 'https://picsum.photos/seed/trade/600/400' },
                  { label: 'Finance', value: '10%', color: 'bg-blue-800/80', img: 'https://picsum.photos/seed/finance/600/400' },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.02 }}
                    className="relative h-56 rounded-3xl overflow-hidden group shadow-md"
                  >
                    <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.label} referrerPolicy="no-referrer" />
                    <div className={`absolute inset-0 ${item.color} p-8 flex flex-col justify-center items-end text-right text-paper`}>
                      <span className="text-6xl font-black mb-2 tracking-tighter">{item.value}</span>
                      <span className="text-xl font-black uppercase tracking-tight leading-tight max-w-[120px]">{item.label}</span>
                      <div className="w-16 h-1 bg-paper mt-4 rounded-full"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 bg-olive p-10 md:p-16 flex flex-col justify-center rounded-bl-[100px] lg:rounded-bl-none">
              <div className="space-y-12">
                {[
                  { label: 'TENDERS', icon: FileText },
                  { label: 'QUOTATIONS', icon: Edit },
                  { label: 'DOCUMENTS', icon: Wallet },
                  { label: 'NEWS & PUBLIC NOTICES', icon: Megaphone },
                ].map((link, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex items-center text-paper gap-6">
                      <link.icon size={32} className="text-olive-light group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-xl font-black tracking-[0.15em] uppercase group-hover:text-olive-light transition-colors">{link.label}</span>
                    </div>
                    {i < 3 && <div className="h-[1px] bg-paper/20 mt-10"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-[#F5F5F5] text-caput relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <Shield size={600} className="absolute -right-20 -top-20 text-caput" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[40px] border border-caput/5 shadow-sm"
            >
              <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-6 block">Our Future</span>
              <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tighter uppercase flex items-center text-caput">
                <span className="w-8 h-1 bg-olive mr-4"></span> VISION
              </h2>
              <p className="text-xl md:text-2xl text-caput/90 font-light leading-relaxed italic serif">
                "By 2042 Big5 Hlabisa Municipality will be an economically vibrant smart town and agricultural hub offering its citizens a healthy and social environment."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-[40px] border border-caput/5 shadow-sm"
            >
              <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-6 block">Our Commitment</span>
              <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tighter uppercase flex items-center text-caput">
                <span className="w-8 h-1 bg-olive mr-4"></span> MISSION
              </h2>
              <p className="text-lg md:text-xl text-caput/80 font-medium leading-relaxed">
                Big5 Hlabisa Municipality will improve the livelihood of citizens by continuously providing affordable and sustainable service delivery through innovation, stakeholder relations, and good governance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Weather Section (Replaced Departments) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Local Conditions</span>
              <h2 className="text-4xl md:text-6xl font-black text-caput tracking-tighter uppercase">BIG5 HLABISA WEATHER</h2>
            </div>
            <div className="flex items-center gap-4 mt-8 md:mt-0">
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-caput/40">Last Updated</p>
                <p className="text-sm font-bold text-caput">Today, 11:24 AM</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[40px] p-12 text-white flex flex-col md:flex-row justify-between items-center shadow-xl">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black uppercase tracking-widest mb-2">CURRENTLY</h3>
                <p className="text-7xl font-black tracking-tighter mb-4">24°C</p>
                <p className="text-xl font-bold opacity-80 uppercase tracking-widest">Partly Cloudy</p>
              </div>
              <div className="mt-8 md:mt-0 flex flex-col items-center">
                <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md mb-4">
                  <ImageIcon size={64} className="text-white" />
                </div>
                <div className="flex gap-8 text-center">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Humidity</p>
                    <p className="text-lg font-bold">65%</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Wind</p>
                    <p className="text-lg font-bold">12 km/h</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#F5F5F5] rounded-[40px] p-10 flex flex-col justify-between border border-caput/5">
              <h4 className="text-lg font-black text-caput uppercase tracking-tight mb-8">5-DAY FORECAST</h4>
              <div className="space-y-6">
                {[
                  { day: 'FRI', temp: '26°', icon: 'Sun' },
                  { day: 'SAT', temp: '22°', icon: 'Cloud' },
                  { day: 'SUN', temp: '25°', icon: 'Sun' },
                  { day: 'MON', temp: '28°', icon: 'Sun' },
                  { day: 'TUE', temp: '23°', icon: 'Cloud' },
                ].map((f, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-black text-caput/40 text-xs w-8">{f.day}</span>
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <ImageIcon size={16} className="text-caput" />
                    </div>
                    <span className="font-black text-caput text-sm">{f.temp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* News Section */}
      <section className="py-32 bg-caput/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Media Center</span>
            <h2 className="text-4xl md:text-6xl font-black text-caput mb-6 tracking-tighter uppercase">RECENT NEWS</h2>
            <div className="w-24 h-2 bg-olive mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all group border border-caput/5">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-olive text-paper text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                    {item.category}
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex items-center text-caput/40 text-[10px] font-black uppercase tracking-widest mb-4">
                    <Calendar size={14} className="mr-2 text-olive" />
                    {item.date}
                  </div>
                  <h3 className="text-xl font-black text-caput mb-4 line-clamp-2 group-hover:text-olive transition-colors leading-tight uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-caput/60 text-sm line-clamp-3 mb-8 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <button className="text-olive font-black text-xs uppercase tracking-widest flex items-center group-hover:translate-x-2 transition-transform">
                    Read More <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Tenders Section (Replaced Public Notices) */}
      <section className="py-32 bg-white border-y border-caput/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Procurement Opportunities</span>
              <h2 className="text-4xl md:text-5xl font-black text-caput tracking-tighter uppercase">LATEST TENDERS</h2>
            </div>
            <button 
              onClick={() => setView('documents')}
              className="mt-8 md:mt-0 text-olive font-black text-xs uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform"
            >
              View All Tenders <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
          
          <div className="relative">
            <div className="flex overflow-x-auto pb-12 gap-6 no-scrollbar snap-x">
              {DOCUMENTS.filter(d => d.category === 'Tender').map((tender, i) => (
                <motion.div 
                  key={i} 
                  className="min-w-[300px] md:min-w-[380px] bg-[#F5F5F5] p-8 rounded-[32px] border border-caput/5 snap-start hover:shadow-xl transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${
                        tender.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {tender.status}
                      </div>
                      <span className="text-caput/40 text-[9px] font-black uppercase tracking-widest">REF: {tender.id}</span>
                    </div>
                    <h3 className="text-lg font-black text-caput uppercase tracking-tight mb-6 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                      {tender.title}
                    </h3>
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center text-[10px] font-bold text-caput/60 uppercase tracking-wider">
                        <Calendar size={14} className="mr-2 text-blue-600" />
                        Closing: <span className="text-caput ml-1">{tender.closingDate || 'N/A'}</span>
                      </div>
                      <div className="flex items-center text-[10px] font-bold text-caput/60 uppercase tracking-wider">
                        <Users size={14} className="mr-2 text-blue-600" />
                        Contact: <span className="text-caput ml-1">{tender.contact || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-caput/10 flex items-center justify-between">
                    <span className="text-[9px] font-black text-caput/30 uppercase tracking-widest">{tender.size}</span>
                    <button className="flex items-center text-blue-600 font-black text-[10px] uppercase tracking-widest hover:text-blue-800 transition-colors">
                      Download <Download size={14} className="ml-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Scroll Indicator */}
            <div className="flex justify-center gap-2 mt-4">
              <div className="w-12 h-1 bg-blue-600 rounded-full"></div>
              <div className="w-4 h-1 bg-caput/10 rounded-full"></div>
              <div className="w-4 h-1 bg-caput/10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Glimpse Section */}
      <section className="py-32 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-olive font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Visual Journey</span>
            <h2 className="text-4xl md:text-6xl font-black text-caput mb-6 tracking-tighter uppercase">A GLIMPSE OF OUR MUNICIPALITY</h2>
            <div className="w-24 h-2 bg-olive mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {GALLERY.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 0.98 }}
                className={`relative overflow-hidden rounded-[32px] group cursor-pointer aspect-square`}
              >
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-caput/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                  <p className="text-paper font-black text-xs uppercase tracking-widest">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="bg-transparent border-2 border-caput/10 hover:border-olive text-caput hover:text-olive px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all">
              View Full Gallery
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const DepartmentsView = () => {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Shield': return <Shield size={32} />;
      case 'Users': return <Users size={32} />;
      case 'Wallet': return <Wallet size={32} />;
      case 'Heart': return <Heart size={32} />;
      case 'Settings': return <Settings size={32} />;
      case 'Map': return <Map size={32} />;
      default: return <Shield size={32} />;
    }
  };

  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="OUR DEPARTMENTS" 
        subtitle="Dedicated teams working across various sectors to provide essential services and drive development in Big5 Hlabisa."
        bgImage="https://picsum.photos/seed/departments/1920/1080"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEPARTMENTS.map((dept) => (
            <motion.div 
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-caput/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-olive/10 text-olive flex items-center justify-center mb-6 group-hover:bg-olive group-hover:text-paper transition-colors duration-300">
                {getIcon(dept.icon)}
              </div>
              <h3 className="text-2xl font-bold text-caput mb-4">{dept.name}</h3>
              <p className="text-caput/60 text-sm mb-8 leading-relaxed">
                {dept.description}
              </p>
              
              <div className="space-y-4 pt-6 border-t border-caput/5">
                <div className="flex items-center text-sm">
                  <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center mr-3 border border-caput/5">
                    <Users size={14} className="text-caput/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-caput/40 font-bold">Head of Dept</p>
                    <p className="font-bold text-caput">{dept.head}</p>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center mr-3 border border-caput/5">
                    <Mail size={14} className="text-caput/60" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-caput/40 font-bold">Email Address</p>
                    <p className="text-olive font-medium">{dept.email}</p>
                  </div>
                </div>
              </div>
              
              <button className="mt-8 w-full py-3 rounded-xl bg-paper text-caput/60 font-bold text-sm hover:bg-olive hover:text-paper transition-all border border-caput/5">
                View Department Details
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DocumentsView = ({ initialTab = 'All' }: { initialTab?: string }) => {
  const [filter, setFilter] = useState(initialTab);
  const [search, setSearch] = useState('');

  const categories = [
    { id: 'All', label: 'All', type: 'All' },
    { id: 'sdbip', label: 'SDBIP', type: 'SDBIP' },
    { id: 'idp', label: 'IDP', type: 'IDP' },
    { id: 'annual-reports', label: 'Annual Reports', type: 'Annual Report' },
    { id: 'budgets', label: 'Budgets', type: 'Budget' },
    { id: 'financial-statements', label: 'Financial Statements', type: 'Financial Statement' },
    { id: 'performance-agreements', label: 'Performance Agreements', type: 'Performance Agreement' },
    { id: 'performance-reports', label: 'Performance Reports', type: 'Performance Report' },
    { id: 'in-year-reports', label: 'In-Year Reports', type: 'In-Year Report' },
    { id: 'policies', label: 'Policies', type: 'Policy' },
    { id: 'by-laws', label: 'By-Laws', type: 'By-Law' },
  ];

  useEffect(() => {
    setFilter(initialTab);
  }, [initialTab]);
  
  const filteredDocs = DOCUMENTS.filter(doc => {
    const activeCat = categories.find(c => c.id === filter);
    const matchesFilter = filter === 'All' || (activeCat && doc.category === activeCat.type);
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase()) || 
                         doc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="TENDERS & DOCUMENTS" 
        bgImage="/municipality/buffalo.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-caput/5">
          {/* Search & Filter Bar */}
          <div className="p-6 md:p-8 border-b border-caput/5 bg-white">
            <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-caput/40" size={20} />
                <input 
                  type="text" 
                  placeholder="Search by title or reference..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setFilter(cat.id)}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      filter === cat.id 
                        ? 'bg-olive text-paper shadow-lg shadow-olive/20' 
                        : 'bg-paper text-caput/60 hover:bg-caput/5'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper text-caput/40 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-8 py-4">Reference</th>
                  <th className="px-8 py-4">Document Title</th>
                  <th className="px-8 py-4">Category</th>
                  <th className="px-8 py-4">Date Posted</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-caput/5">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-paper transition-colors group">
                    <td className="px-8 py-6 text-sm font-mono text-caput/40">{doc.id}</td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-caput group-hover:text-olive transition-colors">{doc.title}</p>
                      <p className="text-[10px] text-caput/40 mt-1 uppercase font-bold tracking-wider">{doc.size}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold px-3 py-1 bg-caput/5 text-caput/60 rounded-full">
                        {doc.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-caput/60">{doc.date}</td>
                    <td className="px-8 py-6">
                      {doc.status ? (
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                          doc.status === 'Open' ? 'bg-olive/10 text-olive' : 'bg-caput/5 text-caput/40'
                        }`}>
                          {doc.status}
                        </span>
                      ) : (
                        <span className="text-caput/20">—</span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-olive/10 text-olive hover:bg-olive hover:text-paper transition-all">
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-8 py-12 text-center">
                      <div className="flex flex-col items-center text-caput/40">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">No documents found matching your criteria.</p>
                        <button 
                          onClick={() => {setFilter('All'); setSearch('');}}
                          className="mt-4 text-olive font-bold hover:underline"
                        >
                          Clear all filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProcurementView = ({ initialTab = 'tenders' }: { initialTab?: string }) => {
  const [filter, setFilter] = useState(initialTab);
  const [search, setSearch] = useState('');

  const categories = [
    { id: 'tenders', label: 'Tenders', type: 'Tender' },
    { id: 'quotations', label: 'Quotations', type: 'Quotation' },
    { id: 'supply-chain-documents', label: 'Supply Chain Documents', type: 'Supply Chain Document' },
    { id: 'reports', label: 'Reports', type: 'Report' },
    { id: 'public-notices', label: 'Public Notices', type: 'Public Notice' },
  ];

  useEffect(() => {
    setFilter(initialTab);
  }, [initialTab]);
  
  const filteredDocs = DOCUMENTS.filter(doc => {
    const activeCat = categories.find(c => c.id === filter);
    const matchesFilter = activeCat ? doc.category === activeCat.type : false;
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase()) || 
                         doc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="PROCUREMENT" 
        bgImage="/municipality/rhino.avif"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-caput/5">
          {/* Search & Filter Bar */}
          <div className="p-6 md:p-8 border-b border-caput/5 bg-white">
            <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-caput/40" size={20} />
                <input 
                  type="text" 
                  placeholder="Search by title or reference..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setFilter(cat.id)}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      filter === cat.id 
                        ? 'bg-blue-600 text-paper shadow-lg shadow-blue-600/20' 
                        : 'bg-paper text-caput/60 hover:bg-caput/5'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper text-caput/40 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-8 py-4">Reference</th>
                  <th className="px-8 py-4">Document Title</th>
                  <th className="px-8 py-4">Category</th>
                  <th className="px-8 py-4">Date Posted</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-caput/5">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-paper transition-colors group">
                    <td className="px-8 py-6 text-sm font-mono text-caput/40">{doc.id}</td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-caput group-hover:text-blue-600 transition-colors">{doc.title}</p>
                      <p className="text-[10px] text-caput/40 mt-1 uppercase font-bold tracking-wider">{doc.size}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[9px] font-black px-3 py-1 bg-blue-600/5 text-blue-600 rounded-full uppercase tracking-widest">
                        {doc.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-caput/60">{doc.date}</td>
                    <td className="px-8 py-6">
                      {doc.status ? (
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                          doc.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-caput/5 text-caput/40'
                        }`}>
                          {doc.status}
                        </span>
                      ) : (
                        <span className="text-caput/20">—</span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 hover:bg-blue-600 hover:text-paper transition-all">
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-8 py-12 text-center">
                      <div className="flex flex-col items-center text-caput/40">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">No documents found matching your criteria.</p>
                        <button 
                          onClick={() => {setFilter('tenders'); setSearch('');}}
                          className="mt-4 text-blue-600 font-bold hover:underline"
                        >
                          Clear all filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const MediaView = () => {
  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="EVENTS & MEDIA CENTER" 
        bgImage="/municipality/elephant.avif"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Events Section */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Mark Your Calendar</span>
              <h2 className="text-3xl md:text-4xl font-black text-caput tracking-tight uppercase">UPCOMING EVENTS</h2>
            </div>
            <div className="w-1/3 h-px bg-caput/10 hidden md:block"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENTS.map((event) => (
              <motion.div 
                key={event.id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[32px] p-8 shadow-sm border border-caput/5 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-blue-600/10 text-blue-600 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest">
                    {event.category}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center text-blue-600 shadow-sm">
                    <Calendar size={20} />
                  </div>
                </div>
                <h3 className="text-xl font-black text-caput mb-6 uppercase tracking-tight leading-tight">
                  {event.title}
                </h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center text-xs font-bold text-caput/60 uppercase tracking-widest">
                    <Calendar size={14} className="mr-3 text-blue-600" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-xs font-bold text-caput/60 uppercase tracking-widest">
                    <Clock size={14} className="mr-3 text-blue-600" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-xs font-bold text-caput/60 uppercase tracking-widest">
                    <MapPin size={14} className="mr-3 text-blue-600" />
                    {event.location}
                  </div>
                </div>
                <button className="w-full py-4 rounded-2xl bg-caput text-paper font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 transition-colors">
                  Add to Calendar
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main News Feed */}
          <div className="lg:col-span-2 space-y-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black text-caput tracking-tight uppercase">LATEST NEWS</h2>
              <div className="h-px flex-grow mx-8 bg-caput/10 hidden md:block"></div>
            </div>
            
            {NEWS.map((item) => (
              <motion.article 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col md:flex-row group border border-caput/5"
              >
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6 bg-blue-600 text-paper text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                    {item.category}
                  </div>
                </div>
                <div className="md:w-3/5 p-10 flex flex-col justify-center">
                  <div className="flex items-center text-caput/40 text-[10px] font-black uppercase tracking-widest mb-4">
                    <Calendar size={14} className="mr-2 text-blue-600" />
                    {item.date}
                  </div>
                  <h3 className="text-2xl font-black text-caput mb-4 group-hover:text-blue-600 transition-colors leading-tight uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-caput/60 text-sm leading-relaxed mb-8 line-clamp-3">
                    {item.excerpt}
                  </p>
                  <button className="flex items-center text-blue-600 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Read Full Story <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            {/* Gallery Preview */}
            <div className="bg-caput rounded-[40px] p-10 text-paper shadow-xl">
              <h3 className="text-xl font-black mb-8 flex items-center tracking-tight uppercase">
                <ImageIcon className="text-blue-400 mr-3" size={24} />
                PROJECT GALLERY
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {GALLERY.slice(0, 6).map((img) => (
                  <div key={img.id} className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer">
                    <img 
                      src={img.url} 
                      alt={img.caption} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-blue-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Search size={24} className="text-white" />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-5 rounded-2xl border border-paper/20 hover:bg-paper/10 transition-all font-black text-[10px] uppercase tracking-[0.2em]">
                Explore Gallery
              </button>
            </div>

            {/* Social Media Feed Placeholder */}
            <div className="bg-blue-600 rounded-[40px] p-10 text-paper shadow-xl text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Facebook size={32} />
              </div>
              <h3 className="text-xl font-black mb-4 uppercase tracking-tight">STAY CONNECTED</h3>
              <p className="text-sm opacity-80 mb-8 leading-relaxed">Follow us on social media for real-time updates and community engagement.</p>
              <div className="flex justify-center gap-4">
                <button className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Twitter size={20} />
                </button>
                <button className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Instagram size={20} />
                </button>
              </div>
            </div>

            {/* Public Notices */}
            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-caput/5">
              <h3 className="text-xl font-black text-caput mb-8 uppercase tracking-tight">PUBLIC NOTICES</h3>
              <div className="space-y-8">
                {[
                  { title: 'Water Interruption Notice: Ward 5', date: 'March 12, 2024' },
                  { title: 'Public Participation Meeting: Budget 2024', date: 'March 15, 2024' },
                  { title: 'Electricity Maintenance Schedule', date: 'March 18, 2024' }
                ].map((notice, i) => (
                  <div key={i} className="flex gap-5 group cursor-pointer">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-paper transition-all">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-caput group-hover:text-blue-600 transition-colors leading-tight uppercase tracking-tight">{notice.title}</h4>
                      <p className="text-[10px] text-caput/40 font-black uppercase tracking-widest mt-2">{notice.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-4 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:underline">
                View All Notices
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VacanciesView = () => {
  const [search, setSearch] = useState('');
  
  const filteredDocs = DOCUMENTS.filter(doc => {
    const matchesFilter = doc.category === 'Vacancy';
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase()) || 
                         doc.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="VACANCIES" 
        bgImage="/municipality/leopard.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-caput/5">
          {/* Search Bar */}
          <div className="p-6 md:p-8 border-b border-caput/5 bg-white">
            <div className="relative w-full lg:w-96 mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-caput/40" size={20} />
              <input 
                type="text" 
                placeholder="Search vacancies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper text-caput/40 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-8 py-4">Reference</th>
                  <th className="px-8 py-4">Position Title</th>
                  <th className="px-8 py-4">Closing Date</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-caput/5">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-paper transition-colors group">
                    <td className="px-8 py-6 text-sm font-mono text-caput/40">{doc.id}</td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-caput group-hover:text-olive transition-colors">{doc.title}</p>
                      <p className="text-[10px] text-caput/40 mt-1 uppercase font-bold tracking-wider">{doc.size}</p>
                    </td>
                    <td className="px-8 py-6 text-sm text-caput/60">{doc.closingDate}</td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                        doc.status === 'Open' ? 'bg-olive/10 text-olive' : 'bg-caput/5 text-caput/40'
                      }`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-olive/10 text-olive hover:bg-olive hover:text-paper transition-all">
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-12 text-center">
                      <div className="flex flex-col items-center text-caput/40">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">No vacancies found matching your criteria.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactsView = () => {
  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="CONTACT US" 
        bgImage="/municipality/buffalo.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[32px] shadow-xl border border-caput/5">
              <div className="w-12 h-12 bg-olive/10 text-olive rounded-2xl flex items-center justify-center mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-black text-caput mb-2 uppercase tracking-tight">Phone</h3>
              <p className="text-caput/60 text-sm mb-4">Call us during office hours (Mon-Fri: 08:00 - 16:00)</p>
              <p className="text-lg font-bold text-caput">+27 35 838 8500</p>
            </div>

            <div className="bg-white p-8 rounded-[32px] shadow-xl border border-caput/5">
              <div className="w-12 h-12 bg-olive/10 text-olive rounded-2xl flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-black text-caput mb-2 uppercase tracking-tight">Email</h3>
              <p className="text-caput/60 text-sm mb-4">Send us an email anytime and we will get back to you.</p>
              <p className="text-lg font-bold text-caput">info@big5hlabisa.gov.za</p>
            </div>

            <div className="bg-white p-8 rounded-[32px] shadow-xl border border-caput/5">
              <div className="w-12 h-12 bg-olive/10 text-olive rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-black text-caput mb-2 uppercase tracking-tight">Address</h3>
              <p className="text-caput/60 text-sm mb-4">Visit our main offices in Hlabisa.</p>
              <p className="text-lg font-bold text-caput leading-relaxed">
                Lot 808, Off Main Road<br />Hlabisa, 3937<br />KwaZulu-Natal
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-xl border border-caput/5">
              <h2 className="text-3xl font-black text-caput mb-8 uppercase tracking-tight">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-caput/40 ml-4">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-caput/40 ml-4">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-caput/40 ml-4">Subject</label>
                  <input 
                    type="text" 
                    placeholder="How can we help you?"
                    className="w-full px-6 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-caput/40 ml-4">Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Your message here..."
                    className="w-full px-6 py-4 bg-paper border-none rounded-2xl text-sm focus:ring-2 focus:ring-olive outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-olive text-paper rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-olive-light transition-all shadow-lg shadow-olive/20">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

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
            {view === 'home' && <HomeView setView={setView} />}
            {view === 'departments' && <DepartmentsView />}
            {view === 'documents' && <DocumentsView initialTab={subView || 'All'} />}
            {(view === 'news' || view === 'media') && <MediaView />}
            {view === 'procurement' && <ProcurementView initialTab={subView || 'tenders'} />}
            {view === 'vacancies' && <VacanciesView />}
            {view === 'contacts' && <ContactsView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
