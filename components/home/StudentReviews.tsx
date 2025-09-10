'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, Quote, Flower2, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const reviews = [
  {
    name: 'Carlo',
    course: '200 Hour YTTC - Varkala, Kerala',
    rating: 5,
    image: '/course/carlo.png',
    content:
      "Hi everyone! I'm Carlo from Italy. We're here at Rishikul Yogshala Kerala for our 200-hour yoga teacher training course in Varkala, Kerala and it's been an amazing experience! The location is beautiful, the school is well-organized and our accommodation is really comfortable with a stunning view. We're truly enjoying our time here.",
    title: "Life-Changing Journey"
  },
  {
    name: 'Sophia',
    course: '200 Hour YTTC - Paravur, Kerala',
    rating: 5,
    image: '/course/sophia.jpg',
    content:
      "Hello everyone! I highly recommend the 200-hour Yoga Teacher Training at Rishikul Yogshala in Paravur, Kerala. It was an amazing experience with inspiring teachers and a warm, supportive community. The training was transformative and filled with love and learning.",
    title: "Transformative Experience"
  },
  {
    name: 'Mihai',
    course: '300 Hour YTTC - Rishikul Yogshala',
    rating: 5,
    image: '/course/Mihai.jpg',
    content:
      "Hi, I'm Mihai, and I completed the 300-hour Yoga Teacher Training at Rishikul Yogshala—an unforgettable experience. The classes were physically challenging and deeply rewarding, pushing me to grow every day. Hatha yoga sessions stood out as creative and powerful.",
    title: "Unforgettable Practice"
  },
  {
    name: 'Sarah Chen',
    course: '100 Hour YTTC - Online Program',
    rating: 5,
    image: '/home/Teacher1.jpg',
    content:
      "The online yoga teacher training program exceeded all my expectations. The virtual sessions were incredibly engaging, and despite being remote, I felt deeply connected to both the instructors and fellow students. The spiritual guidance was profound.",
    title: "Virtual Bliss"
  },
  {
    name: 'Raj Kumar',
    course: '500 Hour RYTC - Beachside Retreat',
    rating: 5,
    image: '/home/Teacher2.jpg',
    content:
      "The 500-hour program was the pinnacle of my yoga journey. The beachside setting provided the perfect backdrop for deep meditation and self-reflection. The advanced asanas and philosophy were taught with such clarity and compassion.",
    title: "Ultimate Transformation"
  }
];

