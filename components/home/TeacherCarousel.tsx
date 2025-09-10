'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { User, Award, BookOpen } from 'lucide-react';

const teachers = [
  {
    name: 'Mandeep Ji',
    expertise: 'Mantra Chanting',
    description:
      'Mandeepji came to Rishikesh in 2002 and wrapped himself in the practice of Yoga by the banks of the holy river Ganga for many years. His deep voice and traditional approach leave students truly mesmerized.',
    experience: '20+ Years of Experience in Yoga',
    image: '/teachers/mandeep.jpg',
    specialties: ['Traditional Mantra', 'Voice Modulation', 'Sacred Chanting']
  },
  {
    name: 'Sadhu Shri Ji',
    expertise: 'Yoga Philosophy, Meditation',
    description:
      'Sadhu Shri Ji has deep knowledge in Indian Philosophy, having studied Patanjali Yoga Sutras, Bhagavad Gita, and Upanishads extensively. His spiritual insights help students understand yoga beyond asanas.',
    experience: '20+ Years of Experience in Yoga',
    image: '/teachers/sadhu.jpg',
    specialties: ['Yoga Sutras', 'Spiritual Guidance', 'Meditation']
  },
];

export default function TeacherCarousel() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const handleFlip = (index: number) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <>
      {/* HERO SECTION - Redesigned */}
      <section className="relative py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-yellow-50 to-green-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 30% 30%, #16a34a 0.5px, transparent 0.5px),
                          radial-gradient(circle at 70% 70%, #eab308 0.5px, transparent 0.5px)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Experience the Best Yoga Teacher Training Course of Your Life.
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            Rishikul Yogshala Kerala Exists To Bring The Authentic Teachings Of Yoga Back to Yoga — both on and off the mat.
          </p>
          <motion.button
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-xl shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Our Course Now
          </motion.button>
        </motion.div>
      </section>

      {/* TEACHER SECTION - Redesigned */}
      <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-yellow-50 to-green-50">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-green-700 mb-3 tracking-wide">
              Our Expert Team Of Teachers
            </h3>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Best Yoga Teachers In Kerala, India
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-yellow-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Teachers Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {teachers.map((teacher, index) => (
              <motion.div
                key={index}
                className="group relative h-96 cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                onClick={() => handleFlip(index)}
              >
                <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700" style={{
                  transformStyle: 'preserve-3d',
                  transform: flippedCard === index ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}>

                  {/* Front Card */}
                  <div className="absolute inset-0 w-full h-full backface-hidden">
                    <motion.div
                      className="w-full h-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-green-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
                      whileHover={{ y: -10, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Teacher Image */}
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-green-200 to-yellow-200">
                        {teacher.image ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={teacher.image}
                              alt={`Photo of ${teacher.name}`}
                              fill
                              className="object-cover filter sepia hover:sepia-0 transition-all duration-500"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <User className="w-24 h-24 text-green-400" />
                          </div>
                        )}

                        {/* Experience Badge */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-green-700 shadow-lg">
                          {teacher.experience.split('+')[0]}+ Years
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 group-hover:text-green-700 transition-colors duration-300">
                          {teacher.name}
                        </h3>
                        <div className="inline-block bg-gradient-to-r from-green-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 shadow-md">
                          {teacher.expertise}
                        </div>

                        <motion.div
                          className="grid grid-cols-1 gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          {teacher.specialties.slice(0, 2).map((specialty, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-green-600">
                              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                              {specialty}
                            </div>
                          ))}
                        </motion.div>

                        {/* CTA Button */}
                        <motion.button
                          className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-medium rounded-xl transition-all duration-300 shadow-lg"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Learn More About {teacher.name.split(' ')[0]}
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>

                  {/* Back Card - Bio */}
                  <div className="absolute inset-0 w-full h-full backface-hidden" style={{ transform: 'rotateY(180deg)' }}>
                    <div className="w-full h-full bg-gradient-to-br from-green-600 via-yellow-600 to-green-700 rounded-3xl shadow-xl border border-green-400 overflow-hidden">
                      <div className="p-8 h-full flex flex-col justify-center text-white">
                        <div className="flex items-center justify-center mb-6">
                          <BookOpen className="w-12 h-12 text-white/80" />
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold mb-6 text-center">
                          About {teacher.name}
                        </h3>

                        <p className="text-green-100 leading-relaxed mb-6 flex-1">
                          {teacher.description}
                        </p>

                        <div className="space-y-3">
                          <h4 className="text-lg font-semibold text-white mb-3">Specialties:</h4>
                          {teacher.specialties.map((specialty, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-green-200">
                              <Award className="w-4 h-4 text-green-200" />
                              {specialty}
                            </div>
                          ))}
                        </div>

                        <motion.button
                          className="w-full mt-6 px-6 py-3 bg-white text-green-700 font-medium rounded-xl transition-all duration-300 shadow-lg"
                          whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.9)' }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Contact {teacher.name.split(' ')[0]}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flip Instruction */}
                <motion.div
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg border border-green-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: flippedCard === index ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  Click to read bio
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-12 lg:mt-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-base sm:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Learn from the best yoga masters and experience authentic teachings that will transform your practice and life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-600 hover:to-yellow-600 text-white font-semibold rounded-xl shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Meet All Our Teachers
              </motion.button>
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-green-500 text-green-600 hover:bg-green-50 font-semibold rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
