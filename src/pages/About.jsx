// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Target, Heart, Award, Users, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-slate-50 pb-24">
      {/* Page Header */}
      <div className="relative bg-slate-900 py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=2070" alt="About Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl md:text-6xl font-black text-white mb-6">
            About Nav Sonanchal
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            Discover our journey, our mission, and the core values that drive our commitment to excellence.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-200 rounded-3xl transform rotate-3 opacity-50" />
              <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2000" alt="School Building" className="relative rounded-3xl shadow-2xl z-10 w-full object-cover aspect-video" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6">Our Inspiring Journey</h2>
            <div className="space-y-6 text-lg text-slate-600 font-medium leading-relaxed">
              <p>
                Nav Sonanchal Higher Secondary School was established with a singular vision: to bring world-class education to Khutar, Singrauli. We believed that every child deserves access to a learning environment that nurtures their innate potential.
              </p>
              <p>
                Over the years, our institution has grown from a humble beginning to a recognized center of excellence. Our journey is paved with the success stories of our alumni who have excelled in various fields across the globe.
              </p>
              <p>
                Today, we stand proud as a pillar of educational integrity, equipped with modern infrastructure and a team of dedicated educators who treat teaching not just as a profession, but as a calling.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-white py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-50 rounded-3xl p-10 border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-amber-500"><Target size={120} /></div>
              <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-8 relative z-10 shadow-lg shadow-amber-500/30">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 relative z-10">Our Mission</h3>
              <p className="text-lg text-slate-600 leading-relaxed font-medium relative z-10">
                To provide a stimulating learning environment with a technological orientation, which maximizes individual potential and ensures students of all ability levels are well equipped to meet the challenges of education, work, and life.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-slate-900 rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-white"><Star size={120} /></div>
              <div className="w-16 h-16 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-8 relative z-10 shadow-lg shadow-orange-500/30">
                <Star size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 relative z-10">Our Vision</h3>
              <p className="text-lg text-slate-300 leading-relaxed font-medium relative z-10">
                To be a premier educational institution recognized globally for academic excellence and for developing leaders who are compassionate, intellectually curious, and ethically grounded.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-600 font-bold mb-6 text-sm uppercase tracking-widest">
          The Pillars
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-16">Our Core Values</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Award, title: 'Excellence', desc: 'Striving for the highest standards in everything we do.' },
            { icon: Heart, title: 'Integrity', desc: 'Acting with honesty and strong moral principles.' },
            { icon: Users, title: 'Inclusivity', desc: 'Embracing diversity and fostering a sense of belonging.' },
            { icon: BookOpen, title: 'Curiosity', desc: 'Encouraging a lifelong passion for continuous learning.' }
          ].map((value, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-500 to-orange-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                <value.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
              <p className="text-slate-600 font-medium leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;