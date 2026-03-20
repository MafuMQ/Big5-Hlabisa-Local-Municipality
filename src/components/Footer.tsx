import React from 'react';
import { Phone, Mail, MapPin, ChevronRight, Facebook, Twitter, Instagram } from 'lucide-react';
import logoImg from '../assets/images/logo.gif';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D1B2A] text-paper pt-24 pb-12 border-t border-paper/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-paper rounded-full overflow-hidden flex items-center justify-center mr-4">
                <img src={logoImg} alt="Logo" className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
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
