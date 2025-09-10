'use client';

import { motion } from 'framer-motion';
import { Sparkles, Leaf, Heart, ArrowRight } from 'lucide-react';

export default function CourseCTASection() {
  return (
    <section className="relative py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-yellow-50 to-green-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 35% 35%, #16a34a 0.5px, transparent 0.5px),
                          radial-gradient(circle at 65% 65%, #eab308 0.5px, transparent 0.5px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Main CTA Block */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block mb-6">
            <motion.div
              className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full border border-green-200"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-700">Life-Changing Experience</span>
            </motion.div>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight mb-6 max-w-5xl mx-auto">
            Experience the Best Yoga Teacher Training Course of Your Life in Kerala.
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto">
            Rishikul Yogshala Kerala brings you the authentic teachings of Yoga and Ayurveda, rooted in tradition and guided by nature's healing power.
          </p>

          <motion.button
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 inline-flex items-center gap-2"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Our Course Now
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Feature Highlight Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Card 1: Authenticity */}
          <motion.div
            className="group relative h-full"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-200 overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl mb-6 mx-auto">
                  <Heart className="w-7 sm:w-8 h-7 sm:h-8 text-green-600" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 text-center">
                  Authentic Tradition
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 text-center">
                  Experience the pure essence of yoga as taught by ancient masters, preserved through generations in the serene landscapes of Kerala.
                </p>

                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-medium rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn More
                </motion.button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </motion.div>

          {/* Card 2: Nature Connection */}
          <motion.div
            className="group relative h-full"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-200 overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl mb-6 mx-auto">
                  <Leaf className="w-7 sm:w-8 h-7 sm:h-8 text-green-600" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 text-center">
                  Nature's Sanctuary
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 text-center">
                  Practice in harmony with nature's rhythm amidst Kerala's lush landscapes and tranquil beaches, creating the perfect space for transformation.
                </p>

                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-medium rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Discover Locations
                </motion.button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </motion.div>

          {/* Card 3: Community */}
          <motion.div
            className="group relative h-full"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-200 overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl mb-6 mx-auto">
                  <Sparkles className="w-7 sm:w-8 h-7 sm:h-8 text-green-600" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 text-center">
                  Global Community
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6 text-center">
                  Join seekers from around the world in an inclusive, supportive environment where every journey is honored and every soul is nurtured.
                </p>

                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-medium rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Join Community
                </motion.button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
