"use client";

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

// Custom Lotus icon component
const Lotus = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path d="M12 21c4.5-2.5 7-6.5 7-10.5C19 6.5 16.5 3 12 3S5 6.5 5 10.5C5 14.5 7.5 18.5 12 21z" stroke="currentColor" strokeWidth="2" />
    <path d="M12 17c2.5-1.5 4-4 4-6.5C16 7.5 14.5 5 12 5S8 7.5 8 10.5C8 13 9.5 15.5 12 17z" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// Location data with your images
const locations: LocationData[] = [
  {
    id: 'north',
    name: 'North Cliff',
    displayName: 'Cliff-side Varkala',
    image: '/hmbg.jpg',
    description: 'Perched high above the Arabian Sea, experience yoga with breathtaking cliff views, ocean sunsets, and natural caves',
    features: ['Ocean Views', 'Sunset Sessions', 'Natural Caves'],
    href: '/cliffside'
  },
  {
    id: 'south',
    name: 'South Cliff',
    displayName: 'Beach-side Varkala',
    image: '/Keralang.jpg',
    description: 'Practice yoga directly on pristine beaches with the sound of waves, beach access, and Ayurvedic spa facilities',
    features: ['Beach Access', 'Sunrise Yoga', 'Ayurveda Spa'],
    href: '/beachside'
  },
  {
    id: 'paravur',
    name: 'Paravur',
    displayName: 'Lake-side Varkala',
    image: '/food1.jpg',
    description: 'Serene lakeside setting surrounded by lush tropical vegetation, meditation gardens, and bird watching areas',
    features: ['Lake Views', 'Bird Watching', 'Meditation Gardens'],
    href: '/lakeside'
  }
];

interface LocationData {
  id: string;
  name: string;
  displayName: string;
  image: string;
  description: string;
  features: string[];
  href: string;
}

export default function Hero() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 150]);

  const handleImageClick = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gray-900">

      {/* Enhanced Floating Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/8"
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${15 + (i * 7)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
              opacity: [0.03, 0.15, 0.03],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 15 + i * 2,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Lotus size={25 + i * 2} />
          </motion.div>
        ))}
      </div>

      {/* Main Title Overlay (when not expanded) */}
      <AnimatePresence>
        {expandedIndex === null && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center text-white max-w-4xl mx-auto px-6">
              <motion.h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 leading-tight whitespace-nowrap bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent"
                initial={{ letterSpacing: '0.1em', opacity: 0 }}
                animate={{ letterSpacing: '0.02em', opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                style={{ wordSpacing: '0.1em', letterSpacing: '0.05em' }}
              >
                Rishikul Yogshala Kerala
              </motion.h1>
              <motion.p
                className="text-lg sm:text-xl md:text-2xl text-yellow-100 font-light mb-6 sm:mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Experience Authentic Yoga Teacher Training in kerala,India
              </motion.p>
              <motion.div
                className="text-sm text-white/70 animate-bounce"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                Click any location below to explore →
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three Image Interactive Layout */}
      <div className="relative z-20 h-screen flex">
        {locations.map((location, index) => {
          const isExpanded = expandedIndex === index;
          const isCollapsed = expandedIndex !== null && !isExpanded;

          return (
            <motion.div
              key={location.id}
              className="relative cursor-pointer overflow-hidden group"
              initial={{ width: '33.333%' }}
              animate={{
                width: isExpanded ? '100%' : isCollapsed ? '0%' : '33.333%',
                opacity: isCollapsed ? 0 : 1,
              }}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              onClick={() => handleImageClick(index)}
              whileHover={!isExpanded ? { scale: 1.02 } : {}}
              style={{ y: parallaxY }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat">
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat transform transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${location.image})` }}
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-all duration-500" />

              {/* Location Label (when not expanded) */}
              <AnimatePresence>
                {!isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 text-white"
                  >
                    <motion.div
                      className="text-center transform group-hover:translate-y-[-10px] transition-transform duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2 text-white">
                        {location.name}
                      </h3>
                      <p className="text-xs sm:text-sm md:text-base text-white/90">
                        {location.displayName}
                      </p>
                      <motion.div
                        className="w-12 h-1 bg-gradient-to-r from-green-400 to-yellow-400 mx-auto mt-3 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.5 }}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="absolute inset-0 flex items-center justify-start z-40"
                  >
                    <div className="max-w-2xl mx-auto px-4 sm:px-6 md:px-8 lg:ml-16 text-white w-full md:w-auto">
                      <motion.h2
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent text-center md:text-left"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                      >
                        {location.name}
                      </motion.h2>

                      <motion.p
                        className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-gray-100 leading-relaxed text-center md:text-left"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                      >
                        {location.description}
                      </motion.p>

                      <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.9 }}
                      >
                        {location.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.1 + featureIndex * 0.1 }}
                            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
                          >
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-sm font-medium">{feature}</span>
                          </motion.div>
                        ))}
                      </motion.div>

                      <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.3 }}
                      >
                        <Link
                          href={location.href}
                          className="group inline-flex items-center px-6 sm:px-8 py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-full shadow-2xl overflow-hidden text-center w-full sm:w-auto"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            Explore {location.name}
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                          </span>
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-green-500"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: '100%' }}
                            transition={{ duration: 0.6 }}
                          />
                        </Link>

                        <button
                          onClick={() => setExpandedIndex(null)}
                          className="px-6 sm:px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm w-full sm:w-auto"
                        >
                          View All Locations
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Hover Effect Border */}
              {!isExpanded && (
                <motion.div
                  className="absolute inset-0 border-4 border-white/0 transition-all duration-300 pointer-events-none"
                  whileHover={{
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                    transition: { duration: 0.3 }
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Dots
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-40">
        <div className="flex space-x-2 sm:space-x-4 bg-black/30 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3">
          {locations.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleImageClick(index)}
              className={`relative transition-all duration-300 touch-manipulation ${
                expandedIndex === index
                  ? 'w-6 h-6 sm:w-4 sm:h-4 bg-white scale-125 rounded-full'
                  : 'w-4 h-4 sm:w-3 sm:h-3 bg-white/50 hover:bg-white/80 rounded-full'
              } min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              {expandedIndex === index && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-white"
                  initial={{ scale: 0.5, opacity: 0.8 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div> */}

      {/* Scroll Indicator */}
      <AnimatePresence>
        {expandedIndex === null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-16 sm:bottom-20 left-1/2 transform -translate-x-1/2 z-30 text-white/80 flex flex-col items-center px-4"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white/60">
                <path d="M12 5v14m7-7l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
            <span className="text-xs sm:text-sm font-light text-center">Scroll to explore more</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
