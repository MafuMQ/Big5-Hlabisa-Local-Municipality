import React from 'react';
import { motion } from 'motion/react';
import { 
  Phone, Shield, Heart, Calendar, ArrowRight, Download,
  FileText, Edit, Wallet, Megaphone, Image as ImageIcon, Users
} from 'lucide-react';
import { NEWS, GALLERY, DOCUMENTS } from '../constants';
import backgroundImg from '../assets/images/background.avif';
import mayorImg from '../assets/images/mayor.jpg';

interface HomeProps {
  setView: (v: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="bg-paper">
      {/* Main Hero Banner */}
      <div className="relative h-[60vh] flex items-center overflow-hidden bg-caput">
        <div className="absolute inset-0 z-0">
          <img 
            src={backgroundImg} 
            alt="Municipality Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Mayor's Foreword Section */}
      <section className="relative z-20 -mt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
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
                    src={mayorImg} 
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

      {/* Weather Section */}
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

      {/* Latest Tenders Section */}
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
            <div className="flex justify-center gap-2 mt-4">
              <div className="w-12 h-1 bg-blue-600 rounded-full"></div>
              <div className="w-4 h-1 bg-caput/10 rounded-full"></div>
              <div className="w-4 h-1 bg-caput/10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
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
                className="relative overflow-hidden rounded-[32px] group cursor-pointer aspect-square"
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
