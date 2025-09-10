'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Users, Star, Calendar, MapPin, ArrowRight, Flower, Heart } from 'lucide-react';

export default function Modern3DCourseCards() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const courses = [
    {
      id: '200hr',
      title: '200 Hour Yoga Teacher Training',
      subtitle: 'Foundation Program',
      duration: '28 Days',
      students: '12-16',
      rating: 4.9,
      price: '$1,299',
      location: 'All Locations',
      image: 'https://images.pexels.com/photos/1051840/pexels-photo-1051840.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Begin your transformative journey with our comprehensive 200-hour program, blending traditional Hatha, Vinyasa, and Kerala Ayurveda practices.',
      features: ['Yoga Alliance Certified', 'Ayurveda Integration', 'Daily Meditation', 'Sanskrit Philosophy'],
      gradient: 'from-emerald-400 to-teal-500',
      href: '/course/200-Hrs-Courses'
    },
    {
      id: '300hr',
      title: '300 Hour Advanced Training',
      subtitle: 'Mastery Program',
      duration: '35 Days',
      students: '8-12',
      rating: 4.8,
      price: '$1,899',
      location: 'CliffSide & BeachSide',
      image: 'https://images.pexels.com/photos/3823543/pexels-photo-3823543.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Deepen your practice with advanced asanas, pranayama techniques, and specialized Kerala traditional healing methods.',
      features: ['Advanced Alignment', 'Teaching Methodology', 'Anatomy & Physiology', 'Business Skills'],
      gradient: 'from-blue-400 to-cyan-500',
      href: '/course/300-Hrs-Course'
    },
    {
      id: 'meditation',
      title: '100 Hour Meditation Training',
      subtitle: 'Mindfulness Mastery',
      duration: '14 Days',
      students: '6-10',
      rating: 5.0,
      price: '$899',
      location: 'LakeSide Tranquility',
      image: 'https://images.pexels.com/photos/3823544/pexels-photo-3823544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Immerse yourself in ancient meditation practices amidst Kerala\'s serene backwaters and sacred groves.',
      features: ['Silent Retreats', 'Vipassana Training', 'Chakra Balancing', 'Sound Healing'],
      gradient: 'from-purple-400 to-pink-500',
      href: '/course/100-Hrs-Meditation-Course'
    },
    {
      id: 'prenatal',
      title: '85 Hour Prenatal Yoga',
      subtitle: 'Sacred Motherhood',
      duration: '12 Days',
      students: '4-8',
      rating: 4.9,
      price: '$799',
      location: 'BeachSide Serenity',
      image: 'https://images.pexels.com/photos/3823435/pexels-photo-3823435.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Specialized training for supporting women through pregnancy and postpartum with gentle Kerala yoga traditions.',
      features: ['Prenatal Safety', 'Postpartum Recovery', 'Baby Yoga', 'Ayurvedic Nutrition'],
      gradient: 'from-rose-400 to-orange-500',
      href: '/course/85-Pre&Postal-Course'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 kerala-pattern-lotus opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Flower className="w-6 h-6 text-emerald-600" />
            <span className="text-emerald-600 font-medium tracking-wider uppercase text-sm">Sacred Learning</span>
            <Flower className="w-6 h-6 text-emerald-600" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your Life with
            <span className="block text-gradient">Authentic Kerala Yoga</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover ancient wisdom in modern settings. Our certification programs blend traditional Kerala yoga 
            with contemporary teaching methods in breathtaking natural environments.
          </p>
        </motion.div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
              onMouseEnter={() => setHoveredCard(course.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card Container with 3D Effect */}
              <motion.div
                className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500"
                whileHover={{ 
                  y: -10,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.02
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.gradient} opacity-80`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute top-4 right-4"
                  animate={hoveredCard === course.id ? { 
                    y: [0, -10, 0], 
                    rotate: [0, 5, -5, 0] 
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-white/70" />
                </motion.div>

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  {/* Top Section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-md rounded-full px-3 py-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white font-semibold text-sm">{course.rating}</span>
                      </div>
                      <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1">
                        <span className="text-white font-semibold text-sm">{course.price}</span>
                      </div>
                    </div>

                    <motion.h3 
                      className="text-2xl font-bold text-white mb-2 leading-tight"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {course.title}
                    </motion.h3>
                    <p className="text-emerald-200 font-medium mb-4">{course.subtitle}</p>
                    <p className="text-gray-200 text-sm leading-relaxed mb-6">{course.description}</p>
                  </div>

                  {/* Bottom Section */}
                  <div className="space-y-4">
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2 text-white/90">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-white/90">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{course.students}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-white/90 col-span-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{course.location}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-1">
                      {course.features.slice(0, 2).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full"></div>
                          <span className="text-xs">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Link
                      href={course.href}
                      className="group/btn relative w-full flex items-center justify-center px-6 py-3 bg-white/90 hover:bg-white text-gray-900 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <span className="relative z-10 flex items-center">
                        Learn More
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl opacity-0 group-hover/btn:opacity-20 transition-opacity"></div>
                    </Link>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)`,
                    animation: hoveredCard === course.id ? 'shimmer 2s ease-in-out infinite' : 'none'
                  }}
                />

                {/* 3D Edge Highlight */}
                <div className="absolute inset-0 rounded-3xl border border-white/20 group-hover:border-white/40 transition-colors duration-500"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-lg text-gray-600 mb-6">
            Not sure which program is right for you? 
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Get Free Consultation
            <Calendar className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </div>

      {/* Custom Styles for Shimmer Effect */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(100%) rotate(45deg); }
        }
      `}</style>
    </section>
  );
}