export default function StudentReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextReview = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevReview = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const goToReview = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
             style={{
               background: 'linear-gradient(135deg, #F7FFFC 0%, #FFF8D6 25%, #F7FFFC 50%, #FFF8D6 75%, #F7FFFC 100%)'
             }}>
      {/* Spiritual Background Elements */}
      <div className="absolute inset-0 opacity-10">
        {/* Floating Lotus Flowers */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <Flower2 size={40 + i * 8} className="text-green-200/30" />
          </motion.div>
        ))}

        {/* Soft Color Overlay */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at 30% 70%, rgba(34, 197, 94, 0.08) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(252, 211, 77, 0.08) 0%, transparent 50%)'
        }} />
      </div>

      {/* Floating Gradient Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'linear-gradient(135deg, #F7FFFC, #FFF8D6)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full opacity-25 blur-3xl"
        style={{
          background: 'linear-gradient(135deg, #FFF8D6, #F7FFFC)'
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-50 to-yellow-50 rounded-full border border-green-100 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Flower2 className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-600 tracking-wide uppercase">
              Student Testimonials
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Stories of
            <span className="block font-semibold bg-gradient-to-r from-green-600 via-yellow-600 to-green-700 bg-clip-text text-transparent">
              Transformation
            </span>
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Real stories from our yoga community - each journey unique, each transformation profound,
            each voice a testament to the power of authentic practice.
          </motion.p>

          {/* Elegant divider */}
          <motion.div
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-200"></div>
            <Star className="w-6 h-6 text-green-600" />
            <div className="w-12 h-px bg-gradient-to-r from-green-200 to-transparent"></div>
          </motion.div>
        </motion.div>

        {/* Main Carousel Container */}
        <div className="relative max-w-5xl mx-auto">

          {/* Main Review Card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="relative bg-white/70 backdrop-blur-xl rounded-[2rem] shadow-xl border border-white/20 overflow-hidden"
                initial={{ opacity: 0, x: 100, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.95 }}
                transition={{
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 20
                }}
                whileHover={{ scale: 1.02, y: -5 }}
                style={{
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                }}
              >
                {/* Top decorative gradient */}
                <div className="h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-green-400"></div>

                {/* Quote icon decoration */}
                <motion.div
                  className="absolute top-6 left-6"
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 0.9, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Quote className="w-12 h-12 text-green-200" />
                </motion.div>

                <div className="p-8 md:p-12">

                  {/* Review content */}
                  <motion.div
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <h3 className="text-2xl font-medium text-green-700 mb-4 italic">
                      "{reviews[currentIndex].title}"
                    </h3>
                    <blockquote className="text-lg text-gray-700 leading-relaxed font-light">
                      {reviews[currentIndex].content}
                    </blockquote>
                  </motion.div>

                  {/* User profile section */}
                  <motion.div
                    className="flex flex-col sm:flex-row items-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    {/* Profile Picture */}
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-yellow-100 p-1">
                        <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-green-50 to-yellow-50 relative">
                          <Image
                            src={reviews[currentIndex].image}
                            alt={`Photo of ${reviews[currentIndex].name}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 80px, 80px"
                          />
                          {/* Subtle glow effect */}
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400/20 to-yellow-400/20"
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                      </div>
                    </motion.div>

                    {/* User details and rating */}
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="text-xl font-semibold text-gray-800 mb-1">
                        {reviews[currentIndex].name}
                      </h4>
                      <p className="text-sm text-green-600 mb-3">
                        {reviews[currentIndex].course}
                      </p>

                      {/* Animated star rating */}
                      <div className="flex justify-center sm:justify-start gap-1 mb-4">
                        {[...Array(reviews[currentIndex].rating)].map((_, starIndex) => (
                          <motion.div
                            key={starIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.4,
                              delay: starIndex * 0.1,
                              type: "spring",
                              stiffness: 200
                            }}
                          >
                            <Star className="w-6 h-6 text-yellow-400 fill-current" />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom decorative gradient */}
                <div className="h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-green-400"></div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Navigation Controls */}
          <motion.div
            className="flex items-center justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Previous Button */}
            <motion.button
              onClick={prevReview}
              className="p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/20 hover:bg-white hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </motion.button>

            {/* Indicators */}
            <div className="flex gap-3">
              {reviews.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToReview(index)}
                  className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-green-600' : 'bg-gray-300'
                  }`}
                  animate={{
                    scale: index === currentIndex ? 1.3 : 1,
                    opacity: index === currentIndex ? 1 : 0.6
                  }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                >
                  {index === currentIndex && (
                    <motion.div
                      className="absolute inset-0 bg-green-600 rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0.3, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Play/Pause Button */}
            <motion.button
              onClick={toggleAutoPlay}
              className="p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/20 hover:bg-white hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-green-600" />
              ) : (
                <Play className="w-6 h-6 text-green-600" />
              )}
            </motion.button>

            {/* Next Button */}
            <motion.button
              onClick={nextReview}
              className="p-4 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/20 hover:bg-white hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </motion.button>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students who've discovered inner peace, physical strength,
              and spiritual growth through our authentic yoga programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-yellow-600 hover:from-green-700 hover:to-yellow-700 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Star className="w-5 h-5" />
                Join Our Family
              </motion.button>
              <motion.button
                className="px-8 py-4 border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Read More Success Stories
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
