import React, { useState } from 'react';
import { Search, Download } from 'lucide-react';
import { DOCUMENTS } from '../constants';
import { Hero } from '../components/Hero';
import leopardImg from '../assets/municipality/leopard.jpg';

export const Vacancies: React.FC = () => {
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
        bgImage={leopardImg}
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
                  <th className="px-8 py-4">Position</th>
                  <th className="px-8 py-4">Closing Date</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-caput/5">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-paper transition-colors group">
                    <td className="px-8 py-6 text-sm font-mono text-caput/40">{doc.id}</td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-caput group-hover:text-olive transition-colors">{doc.title}</p>
                      <p className="text-[10px] text-caput/40 mt-1 uppercase font-bold tracking-wider">{doc.category}</p>
                    </td>
                    <td className="px-8 py-6 text-sm text-caput/60">{doc.closingDate || doc.date}</td>
                    <td className="px-8 py-6 text-right">
                      <button className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-olive/10 text-olive hover:bg-olive hover:text-paper transition-all">
                        <Download size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-12 text-center text-caput/40">
                      No vacancies currently available.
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
