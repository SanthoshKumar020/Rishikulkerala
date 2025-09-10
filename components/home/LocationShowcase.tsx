'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Waves, Mountain, TreePine, ArrowRight, Star, Users, Calendar } from 'lucide-react';

export default function LocationShowcase() {
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const locations = [
    {
      id: 'beachside',
      name: 'BeachSide Retreat',
      subtitle: 'Where Ocean Meets Serenity',
      description: 'Experience yoga with the sound of waves as your backdrop. Our beachside location offers the perfect blend of traditional Kerala coastal beauty and modern wellness facilities.',
      icon: Waves,
      color: 'from-blue-500 to-cyan-400',
      accentColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      image: 'https://images.pexels.com/photos/1051840/pexels-photo-1051840.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Ocean View Studios', 'Beach Meditation', 'Ayurvedic Spa', 'Traditional Kerala Cuisine'],
      stats: { courses: 8, retreats: 5, rating: 4.9 },
      href: '/about-kerala'
    },
    {
      id: 'cliffside',
      name: 'CliffSide Sanctuary',
      subtitle: 'Elevated Consciousness',
      description: 'Perched on dramatic cliffs overlooking the Arabian Sea, this location provides breathtaking views and an elevated spiritual experience in the heart of Kerala.',
      icon: Mountain,
      color: 'from-emerald-500 to-teal-400',
      accentColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      image: 'https://images.pexels.com/photos/3823543/pexels-photo-3823543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Cliff-top Studios', 'Sunrise Yoga', 'Meditation Caves', 'Organic Gardens'],
      stats: { courses: 8, retreats: 5, rating: 4.8 },
      href: '/about-kerala'
    },
    {
      id: 'lakeside',
      name: 'LakeSide Haven',
      subtitle: 'Tranquil Waters, Peaceful Mind',
      description: 'Nestled beside pristine backwaters, our lakeside retreat offers ultimate tranquility surrounded by lush tropical vegetation and traditional Kerala houseboat culture.',
      icon: TreePine,
      color: 'from-green-500 to-lime-400',
      accentColor: 'text-green-600',
      bgColor: 'bg-green-50',
      image: 'https://images.pexels.com/photos/3823544/pexels-photo-3823544.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Lakeside Pavilions', 'Backwater Cruises', 'Bird Watching', 'Coconut Groves'],
      stats: { courses: 8, retreats: 5, rating: 4.9 },
      href: '/about-kerala'
    }
  ];

  return (
    <section id="locations" className="py-24 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our Three Sacred
            <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Yoga Destinations
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Each location offers a unique connection to Kerala's natural beauty, 
            providing the perfect environment for your yoga journey and spiritual awakening.
          </motion.p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => {
            const IconComponent = location.icon;
            return (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`group relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 ${
                  hoveredLocation === location.id ? 'scale-105 shadow-3xl' : ''
                }`}
                onMouseEnter={() => setHoveredLocation(location.id)}
                onMouseLeave={() => setHoveredLocation(null)}
              >
                {/* Background Image */}
                <div className="relative h-[600px] overflow-hidden">
                  <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent`}></div>
                  
                  {/* Kerala Pattern Overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div 
                      className="w-full h-full bg-repeat-y"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.3'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: '40px 40px'
                      }}
                    ></div>
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Top Content */}
                  <div className="flex items-start justify-between">
                    <motion.div
                      className={`p-3 rounded-2xl ${location.bgColor} backdrop-blur-sm`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className={`w-8 h-8 ${location.accentColor}`} />
                    </motion.div>
                    
                    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-md rounded-full px-3 py-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white font-semibold">{location.stats.rating}</span>
                    </div>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-6">
                    <div>
                      <motion.h3 
                        className="text-3xl font-bold text-white mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {location.name}
                      </motion.h3>
                      <p className="text-emerald-200 font-medium text-lg mb-4">
                        {location.subtitle}
                      </p>
                      <p className="text-gray-200 leading-relaxed">
                        {location.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      {location.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-center space-x-2 text-white/90"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.1) }}
                          viewport={{ once: true }}
                        >
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          <span className="text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1 text-white/80">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{location.stats.courses} Courses</span>
                        </div>
                        <div className="flex items-center space-x-1 text-white/80">
                          <Users className="w-4 h-4" />
                          <span className="text-sm">{location.stats.retreats} Retreats</span>
                        </div>
                      </div>
                      
                      <Link
                        href={location.href}
                        className={`group/btn relative px-6 py-2 bg-gradient-to-r ${location.color} rounded-full text-white font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105`}
                      >
                        <span className="relative z-10 flex items-center">
                          Explore
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 rounded-full blur opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Hover Effect Ring */}
                <motion.div
                  className="absolute inset-0 border-4 border-white/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={hoveredLocation === location.id ? { scale: [1, 1.02, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-xl text-gray-600 mb-8">
            Can't decide? Let us help you choose the perfect location for your journey.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Get Personalized Recommendation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
