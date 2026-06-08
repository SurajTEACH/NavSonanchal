// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Trophy, Target, Play, ChevronRight, GraduationCap, Bus, MonitorPlay, HeartPulse, ShieldCheck, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070",
    title: "Empowering Minds",
    subtitle: "Shaping Futures at Nav Sonanchal",
    desc: "Welcome to the premier institution in Khutar, Singrauli dedicated to academic excellence."
  },
  {
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070",
    title: "Modern Infrastructure",
    subtitle: "State-of-the-Art Facilities",
    desc: "Experience learning in interactive smart classrooms and fully equipped laboratories."
  },
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000",
    title: "Holistic Development",
    subtitle: "Beyond the Classroom",
    desc: "We focus on sports, arts, and extracurricular activities for complete personality growth."
  },
  {
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=2000",
    title: "Sporting Excellence",
    subtitle: "Champions in the Making",
    desc: "Dedicated sports facilities and professional coaching for our aspiring athletes."
  }
];

const services = [
  { icon: Bus, title: 'Safe Transport', desc: 'GPS-enabled school buses covering all major routes in Singrauli.' },
  { icon: MonitorPlay, title: 'Smart Classes', desc: 'Digital boards and multimedia learning in every classroom.' },
  { icon: HeartPulse, title: 'Medical Facility', desc: 'In-house clinic with a trained nurse available during school hours.' },
  { icon: ShieldCheck, title: 'CCTV Security', desc: '24/7 camera surveillance ensuring a 100% safe environment.' },
  { icon: BookOpen, title: 'Rich Library', desc: 'Thousands of books, journals, and digital resources for students.' },
  { icon: Trophy, title: 'Sports Coaching', desc: 'Dedicated coaches for football, cricket, basketball, and athletics.' }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="bg-slate-50">
      {/* ─── Hero Slider Section ─── */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img src={slides[currentSlide].image} alt="Campus Slide" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide} 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }} 
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm text-amber-400 text-sm font-bold mb-6 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Admissions Open 2026-27
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight mb-4">
                {slides[currentSlide].title}<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                  {slides[currentSlide].subtitle}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed font-medium">
                {slides[currentSlide].desc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-bold text-lg hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                  Apply Now <ArrowRight size={20} />
                </Link>
                <Link to="/about" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
                  <Play size={20} className="fill-white" /> Watch Video
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 right-10 flex gap-4 z-20 hidden md:flex">
          <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center justify-center transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-amber-500 hover:bg-amber-400 text-white flex items-center justify-center transition-colors shadow-lg shadow-amber-500/30">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-2 transition-all duration-300 rounded-full ${currentSlide === i ? 'w-8 bg-amber-500' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* ─── Highlights Section ─── */}
      <section className="relative z-20 -mt-16 sm:-mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: BookOpen, title: 'Expert Faculty', desc: 'Highly qualified educators dedicated to student success.', color: 'from-blue-600 to-blue-800' },
            { icon: Users, title: 'Modern Facilities', desc: 'State-of-the-art labs, libraries, and sports complexes.', color: 'from-amber-500 to-orange-600' },
            { icon: Trophy, title: 'Proven Results', desc: 'Consistently achieving top board examination results.', color: 'from-emerald-500 to-teal-700' }
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}>
                <item.icon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── School Services / Facilities ─── */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-bold mb-6 text-sm uppercase tracking-widest">
              Premium Amenities
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">Our Services & Facilities</h2>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
              We provide world-class infrastructure and services to ensure a safe, comfortable, and highly productive learning environment for every student.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.05 }}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 border border-slate-100 transition-all duration-300 overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 transform group-hover:scale-150 transition-transform duration-500">
                  <service.icon size={100} className="text-slate-900" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-slate-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{service.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed relative z-10">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About Preview Section ─── */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl translate-x-4 translate-y-4 opacity-50" />
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070" alt="Students learning" className="relative rounded-3xl z-10 w-full object-cover aspect-square shadow-2xl" />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-emerald-100 text-emerald-600 rounded-xl"><Target size={32} /></div>
                  <div>
                    <p className="text-3xl font-black text-slate-900">25+</p>
                    <p className="text-sm font-bold text-slate-500 uppercase">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="flex items-center gap-2 text-amber-600 font-bold tracking-widest text-sm uppercase mb-4">
                <span className="w-8 h-0.5 bg-amber-600" /> Welcome to Nav Sonanchal
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 leading-tight">
                A Legacy of Educational Excellence in Singrauli
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Located in the heart of Khutar, Singrauli, Nav Sonanchal Higher Secondary School has been a beacon of knowledge. We provide a nurturing environment where students are encouraged to innovate, explore, and grow.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  'Holistic approach to education and character building.',
                  'Interactive smart classrooms and modern laboratories.',
                  'Focus on extracurricular activities and sports.',
                  'Safe, secure, and green campus environment.'
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-amber-100 text-amber-600"><Check size={14} /></div>
                    <span className="text-slate-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/about" className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
                Discover More <ChevronRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-24 bg-gradient-to-br from-amber-500 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <GraduationCap size={64} className="mx-auto text-white mb-6" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to shape your child's future?</h2>
          <p className="text-xl text-amber-100 mb-10 font-medium max-w-2xl mx-auto">
            Join the Nav Sonanchal family today. Enrollments for the upcoming academic session are now open.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="px-8 py-4 bg-white text-orange-600 rounded-full font-black text-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              Apply for Admission
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-black text-lg hover:bg-white/10 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Simple check icon component for the list
const Check = ({ size = 24, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

export default Home;
