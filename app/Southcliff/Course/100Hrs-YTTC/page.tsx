'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Award, CheckCircle, MapPin, Calendar, Clock, Users, Shield, Heart, Target, BookOpen, Plane, Train, Truck, Car, ArrowRight } from 'lucide-react';

interface HeaderSectionProps {
  courseName: string;
  courseType: string;
  location: string;
  duration: string;
  level: string;
}

const createHeaderSection = (props: HeaderSectionProps) => () => {
  const { courseName, courseType, location, duration, level } = props;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('header');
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
    <section id="header" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-yellow-50 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#22c55e_0%,transparent_50%)] bg-repeat opacity-10"></div>
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="header-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="#22c55e" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#header-pattern)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 sm:mb-8"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-gray-800 leading-tight mb-4">
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-light text-green-700 mb-2">
                Welcome to
              </span>
              <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-transparent">
                Rishikul Yogshala Kerala
              </span>
            </h1>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-green-600 to-yellow-500 mx-auto my-6 sm:my-8"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 mb-6">
              {courseName}: {courseType}
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-lg sm:text-xl md:text-2xl font-medium text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                <span className="capitalize">{level}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8 sm:mb-12"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {[
                { icon: Award, label: "Yoga Alliance Certified", color: "text-yellow-600" },
                { icon: Users, label: "Personalized Attention", color: "text-green-600" },
                { icon: Heart, label: "Experienced Faculty", color: "text-red-500" },
                { icon: Target, label: `${level} Friendly`, color: "text-blue-600" }
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                    className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex flex-col items-center text-center">
                      <IconComponent className={`w-8 h-8 sm:w-10 sm:h-10 mb-3 ${item.color}`} />
                      <span className="text-sm sm:text-base font-semibold text-gray-700 leading-tight">
                        {item.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-8 sm:mb-12 max-w-3xl mx-auto"
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed px-4">
              Embark on an authentic yoga journey in the spiritual heart of Kerala. Our intensive {duration} program combines ancient wisdom with modern teaching methodologies for a transformative experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="https://rishikulyogshalakerala.com/booking/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold text-lg sm:text-xl px-6 sm:px-8 py-4 sm:py-5 rounded-full shadow-xl hover:shadow-2xl transform transition-all duration-300 min-w-[200px] justify-center"
              >
                Book Your Course
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="#program-overview"
                className="inline-flex items-center gap-3 border-2 border-green-600 text-green-700 hover:bg-green-50 font-bold text-lg sm:text-xl px-6 sm:px-8 py-4 sm:py-5 rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 min-w-[200px] justify-center"
              >
                Learn More
                <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-green-600 rounded-3xl flex justify-center"
            >
              <div className="w-1 h-3 bg-green-600 rounded-full mt-2"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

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
            Rishikul Yogshala Kerala: 100 Hours Yoga Teacher Training Course (TTC)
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
                <p className="text-gray-600">100 Hours Yoga TTC</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">Kerala, Varkala, South</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Language</h3>
                <p className="text-gray-600">English</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Level</h3>
                <p className="text-gray-600">Beginner</p>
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
                <p className="text-gray-600">Yoga Alliance, USA Certification</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Style</h3>
                <p className="text-gray-600">Multi-style (Ashtanga, Hatha, Vinyasa, Iyengar)</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Duration & Goal</h3>
                <p className="text-gray-600">12 Days<br/>To deepen yoga practice, provide expertise for teaching, and foster holistic growth in a supportive community.</p>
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
    "12 Days program",
    "Weekly Excursion",
    "Hatha Yoga and Vinyasa Yoga Style",
    "All Meals Included",
    "Accredited by Yoga Alliance",
    "Experienced RYT-certified teachers",
    "Peaceful Environment in Kerala's natural beauty",
    "Introduction to a Yogic Lifestyle (ancient wisdom, meditation, healthy living, yogic diet, routines, mindset)",
    "Supportive Community of like-minded individuals"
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
      title: "1. Techniques, Training, and Practice",
      contactHours: "Minimum Contact Hours: 37.5 Hours (25 Hours with Lead Trainer)",
      description: "Practical aspects of yoga techniques, analytical training, and guided practice.",
      topics: ["Asanas (key poses including bridge pose, hero pose, Happy yoga pose, Vajrasana)", "Pranayamas", "Kriyas", "Chanting and Mantra", "Meditation"]
    },
    {
      title: "2. Teaching Methodology (12.5 Hours)",
      contactHours: "Minimum Contact Hours: 7.5 hours (5 hours with Lead Trainer)",
      description: "Art and science of teaching yoga, effective communication, class management, and understanding student needs.",
      topics: ["Group dynamics", "Communication skills", "Addressing individual needs", "Demonstration principles", "Observation", "Correction", "Teaching styles", "Qualities of a good teacher", "Business aspects of teaching yoga"]
    },
    {
      title: "3. Anatomy and Physiology (10 Hours)",
      contactHours: "Minimum Contact Hours: 5 hours (0 hours with Lead Trainer)",
      description: "Physical and energetic aspects of the human body related to yoga practice.",
      topics: ["Human physical anatomy and bodily systems", "Energy anatomy (chakras and nadis)", "Applying anatomy to yoga practice (benefits and contraindications)"]
    },
    {
      title: "4. Yoga Philosophy, Lifestyle, and Ethics for Yoga Teachers (15 Hours)",
      contactHours: "Minimum Contact Hours: 10 hours (0 hours with Lead Trainer)",
      description: "Philosophical and ethical foundations of yoga for a holistic understanding.",
      topics: ["Study of yoga philosophies and traditional texts", "Yogic lifestyle and ethical principles (e.g., ahimsa, dharma, karma)", "Ethics for yoga teachers", "Professional boundaries", "Service through yoga (seva)"]
    },
    {
      title: "5. Practicum (5 Hours)",
      contactHours: "Focus: Hands-on teaching under supervision and receiving feedback.",
      description: "Hands-on teaching experience under supervision and receiving constructive feedback.",
      topics: ["Practice teaching as lead instructor", "Giving and receiving feedback", "Observing and assisting during yoga classes"]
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
            Course Syllabus & Curriculum (100-Hour Yoga TTC)
          </h2>

          <div className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Hours vs. Non-Contact Hours:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="text-gray-700">
                <strong>Contact Hours:</strong> Physical presence with faculty for education (90 required, with 62.5 assigned to specific categories and 27.5 to Electives).
              </div>
              <div className="text-gray-700">
                <strong>Non-Contact Hours:</strong> Learning without faculty present, aligning with educational categories (assigned readings, videos, webinars, written assignments, group activities, outside yoga class evaluations).
              </div>
            </div>
            <p className="text-gray-700 mt-2">The remaining 10 hours can be allocated as Contact or Non-Contact Hours.</p>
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
                      <strong>Focus:</strong> {item.description}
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

// Yoga Spectrum Section
const YogaSpectrumSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('yoga-spectrum');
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

  const spectrum = [
    {
      title: "Practical Yoga",
      description: "Improves physical health, reduces stress, manages chronic pain, enhances flexibility, balance, and athletic performance."
    },
    {
      title: "Professional Yoga",
      description: "Emphasizes safety and ethics, with many pursuing careers as certified yoga instructors."
    },
    {
      title: "Traditional Yoga",
      description: "Rich history and tradition spanning thousands of years, with various styles and lineages, emphasizing the integration of body, mind, and spirit."
    },
    {
      title: "Spiritual Yoga",
      description: "A tool for connecting with a higher consciousness, cultivating mindfulness, compassion, and gratitude."
    }
  ];

  return (
    <section id="yoga-spectrum" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            The Yoga Spectrum (Understanding Yoga)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spectrum.map((aspect, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{aspect.title}</h3>
                <p className="text-gray-700 leading-relaxed">{aspect.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Daily Schedule Section
const DailyScheduleSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('daily-schedule');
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

  const schedule = [
    { time: "05:00 AM – 05:30 AM", activity: "Morning Tea" },
    { time: "05:30 AM – 07:15 AM", activity: "Hatha Yoga" },
    { time: "07:30 AM – 09:00 AM", activity: "Pranayama And Meditation" },
    { time: "09:00 AM – 09:45 AM", activity: "Breakfast" },
    { time: "10:00 AM – 11:00 AM", activity: "Yoga Philosophy" },
    { time: "11:15 AM – 12:15 PM", activity: "Yoga Practicum" },
    { time: "13:15 PM – 14:00 PM", activity: "Lunch" },
    { time: "15:15 PM – 16:15 PM", activity: "Yoga Anatomy" },
    { time: "16:30 PM – 18:00 PM", activity: "Ashtanga Yoga" },
    { time: "18:15 PM – 19:00 PM", activity: "Yoga Nidra" },
    { time: "19:00 PM – 19:30 PM", activity: "Dinner" }
  ];

  return (
    <section id="daily-schedule" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Daily Schedule (Example)
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">12-Day Immersive Schedule</h3>

            <div className="space-y-3">
              {schedule.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-lg p-4 shadow-sm border border-gray-100"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-semibold text-gray-800 border-r-2 border-green-600 pr-4 mb-2 sm:mb-0">
                    {item.time}
                  </div>
                  <div className="text-gray-700 ml-0 sm:ml-4 text-center sm:text-left">
                    {item.activity}
                  </div>
                </motion.div>
              ))}
            </div>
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
    "August 2025", "September 2025", "October 2025", "November 2025",
    "December 2025", "January 2026", "February 2026", "March 2026",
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
            Dates and Fees (South Cliff)
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              className="bg-white rounded-lg p-6 shadow-md border border-green-100"
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-green-700 mb-4">Course Fee</h3>
              <div className="text-4xl font-bold text-gray-800 mb-2">$850.00</div>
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
              <p className="text-gray-600 mb-4">7th - 18th of each month:</p>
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

// Certification Section
const CertificationSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('certification');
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
    <section id="certification" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Certification
          </h2>

          <motion.div
            className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center justify-center mb-6">
              <Award className="w-12 h-12 text-green-600 mr-4" />
              <h3 className="text-2xl font-bold text-green-800">Yoga Alliance Recognition</h3>
            </div>
            <div className="space-y-4 text-left max-w-2xl mx-auto">
              <p className="text-gray-700 leading-relaxed">
                Upon completion, Rishikul Yogshala provides a Yoga Alliance-recognized certification.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This certification serves as a stepping stone for advanced education and professional development in yoga teaching.
              </p>
              <div className="mt-6 p-4 bg-white/80 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Pathway to Advanced Training:</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>50 Hour Yoga Teacher Training Courses</li>
                  <li>200 Hour Yoga Teacher Training Courses</li>
                  <li>300 Hour Yoga Teacher Training Courses</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Facilities & Amenities Section
const FacilitiesSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('facilities');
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

  const facilities = [
    "24/7 WiFi",
    "Accommodation (Private / Shared options)",
    "Food (3 meals/day: breakfast, lunch, dinner; herbal tea; pure vegetarian & Yogic food; Vegan & Gluten-free options; food on demand for allergies)",
    "Help Desk",
    "Hot Water",
    "Health Care",
    "Travel Desk",
    "Airport Pickup (assistance offered, charges separate)",
    "Money Exchange"
  ];

  return (
    <section id="facilities" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Facilities & Amenities in Rishikul Yogshala Kerala
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-4 shadow-md border border-green-100"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{facility}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// How to Reach Section
const HowToReachSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('how-to-reach');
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

  const transportOptions = [
    {
      id: 1,
      icon: Plane,
      title: "By Air",
      details: "Trivandrum International Airport (TRV), approx. 45 km from the venue. Taxis are available."
    },
    {
      id: 2,
      icon: Train,
      title: "By Train",
      details: "Varkala Sivagiri railway station (VAK), approx. 3 km from the venue. Taxis or auto-rickshaws available."
    },
    {
      id: 3,
      icon: Truck,
      title: "By Bus",
      details: "Varkala is well-connected to major cities. Taxis or auto-rickshaws from Varkala bus stop (approx. 3 km)."
    },
    {
      id: 4,
      icon: Car,
      title: "By Car",
      details: "From Trivandrum (approx. 1 hour via NH 66), From Kochi (approx. 3.5 hours via NH 66)."
    }
  ];

  return (
    <section id="how-to-reach" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            How to Reach Rishikul Yogshala Kerala
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {transportOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={option.id}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <Icon className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{option.title}</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{option.details}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Our Locations Section
const OurLocationsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('our-locations');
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

  const locations = [
    "South Cliff, Temple Rd, near South cliff, Varkala, Kerala 695141",
    "Palm beach Ayurvedic beach resort, Varkala, Kerala 695141",
    "16/672, Kalakkodu Road, Pattambil, Paravur, Kerala 691302"
  ];

  return (
    <section id="our-locations" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Our Locations
          </h2>

          <div className="space-y-4">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-center bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <MapPin className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700 text-center">{location}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Navigation and CTA
const NavigationButtons = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex flex-col gap-2">
        <Link
          href="#program-overview"
          className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200"
          title="Program Overview"
        >
          <BookOpen className="w-5 h-5" />
        </Link>
        <Link
          href="#course-highlights"
          className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200"
          title="Course Highlights"
        >
          <Award className="w-5 h-5" />
        </Link>
        <Link
          href="#course-syllabus"
          className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200"
          title="Course Syllabus"
        >
          <Target className="w-5 h-5" />
        </Link>
        <Link
          href="#dates-and-fees"
          className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200"
          title="Dates & Fees"
        >
          <Calendar className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

// Create the specific header for 100 Hours course
const HeaderSection100Hrs = createHeaderSection({
  courseName: "100 Hours",
  courseType: "Yoga Teacher Training Course",
  location: "Kerala, Varkala, South",
  duration: "12-Day Immersive",
  level: "Beginner"
});

// Main Page Component
export default function Page() {
  return (
    <div className="w-full overflow-x-hidden">
      <HeaderSection100Hrs />
      <ProgramOverviewSection />
      <CourseHighlightsSection />
      <CourseSyllabusSection />
      <YogaSpectrumSection />
      <DailyScheduleSection />
      <DatesAndFeesSection />
      <CertificationSection />
      <FacilitiesSection />
      <HowToReachSection />
      <OurLocationsSection />

      {/* Call to Action */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700 w-full overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 leading-tight px-2">
            Ready to Begin Your Yoga Journey?
          </h2>
          <Link
            href="https://rishikulyogshalakerala.com/booking/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-green-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-lg sm:text-xl hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Book Your Course Now
          </Link>
        </div>
      </section>
    </div>
  );
}
