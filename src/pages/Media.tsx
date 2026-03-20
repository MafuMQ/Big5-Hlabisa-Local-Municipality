import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Clock, MapPin, ArrowRight, Search,
  Image as ImageIcon, Facebook, Twitter, Instagram, FileText
} from 'lucide-react';
import { NEWS, GALLERY, EVENTS } from '../constants';
import { Hero } from '../components/Hero';
import elephantImg from '../assets/municipality/elephant.avif';

export const Media: React.FC = () => {
  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="EVENTS & MEDIA CENTER" 
        bgImage={elephantImg}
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

            {/* Social Media Feed */}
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
