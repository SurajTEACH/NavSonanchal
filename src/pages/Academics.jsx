// src/pages/Academics.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Book, Microscope, Code, Globe, Palette, Calculator, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Academics = () => {
  const departments = [
    { icon: Microscope, name: 'Department of Sciences', desc: 'Advanced Physics, Chemistry, and Biology laboratories equipped with modern apparatus for hands-on learning.', color: 'text-blue-500', bg: 'bg-blue-50', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Calculator, name: 'Department of Mathematics', desc: 'Comprehensive curriculum covering Algebra, Calculus, and Statistics to build strong analytical foundations.', color: 'text-emerald-500', bg: 'bg-emerald-50', gradient: 'from-emerald-500 to-teal-500' },
    { icon: Globe, name: 'Humanities & Social Sciences', desc: 'Deep dives into History, Geography, and Sociology to understand the world and our place in it.', color: 'text-amber-500', bg: 'bg-amber-50', gradient: 'from-amber-500 to-orange-500' },
    { icon: Code, name: 'Technology & IT', desc: 'Cutting-edge computer science curriculum including programming, robotics, and digital literacy.', color: 'text-purple-500', bg: 'bg-purple-50', gradient: 'from-purple-500 to-indigo-500' },
    { icon: Book, name: 'Languages', desc: 'Proficiency in English, Hindi, and regional languages focusing on literature and communication.', color: 'text-pink-500', bg: 'bg-pink-50', gradient: 'from-pink-500 to-rose-500' },
    { icon: Palette, name: 'Arts & Culture', desc: 'Fostering creativity through Fine Arts, Music, Drama, and cultural studies programs.', color: 'text-orange-500', bg: 'bg-orange-50', gradient: 'from-orange-500 to-red-500' }
  ];

  return (
    <div className="bg-slate-50 pb-24">
      {/* Page Header */}
      <div className="relative bg-slate-900 py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070" alt="Academics" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl md:text-6xl font-black text-white mb-6">
            Academic Excellence
          </motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
            A comprehensive curriculum designed to challenge, inspire, and prepare students for a rapidly changing world.
          </motion.p>
        </div>
      </div>

      {/* Curriculum Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-white rounded-[3rem] p-8 sm:p-16 shadow-xl border border-slate-100 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 font-bold mb-6 text-sm uppercase tracking-widest">
              Our Approach
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6 leading-tight">
              Learning Beyond the Classroom
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              At Nav Sonanchal, we believe education is not merely about accumulating facts, but about developing the capacity to think critically, solve problems creatively, and act compassionately. Our curriculum is aligned with national standards while incorporating innovative global teaching methodologies.
            </p>
            <ul className="space-y-4 font-medium text-slate-700">
              <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">1</span> Student-centric learning environment</li>
              <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">2</span> Focus on practical and experiential learning</li>
              <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">3</span> Continuous comprehensive evaluation</li>
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022" alt="Students studying" className="rounded-3xl shadow-lg w-full object-cover" />
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">Academic Departments</h2>
          <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
            Explore our specialized faculties dedicated to providing in-depth knowledge and skills in various disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden">
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${dept.gradient}`} />
              
              <div className={`w-16 h-16 ${dept.bg} ${dept.color} rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                <dept.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{dept.name}</h3>
              <p className="text-slate-600 font-medium leading-relaxed">{dept.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 mt-24">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-10 sm:p-14 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-white"><GraduationCap size={150} /></div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6 relative z-10">Start Your Academic Journey</h2>
          <p className="text-lg text-slate-300 font-medium mb-10 relative z-10">
            Admissions for the upcoming academic year are now open. Secure your child's future today.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-white rounded-full font-bold text-lg hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/30 transition-all relative z-10">
            Enroll Now <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Academics;
