// src/layout/MainPage/Landing.jsx
import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Landing = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50">
      {/* Top Bar - hidden on mobile */}
      <div className="hidden lg:flex justify-between items-center px-8 py-2 bg-slate-900 text-slate-300 text-sm">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2"><Phone size={14} className="text-amber-400" /> +91 98765 43210</span>
          <span className="flex items-center gap-2"><Mail size={14} className="text-amber-400" /> info@navsonanchal.edu.in</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2"><MapPin size={14} className="text-amber-400" /> Khutar, Singrauli, MP</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden bg-slate-50 border border-slate-100">
                {/* Logo Image Placeholder */}
                <img 
                  src="https://img.freepik.com/premium-vector/education-school-logo-design-template_105228-360.jpg?w=150" 
                  alt="School Logo" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 leading-tight">Nav Sonanchal</span>
                <span className="text-[10px] sm:text-xs font-bold text-amber-600 tracking-widest">HIGHER SECONDARY SCHOOL</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-bold tracking-wide transition-colors hover:text-amber-600 ${
                    location.pathname === link.path ? 'text-amber-600' : 'text-slate-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all">
                Admissions Open
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-slate-700" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 bg-black/60 z-[60] lg:hidden backdrop-blur-sm" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', bounce: 0, duration: 0.4 }} className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white z-[70] lg:hidden flex flex-col shadow-2xl">
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <span className="text-xl font-black text-slate-900">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-600">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-4 px-6 space-y-2">
                {navLinks.map((link) => (
                  <Link key={link.name} to={link.path} className={`block py-3 text-lg font-bold border-b border-slate-50 ${location.pathname === link.path ? 'text-amber-600' : 'text-slate-700'}`}>
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="p-6 bg-slate-50">
                <Link to="/contact" className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg shadow-lg">
                  Apply Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-900 pt-20 pb-10 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden bg-white border-2 border-slate-700">
                  <img 
                    src="https://img.freepik.com/premium-vector/education-school-logo-design-template_105228-360.jpg?w=150" 
                    alt="School Logo" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black text-white leading-tight">Nav Sonanchal</span>
                  <span className="text-[10px] font-bold text-amber-500 tracking-widest">HIGHER SECONDARY SCHOOL</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Empowering minds and shaping the future. Nav Sonanchal is committed to providing world-class education in Khutar, Singrauli with modern facilities and expert faculty.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2 text-sm font-medium">
                      <ChevronRight size={14} /> {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> Academics</h3>
              <ul className="space-y-3">
                {['Primary Education', 'Middle School', 'High School (Science)', 'High School (Arts)', 'High School (Commerce)'].map(prog => (
                  <li key={prog} className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <ChevronRight size={14} /> {prog}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-amber-500 mt-1 shrink-0" />
                  <span className="text-sm text-slate-400 leading-relaxed">Nav Sonanchal Higher Secondary School, Khutar, Singrauli, Madhya Pradesh, 486886</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-amber-500 shrink-0" />
                  <span className="text-sm text-slate-400">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-amber-500 shrink-0" />
                  <span className="text-sm text-slate-400">info@navsonanchal.edu.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Nav Sonanchal Higher Secondary School. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;