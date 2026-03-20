import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Hero } from '../components/Hero';
import buffaloImg from '../assets/municipality/buffalo.jpg';

export const Contact: React.FC = () => {
  return (
    <div className="bg-paper min-h-screen pb-24">
      <Hero 
        title="CONTACT US" 
        bgImage={buffaloImg}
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
