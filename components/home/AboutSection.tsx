'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// Custom Lotus icon component
const Lotus = ({ size = 24, ...props }: { size?: number; [key: string]: any }) => (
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

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-green-50 via-yellow-50 to-green-50 overflow-hidden">
      {/* Background Image with enhanced overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/food2.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/90 via-yellow-50/70 to-green-50/80" />

      {/* Enhanced Floating Elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3 }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + (i * 6)}%`,
              top: `${15 + (i * 5)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              opacity: [0.05, 0.20, 0.05],
              scale: [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: 30 + i * 3,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Lotus size={30 + i * 2} />
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative Corner Elements */}
      <motion.div
        className="absolute top-8 left-8 text-green-600/30"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        style={isVisible ? {} : { display: 'none' }}
      >
        <Lotus size={60} />
      </motion.div>
      <motion.div
        className="absolute bottom-8 right-8 text-yellow-600/30"
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, delay: 0.7 }}
        style={isVisible ? {} : { display: 'none' }}
      >
        <Lotus size={45} />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Main Title */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 leading-tight mb-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
              An Inner Transformational
            </span>
            <br />
            <span className="text-green-600">Yoga Program In Kerala</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-yellow-600 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Experience Authentic Yoga Teacher Training in India
          </motion.h2>

          {/* Description */}
          <motion.div
            className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <p className="mb-6">
              <span className="font-semibold text-green-700">Rishikul Yogshala</span>, a renowned Yoga Teacher Training School in India, offers an immersive yogic journey in the serene natural beauty of Kerala.
            </p>
            <p className="mb-6">
              Our programs, including the <span className="font-semibold text-green-600">50-Hour, 100-Hour, 200-Hour, and 300-Hour Yoga Teacher Training courses</span>, provide an authentic cultural experience.
            </p>
            <p>
              Designed to recreate the essence of a traditional ashram, our school offers a sanctuary where you can practice yoga and embrace the true yogic lifestyle.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {[
              {
                icon: "🧘‍♀️",
                title: "Authentic Practice",
                description: "Traditional ashrams recreated in modern settings"
              },
              {
                icon: "🌿",
                title: "Natural Beauty",
                description: "Immersive experiences in Kerala's serene landscapes"
              },
              {
                icon: "🏆",
                title: "Certified Training",
                description: "Globally recognized Yoga Alliance certificates"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl sm:text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <Link
              href="/curriculum"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center justify-center"
            >
              <span className="flex items-center gap-2">
                Explore Our Programs
                <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <Link
              href="/about"
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white font-semibold rounded-full transition-all duration-300 inline-flex items-center justify-center"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
