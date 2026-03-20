import React, { useState, useEffect } from 'react';
import { Search, Download, Calendar, ExternalLink } from 'lucide-react';
import { DOCUMENTS } from '../constants';
import { Hero } from '../components/Hero';
import buffaloImg from '../assets/municipality/buffalo.jpg';

interface DocumentsProps {
  initialTab?: string;
}

export const Documents: React.FC<DocumentsProps> = ({ initialTab = 'All' }) => {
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
        bgImage={buffaloImg}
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
                      <span className="text-[9px] font-black px-3 py-1 bg-olive/5 text-olive rounded-full uppercase tracking-widest">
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
