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
            Rishikul Yogshala Kerala: 85 Hours Pre & Postnatal Yoga Teacher Training Course (YTTC)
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
                <p className="text-gray-600">85 Hrs Pre & Postnatal Yoga TTC</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">South Cliff, Varkala, Kerala</p>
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
                <p className="text-gray-600">Multi-style</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Duration & Goal</h3>
                <p className="text-gray-600">10 days<br/>To enhance personal practice, safely guide mothers through pregnancy and postpartum recovery, and empower participants to teach yoga.</p>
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
    "10 days program",
    "Weekly Excursion",
    "Specialized Prenatal and Postnatal yoga practices",
    "All meals included (Vegan and Yogic food)",
    "Accredited by Yoga Alliance",
    "Experienced Yoga Instructors",
    "Peaceful Environment in Kerala",
    "Introduction to a Yogic Lifestyle",
    "Supportive Community"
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
      title: "1. Fundamental of Prenatal Yoga",
      contactHours: "Contact hours vary by topic",
      description: "Foundation building for prenatal yoga practices",
      topics: ["Importance of Yoga in Pregnancy", "Role of a teacher in Prenatal Yoga", "Different Stages in Pregnancy", "Understanding & creating the foundation of different Practices", "How Yoga practices can make delivery safe and smooth", "How Yoga can aid in Normal Delivery", "Overview of Practices in various phases of Pregnancy"]
    },
    {
      title: "2. Understanding Your Pregnancy and Child Birth",
      contactHours: "Contact hours vary by topic",
      description: "Comprehensive knowledge of pregnancy stages and child birth",
      topics: ["Preparation for conception", "Knowing your Pregnancy", "Understanding Fertility Issues and addressing them", "Miscarriages & Abortion, Complications & Conditions", "Understanding Safe & Unsafe Practices in various stages of pregnancy", "Importance of Fetus Talk in Pregnancy", "Labour and Delivery"]
    },
    {
      title: "3. Trimester wise Yoga Asana Practices",
      contactHours: "Contact hours vary by topic",
      description: "Stage-specific yoga practices for each trimester",
      topics: ["Modifications of asana with Props/ Restorative Practices/ Modified Slow paced yoga during and after Pregnancy", "Precaution and Contraindications of Asana", "Simple Adjustment & Alignment for Pregnancy", "Warm-up, Surya Namaskar, Standing Asana, Sitting Asana, Supine Asana, Twisting Asana, Kneeling Asana, Forward Bending Asana, Backward Bending Asana, Relaxation, Labour Pose for Child Birth"]
    },
    {
      title: "4. Anatomy and Physiology",
      contactHours: "Contact hours vary by topic",
      description: "Scientific understanding of pregnancy-related anatomy",
      topics: ["Menstrual Cycle & Female reproductive System", "How Conception happens", "Fetal development", "Hormonal Changes during Pregnancy", "Anatomical and Physiological Changes during 1st, 2nd & 3rd Trimesters", "Pregnancy related Complications and conditions", "Post Partum Physiological Changes"]
    },
    {
      title: "5. Concept of Pregnancy in Ayurveda",
      contactHours: "Contact hours vary by topic",
      description: "Traditional Ayurvedic wisdom about pregnancy",
      topics: ["Disciplines during Pregnancy", "Traditional Guide for a womb", "Concept Of Conceive & Its Care", "Ayurvedic Therapies & Its balancing", "Concept of Tri-Dosha During Pregnancy"]
    },
    {
      title: "6. Sexual Engagement",
      contactHours: "Contact hours vary by topic",
      description: "Understanding sexual health during pregnancy",
      topics: ["Guidelines for safe sexual practices during different stages of pregnancy", "Impact on maternal and fetal well-being", "Traditional and modern perspectives"]
    },
    {
      title: "7. Mantra & Its Vibrations",
      contactHours: "Contact hours vary by topic",
      description: "Sacred sounds and their therapeutic effects",
      topics: ["Importance of Garbha Samskara Mantra", "Mantra for overall wellbeing of Mother & Fetus", "Mantra for Overcoming Pain", "Mantra for Gaining Mental strength"]
    },
    {
      title: "8. Mudra, Bandha & Kegel Practice",
      contactHours: "Contact hours vary by topic",
      description: "Energy locks, gestures, and strengthening exercises",
      topics: ["Understanding the Bandhas and its importance", "Understanding the Mudras and its importance", "Difference between Mudra, Bandha and Kegel Practice", "Practice of Different Mudras & Bandhas", "Kegel Practice", "Incorporating Bandha Practices in Pranayama", "Incorporating Mudra Practices in Pranayama & Meditation", "Mudra Practice for Normal Delivery Process"]
    },
    {
      title: "9. Pranayama & its Breathings",
      contactHours: "Contact hours vary by topic",
      description: "Breathing techniques for pregnancy",
      topics: ["Why Pranayama is Important during Pregnancy", "Therapeutic aspect of Pranayama", "How various Pranayama in the 3 trimester phase helps a mother find balance", "How Pranayama takes care of Hormonal changes in Body", "Learning Different techniques of Pranayama with variations", "How to prepare the body for labour through breath awareness"]
    },
    {
      title: "10. Meditation & Its Transformations",
      contactHours: "Contact hours vary by topic",
      description: "Mental well-being and mindfulness practices",
      topics: ["Why Meditation is Important in Pregnancy", "Understanding the benefit of Meditation in different trimesters", "Different Techniques of Meditation and practices", "Visualization aspect of Meditation during pregnancy"]
    },
    {
      title: "11. Yoga Nidra & its wisdom",
      contactHours: "Contact hours vary by topic",
      description: "Deep relaxation techniques for pregnancy",
      topics: ["Introduction to Yoga Nidra", "Importance of Yoga Nidra during Pregnancy", "Different Techniques of Yoga Nidra", "Practices during different stages of pregnancy"]
    },
    {
      title: "12. Diet & Nutrition",
      contactHours: "Contact hours vary by topic",
      description: "Nutritional guidance for pregnancy and postpartum",
      topics: ["Nutrients that help during Pregnancy, post-delivery and breastfeeding", "Foods to avoid and include in your diet during pregnancy", "Understanding your own Doshas (Prakriti)", "Understanding the tastes and its effect on your body", "Ayurvedic herbs information which can be adapted during pregnancy"]
    },
    {
      title: "13. Yoga Philosophy & Its Forgotten Science",
      contactHours: "Contact hours vary by topic",
      description: "Philosophical foundations of yoga",
      topics: ["How Lifestyle plays a vital role in pregnancy", "8 Limbs of Yoga", "Panch Kosha and its impact on Pregnancy", "4 Pillars which impact a baby – Food, Sleep, Sex and Fear", "How do you connect with your Baby before and after birth?"]
    },
    {
      title: "14. Postnatal Yoga",
      contactHours: "Contact hours vary by topic",
      description: "Recovery and strengthening post-delivery",
      topics: ["Postnatal Care of New Mother and Baby", "PPD – Post Partum Depression and its Solution", "Various practices to reconnect with your body after delivery", "How to slowly get into Postnatal Practices to build up strength and stamina"]
    },
    {
      title: "15. Teaching Methodology and Practicum",
      contactHours: "Contact hours vary by topic",
      description: "Professional skills for teaching",
      topics: ["Trimester specific lesson plans", "Discussion about General sequencing", "Guidelines for Yoga asanas, modifications, and contraindications", "Teaching Practices", "Assessments/Group Discussions/Case Study/Videos"]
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
            Course Syllabus (85-Hour Pre & Postnatal Yoga YTTC)
          </h2>

          <div className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Hours vs. Non-Contact Hours:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="text-gray-700">
                <strong>Contact:</strong> Physical presence with faculty for education.
              </div>
              <div className="text-gray-700">
                <strong>Non-Contact:</strong> Learning without faculty present (assigned readings, videos, webinars, written assignments, group activities, outside yoga class evaluations).
              </div>
            </div>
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
      description: "Emphasizes safety and ethics, with individuals pursuing careers as certified yoga instructors."
    },
    {
      title: "Traditional Yoga",
      description: "Rich history spanning thousands of years, various styles/lineages, emphasizes integration of body, mind, and spirit."
    },
    {
      title: "Spiritual Yoga",
      description: "Tool for connecting with higher consciousness, cultivating mindfulness, compassion, and gratitude."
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
    { time: "06:00 AM – 08:00 AM", activity: "Prenatal yoga" },
    { time: "08:00 AM – 09:00 AM", activity: "Pranayama" },
    { time: "09:00 AM – 09:45 AM", activity: "Breakfast" },
    { time: "10:00 AM – 12:00 PM", activity: "Philosophy" },
    { time: "12:00 PM – 01:00 PM", activity: "Anatomy" },
    { time: "01:00 PM – 03:00 PM", activity: "Practicum" },
    { time: "03:00 PM – 04:00 PM", activity: "Lunch" },
    { time: "04:00 PM – 06:00 PM", activity: "Postnatal yoga" },
    { time: "06:00 PM – 07:00 PM", activity: "Meditation" },
    { time: "07:00 PM – 08:00 PM", activity: "Dinner" }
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
            <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">10-Day Immersive Schedule</h3>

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
    "November 2025",
    "January 2026"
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
              <div className="text-4xl font-bold text-gray-800 mb-2">$600.00</div>
              <p className="text-gray-600 mb-2">Shared Room</p>
              <div className="text-2xl font-bold text-gray-800 mb-2">$175.00</div>
              <p className="text-gray-600 mb-2">Private Room Extra</p>
              <div className="text-xl font-bold text-gray-800">$10.00</div>
              <p className="text-gray-600 mb-4">A/c Per Day</p>
              <a
                href="https://rishikulyogshalakerala.com/85-hours-pre-postnatal-yttc-south-cliff/"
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
              <p className="text-gray-600 mb-4">20th to 30th of each month:</p>
              <div className="grid grid-cols-1 gap-3">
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
    "Accommodation",
    "Food (3 meals/day, herbal tea, vegetarian, vegan, gluten-free, allergy options)",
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
      details: "Trivandrum International Airport (TRV) - approx. 45 km. Taxis available from airport to Varkala."
    },
    {
      id: 2,
      icon: Train,
      title: "By Train",
      details: "Varkala Sivagiri railway station (VAK) - approx. 3 km. Taxis or auto-rickshaws available."
    },
    {
      id: 3,
      icon: Truck,
      title: "By Bus",
      details: "Varkala is well-connected to major cities. Taxis or auto-rickshaws from Varkala bus stop."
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
    "Near Perumkulam, South Cliff, Varakala, Thiruvananthapuram, Kerala -695141",
    "Temple Rd, near South cliff, Varkala, Kerala 695141",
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

// Main Page Component
export default function Page() {
  return (
    <div className="min-h-screen">
      <NavigationButtons />
      <ProgramOverviewSection />
      <CourseHighlightsSection />
      <CourseSyllabusSection />
      <YogaSpectrumSection />
      <DailyScheduleSection />
      <DatesAndFeesSection />
      <FacilitiesSection />
      <HowToReachSection />
      <OurLocationsSection />

      {/* Call to Action */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
            Ready to Begin Your Yoga Journey?
          </h2>
          <Link
            href="https://rishikulyogshalakerala.com/85-hours-pre-postnatal-yttc-south-cliff/"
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
}
