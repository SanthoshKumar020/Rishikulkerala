'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BookOpen, Heart, Brain, Target, Sparkles } from 'lucide-react';

// Modern Yoga Icons
const YogaIcon = ({ icon, size = 48 }: { icon: string; size?: number }) => (
  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full shadow-sm">
    <span className="text-3xl">{icon}</span>
  </div>
);

// Circular Infographic Component
const CircularInfographic = () => {
  return (
    <div className="relative w-80 h-80 mx-auto mb-16">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 bg-gradient-to-br from-rose-100 via-pink-50 to-purple-50 rounded-full shadow-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              300hrs
            </div>
            <div className="text-xs text-gray-600 font-medium">Certification</div>
          </div>
        </div>
      </div>

      {/* Circular paths */}
      <svg className="w-full h-full absolute inset-0" viewBox="0 0 320 320">
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="100%" stopColor="#ddd6fe" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fce7f3" />
            <stop offset="100%" stopColor="#fbcfe8" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </linearGradient>
          <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        {/* Outer circle */}
        <circle cx="160" cy="160" r="140" fill="url(#gradient1)" stroke="#ddd6fe" strokeWidth="2" className="opacity-30" />

        {/* Inner circle */}
        <circle cx="160" cy="160" r="120" fill="none" stroke="#fbbf24" strokeWidth="0.5" strokeDasharray="5,5" />

        {/* Module indicators */}
        <circle cx="160" cy="20" r="16" fill="#374151" />
        <text x="160" y="26" textAnchor="middle" className="text-white font-semibold text-sm">75h</text>

        <circle cx="300" cy="160" r="16" fill="#7c3aed" />
        <text x="300" y="166" textAnchor="middle" className="text-white font-semibold text-sm">30h</text>

        <circle cx="160" cy="300" r="16" fill="#dc2626" />
        <text x="160" y="306" textAnchor="middle" className="text-white font-semibold text-sm">50h</text>

        <circle cx="20" cy="160" r="16" fill="#059669" />
        <text x="20" y="166" textAnchor="middle" className="text-white font-semibold text-sm">100h</text>

        {/* Connecting lines */}
        <line x1="160" y1="36" x2="160" y2="124" stroke="#6b7280" strokeDasharray="2,2" opacity="0.4" />
        <line x1="284" y1="160" x2="196" y2="160" stroke="#6b7280" strokeDasharray="2,2" opacity="0.4" />
        <line x1="160" y1="284" x2="160" y2="196" stroke="#6b7280" strokeDasharray="2,2" opacity="0.4" />
        <line x1="36" y1="160" x2="124" y2="160" stroke="#6b7280" strokeDasharray="2,2" opacity="0.4" />
      </svg>
    </div>
  );
};

export default function YogaModulesSection() {
  const [isVisible, setIsVisible] = useState(false);

  const modules = [
    {
      id: 'physical',
      title: 'Physical Practice',
      icon: '🧘‍♀️',
      duration: '75hrs',
      description: 'Master Asanas, Pranayama, and traditional Hatha Yoga techniques. Build strength, flexibility, and physical discipline through systematic practice.',
      practices: ['Hatha Yoga Asanas', 'Pranayama Breathing', 'Mudras & Bandhas', 'Traditional Sequences', 'Physical Alignment', 'Energy Flow']
    },
    {
      id: 'mental',
      title: 'Mental Discipline',
      icon: '🌸',
      duration: '30hrs',
      description: 'Develop mental focus, concentration, and inner peace through meditation, mindfulness, and philosophical study of yoga scriptures.',
      practices: ['Mindfulness Meditation', 'Concentration Techniques', 'Yoga Philosophy', 'Self Awareness', 'Stress Management', 'Mental Clarity']
    },
    {
      id: 'spiritual',
      title: 'Spiritual Growth',
      icon: '✨',
      duration: '50hrs',
      description: 'Deepen spiritual awareness and connection to higher consciousness through advanced practices and traditional teaching methodologies.',
      practices: ['Spiritual Practices', 'Advanced Meditation', 'Self-Realization', 'Inner Peace', 'Consciousness Expansion', 'Divine Connection']
    },
    {
      id: 'certification',
      title: 'Teaching & Certification',
      icon: '🎓',
      duration: '100hrs',
      description: 'Complete comprehensive training with internationally recognized certification, preparing you to teach yoga professionally worldwide.',
      practices: ['Teaching Methodology', 'Class Sequencing', 'Student Adjustment', 'Global Certification', 'Professional Ethics', 'Career Development']
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('yoga-modules-section');
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true);
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="yoga-modules-section" className="relative py-20 lg:py-28 bg-gradient-to-br from-lavender-50 via-rose-50 to-peach-50">
      {/* Subtle Mandala Border */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-32 h-32 opacity-5">
          <svg viewBox="0 0 64 64" className="w-full h-full text-rose-300">
            <circle cx="32" cy="32" r="2" fill="currentColor" />
            <circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" strokeWidth="0.3" />
            <circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" strokeWidth="0.2" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 font-sans">
              What's Our Yoga Modules?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover our comprehensive yoga teacher training curriculum designed to transform you from beginner to certified instructor.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          {/* Circular Infographic */}
          <CircularInfographic />

          {/* Module Cards Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16"
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group"
              >
                <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden">
                  {/* Header */}
                  <div className="relative p-6 lg:p-8 bg-gradient-to-br from-white to-gray-50">
                    <div className="flex items-center justify-between mb-4">
                      <YogaIcon icon={module.icon} />
                      <div className="px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-bold rounded-full shadow-md">
                        {module.duration}
                      </div>
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2">
                      {module.title}
                    </h3>
                    <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                      {module.description}
                    </p>
                  </div>

                  {/* Practices Grid */}
                  <div className="p-6 lg:p-8 bg-gray-50">
                    <div className="grid grid-cols-2 gap-2">
                      {module.practices.map((practice, practiceIndex) => (
                        <motion.div
                          key={practice}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.8 + practiceIndex * 0.1, duration: 0.4 }}
                          className="flex items-center text-gray-700 text-xs lg:text-sm"
                        >
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-rose-400 to-blue-500 rounded-full mr-2 flex-shrink-0"></div>
                          <span>{practice}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="inline-block"
            >
              <Link
                href="/curriculum"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-blue-500 hover:from-rose-600 hover:via-pink-600 hover:to-blue-600 text-white font-semibold rounded-full shadow-xl transition-all duration-300 text-lg"
              >
                Explore Our Courses
                <ArrowRight className="w-6 h-6 ml-3" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
