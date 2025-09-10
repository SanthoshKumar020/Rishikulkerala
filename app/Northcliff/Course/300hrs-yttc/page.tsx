'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Award, CheckCircle, MapPin, Calendar, Clock, Users, Shield, Heart, Target, BookOpen, Plane, Train, Truck, Car } from 'lucide-react';

// Program Overview Section
const ProgramOverviewSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('program-overview');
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
    <section id="program-overview" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Rishikul Yogshala Kerala: 300 Hours Yoga Teacher Training Course (TTC)
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Course Name</h3>
                <p className="text-gray-600">300 Hours Yoga TTC</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">Kerala, Varkala, North Cliff</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Language</h3>
                <p className="text-gray-600">English</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Level</h3>
                <p className="text-gray-600">Advanced</p>
              </div>
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Module</h3>
                <p className="text-gray-600">Residential with Meals</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Certification</h3>
                <p className="text-gray-600">Yoga Alliance, USA Certification (RYT 300 / RYT 500 when combined with 200 Hour TTC)</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Style</h3>
                <p className="text-gray-600">Multi-style (Hatha Yoga, Vinyasa Yoga, Ashtanga Yoga, Iyengar Yoga, Meditation, Pranayama)</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Duration & Goal</h3>
                <p className="text-gray-600">28 Days<br/>To deepen existing yoga knowledge, master advanced techniques, understand subtle aspects of yoga, and prepare to teach with greater confidence and expertise.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Course Highlights & Benefits Section
const CourseHighlightsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('course-highlights');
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

  const highlights = [
    "28 Days immersive program",
    "Weekly Excursion",
    "Advanced training in multi-style yoga",
    "All Meals Included (pure vegetarian & Yogic food, Vegan & Gluten-free options)",
    "Accredited by Yoga Alliance (RYT 300)",
    "Experienced RYT-certified teachers providing personalized attention",
    "Peaceful Environment in Kerala's natural beauty",
    "Introduction to a Yogic Lifestyle (ancient wisdom, meditation, healthy living, yogic diet, routines, mindset)",
    "Supportive Community for profound personal and professional growth"
  ];

  return (
    <section id="course-highlights" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Course Highlights & Benefits
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Course Syllabus Section
const CourseSyllabusSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [openSection, setOpenSection] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('course-syllabus');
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

  const syllabus = [
    {
      title: "1. Techniques, Training, and Practice (Minimum 125 Hours)",
      contactHours: "Focus: Mastery of advanced yoga techniques, analytical training, and guided practice.",
      description: "Advanced yoga techniques and mastery-level practice.",
      topics: [
        "Asanas: Advanced variations, proper alignment, modifications, contraindications for a wide range of poses (standing, sitting, supine, prone, twisting, balancing, inverted poses, arm balances). Focus on safe progression and sequencing.",
        "Pranayamas: Advanced breathing techniques (Kapalabhati, Nadi Shodhana with retentions, Bhastrika, Ujjayi, Sitali, Sitkari), understanding their physiological and energetic effects.",
        "Kriyas: Advanced cleansing techniques.",
        "Chanting and Mantra: Deepening practice and understanding of vibrational healing.",
        "Meditation: Advanced techniques, different traditions (Vipassana, Chakra Meditation, Sound Meditation), guiding others into meditative states."
      ]
    },
    {
      title: "2. Teaching Methodology (Minimum 30 Hours)",
      contactHours: "Focus: Advanced teaching skills, art and science of guiding diverse groups, and refining instructional techniques.",
      description: "Advanced teaching and class management skills.",
      topics: [
        "Advanced sequencing (theme-based, peak pose, multi-level classes)",
        "Effective communication",
        "Advanced adjustments and assists (hands-on and verbal)",
        "Class management for larger groups and diverse needs",
        "Understanding student psychology",
        "Developing a unique teaching style",
        "Marketing, ethics, and legal aspects of being a yoga teacher"
      ]
    },
    {
      title: "3. Anatomy and Physiology (Minimum 30 Hours)",
      contactHours: "Focus: In-depth understanding of physical and energetic anatomy applied to advanced yoga practice.",
      description: "Advanced anatomical knowledge for yoga teaching.",
      topics: [
        "Advanced human physical anatomy and bodily systems (musculoskeletal system in depth, nervous system, endocrine system)",
        "Energy anatomy (chakras, nadis, koshas, prana vayus, marmas)",
        "Biomechanics of advanced asanas",
        "Injury prevention",
        "Therapeutic applications of yoga",
        "Contraindications for advanced techniques"
      ]
    },
    {
      title: "4. Yoga Philosophy, Lifestyle, and Ethics for Yoga Teachers (Minimum 40 Hours)",
      contactHours: "Focus: Deep dive into philosophical texts, yogic lifestyle, and ethical considerations for advanced practitioners and teachers.",
      description: "Advanced philosophical and ethical understanding.",
      topics: [
        "Study of advanced yoga philosophies and traditional texts (Yoga Sutras, Hatha Yoga Pradipika, Bhagavad Gita, Upanishads, Tantra)",
        "Advanced yogic lifestyle principles",
        "Understanding the subtle body and energy systems",
        "Ethical considerations for advanced teachers",
        "Professional boundaries",
        "Student-teacher relationships",
        "Cultural appropriation and social responsibility through yoga (seva)",
        "Karma Yoga, Bhakti Yoga, Jnana Yoga, Raja Yoga"
      ]
    },
    {
      title: "5. Practicum (Minimum 20 Hours)",
      contactHours: "Focus: Extensive hands-on teaching experience, observation, and advanced feedback.",
      description: "Extensive teaching practice and professional development.",
      topics: [
        "Practice teaching full advanced classes as lead instructor",
        "Giving and receiving peer feedback",
        "Observing and assisting in a variety of classes",
        "Developing and delivering workshops or specialized sequences",
        "Refining presence and leadership"
      ]
    }
  ];

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <section id="course-syllabus" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Course Syllabus & Curriculum (300-Hour Yoga TTC)
          </h2>

          <div className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Hours vs. Non-Contact Hours:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="text-gray-700">
                <strong>Contact Hours:</strong> Physical presence with faculty for education (270 required, with 190 assigned to specific categories and 80 to Electives).
              </div>
              <div className="text-gray-700">
                <strong>Non-Contact Hours:</strong> Learning without faculty present, aligning with educational categories (assigned readings, videos, webinars, written assignments, group activities, outside yoga class evaluations).
              </div>
            </div>
            <p className="text-gray-700 mt-2">The remaining 30 hours can be allocated as Contact or Non-Contact Hours.</p>
          </div>

          <div className="space-y-4">
            {syllabus.map((item, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <button
                  className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex justify-between items-center"
                  onClick={() => toggleSection(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                  {openSection === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>

                {openSection === index && (
                  <motion.div
                    className="px-6 py-4 bg-white"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-4">
                      <strong>Contact Hours:</strong> {item.contactHours}
                    </div>
                    <div className="mb-4">
                      <strong>Description:</strong> {item.description}
                    </div>
                    <div>
                      <strong>Topics:</strong>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        {item.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="text-gray-600">{topic}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Dates and Fees Section
const DatesAndFeesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('dates-and-fees');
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

  const availableDates = [
    "August 2025",
    "September 2025",
    "October 2025",
    "November 2025",
    "December 2025",
    "January 2026",
    "February 2026",
    "March 2026",
    "April 2026"
  ];

  return (
    <section id="dates-and-fees" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Dates and Fees (North Cliff)
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              className="bg-white rounded-lg p-6 shadow-md border border-green-100"
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-green-700 mb-4">Course Fee</h3>
              <div className="text-4xl font-bold text-gray-800 mb-2">$2200.00</div>
              <p className="text-gray-600">Private Room</p>
              <a
                href="https://rishikulyogshalakerala.com/booking/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
              >
                Book Now
              </a>
            </motion.div>

            <motion.div
              className="bg-white rounded-lg p-6 shadow-md border border-green-100"
              initial={{ opacity: 0, x: 30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-green-700 mb-4">Available Dates</h3>
              <p className="text-gray-600 mb-4">7th - 3rd of the following month:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableDates.map((date, index) => (
                  <div key={index} className="text-center bg-green-50 text-green-700 px-3 py-2 rounded text-sm font-medium">
                    {date}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Navigation Buttons
const NavigationButtons = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex flex-col gap-3">
        <Link
          href="#program-overview"
          className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
          title="Program Overview"
        >
          <BookOpen className="w-6 h-6" />
        </Link>
        <Link
          href="#course-highlights"
          className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
          title="Course Highlights"
        >
          <Award className="w-6 h-6" />
        </Link>
        <Link
          href="#course-syllabus"
          className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
          title="Course Syllabus"
        >
          <Target className="w-6 h-6" />
        </Link>
        <Link
          href="#dates-and-fees"
          className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
          title="Dates & Fees"
        >
          <Calendar className="w-6 h-6" />
        </Link>
      </div>
    </div>
  );
};

// Main Page Component
export default function Page() {
  return (
    <div className="min-h-screen">
      <NavigationButtons />
      <ProgramOverviewSection />
      <CourseHighlightsSection />
      <CourseSyllabusSection />
      <DatesAndFeesSection />

      {/* Call to Action */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
            Ready to Begin Your Yoga Journey?
          </h2>
          <Link
            href="https://rishikulyogshalakerala.com/booking/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Book Your Course Now
          </Link>
        </div>
      </section>
    </div>
  );
};
