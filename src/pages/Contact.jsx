// src/pages/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative z-10 text-4xl md:text-5xl font-black text-white mb-4">
          Contact Us
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="relative z-10 text-slate-300 max-w-2xl mx-auto font-medium text-lg">
          We are here to help. Reach out for admissions, inquiries, or any other information.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Our Campus</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Nav Sonanchal Higher Secondary School<br/>
                Khutar, Singrauli<br/>
                Madhya Pradesh, 486886<br/>
                India
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Phone size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
              <p className="text-slate-600 font-medium">+91 98765 43210</p>
              <p className="text-slate-600 font-medium">+91 91234 56789</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Mail size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
              <p className="text-slate-600 font-medium">info@navsonanchal.edu.in</p>
              <p className="text-slate-600 font-medium">admissions@navsonanchal.edu.in</p>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Send us a Message</h2>
            <p className="text-slate-500 font-medium mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Form submitted successfully!"); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                  <input type="text" required className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                  <input type="text" required className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input type="email" required className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                <select className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors">
                  <option>General Inquiry</option>
                  <option>Admissions</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
                <textarea rows="5" required className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-amber-500 focus:ring-0 transition-colors resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="w-full bg-slate-900 hover:bg-amber-500 text-white font-bold py-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 text-lg">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
