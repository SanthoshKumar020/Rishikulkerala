'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MapPin, Phone, Award, ArrowRight, Heart } from 'lucide-react';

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

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const locations = [
    {
      id: 'south-cliff',
      name: 'South Cliff',
      image: '/Keralang.jpg',
      description: 'Practic yoga directly on pristine beaches with the sound of waves and beach access',
      courses: ['200-Hour Yoga TTC', '300-Hour Yoga TTC', '50-Hour Foundation', '100-Hour Intensive'],
      retreats: ['7-Day Beach Retreat', '14-Day Ayurvedic Retreat', '21-Day Detox Program']
    },
    {
      id: 'north-cliff',
      name: 'North Cliff',
      image: '/hmbg.jpg',
      description: 'Perched high above the Arabian Sea with breathtaking cliff views and natural caves',
      courses: ['200-Hour Yoga TTC', '300-Hour Yoga TTC', '50-Hour Foundation', '100-Hour Intensive'],
      retreats: ['5-Day Sunrise Retreat', '10-Day Cliff Meditation', '14-Day Yoga Immersion']
    },
    {
      id: 'paravur',
      name: 'Paravur',
      image: '/food1.jpg',
      description: 'Serene lakeside setting surrounded by lush tropical vegetation and meditation gardens',
      courses: ['200-Hour Yoga TTC', '300-Hour Yoga TTC', '85-Hour Pre & Postnatal', '100-Hour Meditation'],
      retreats: ['5-Day Lakeside Retreat', '14-Day Wellness Program', '21-Day Yoga & Ayurveda']
    }
  ];

  const toggleTab = (index: number) => {
    setActiveTab(activeTab === index ? null : index);
  };

  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-br from-white via-green-50/50 to-white overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 opacity-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.08 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-300/20"
            style={{
              left: `${15 + (i * 9)}%`,
              top: `${25 + (i * 8)}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 120, 240, 360],
              opacity: [0.03, 0.15, 0.03],
              scale: [0.6, 1.1, 0.6],
            }}
            transition={{
              duration: 25 + i * 3,
              delay: i * 0.6,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Lotus size={35 + i * 4} />
          </motion.div>
        ))}
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
              Our Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive yoga teacher training programs and specialized retreats at our three beautiful locations in Kerala.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-yellow-500 mx-auto mt-6 rounded-full" />
          </motion.div>

          {/* Services Tabs */}
          <div className="space-y-6">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                className="bg-white/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="relative cursor-pointer"
                  onClick={() => toggleTab(index)}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Tab Header */}
                  <div className="flex flex-col lg:flex-row items-center p-6 lg:p-8">
                    <motion.div
                      className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-2xl overflow-hidden shadow-lg lg:mr-6 mb-4 lg:mb-0 flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={location.image}
                        alt={location.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    <div className="flex-1 text-center lg:text-left">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                        {location.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        {location.description}
                      </p>
                    </div>

                    <motion.div
                      className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ml-4 ${
                        activeTab === index
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-300 group-hover:border-green-400'
                      }`}
                      animate={{ rotate: activeTab === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg
                        className={`w-4 h-4 lg:w-5 lg:h-5 ${activeTab === index ? 'text-white' : 'text-gray-400'} transition-colors`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Tab Content */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: activeTab === index ? 'auto' : 0,
                      opacity: activeTab === index ? 1 : 0
                    }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                      <div className="border-t border-gray-200 pt-6 lg:pt-8">
                        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
                          {/* Courses */}
                          <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={activeTab === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                          >
                            <h4 className="text-xl sm:text-2xl font-bold text-green-600 mb-4 flex items-center">
                              <Award className="w-5 h-5 lg:w-6 lg:h-6 mr-2" />
                              Courses Offered
                            </h4>
                            <ul className="space-y-3">
                              {location.courses.map((course, courseIndex) => (
                                <motion.li
                                  key={course}
                                  className="flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={activeTab === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                  transition={{ duration: 0.3, delay: 0.2 + courseIndex * 0.1 }}
                                >
                                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                  {course}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>

                          {/* Retreats */}
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={activeTab === index ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                          >
                            <h4 className="text-xl sm:text-2xl font-bold text-yellow-600 mb-4 flex items-center">
                              <Heart className="w-5 h-5 lg:w-6 lg:h-6 mr-2" />
                              Retreat Programs
                            </h4>
                            <ul className="space-y-3">
                              {location.retreats.map((retreat, retreatIndex) => (
                                <motion.li
                                  key={retreat}
                                  className="flex items-center p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={activeTab === index ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                                  transition={{ duration: 0.3, delay: 0.2 + retreatIndex * 0.1 }}
                                >
                                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                                  {retreat}
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        </div>

                        {/* CTA Button */}
                        <motion.div
                          className="mt-6 lg:mt-8 text-center"
                          initial={{ opacity: 0, y: 20 }}
                          animate={activeTab === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ duration: 0.3, delay: 0.5 }}
                        >
                          <Link
                            href="/curriculum"
                            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-full shadow-xl transform transition-all duration-300 hover:scale-105"
                          >
                            View {location.name} Programs
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
