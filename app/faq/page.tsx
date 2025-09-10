'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, ChevronDown, ChevronUp, MessageCircle, Users, Award, Clock, MapPin, Phone, Mail, Heart, Zap } from 'lucide-react';

// FAQ Categories and Questions
const faqCategories = [
  {
    id: 'general',
    title: 'General Information',
    faqs: [
      {
        id: 1,
        question: "What is Rishikul Yogshala Kerala?",
        answer: "Rishikul Yogshala Kerala is a Yoga Alliance-certified yoga school offering Multi-style Yoga Teacher Training Courses (TTCs) and Yoga Retreats in Varkala, Kerala. They focus on traditional Hatha, Ashtanga, Vinyasa, and Iyengar yoga, complemented by Pranayama, Meditation, and Ayurvedic wisdom.",
        icon: "Flower2",
        gradient: "from-emerald-400 to-green-600"
      },
      {
        id: 2,
        question: "Where is Rishikul Yogshala Kerala Located?",
        answer: "They have multiple locations in Varkala, Kerala, including South Cliff, North Cliff, and Paravur. The exact addresses are provided on the website.",
        icon: "MapPin",
        gradient: "from-teal-400 to-cyan-600"
      },
      {
        id: 3,
        question: "What is the mission of Rishikul Yogshala Kerala?",
        answer: "Their mission is to preserve and promote the authentic teachings of yoga, sharing ancient Indian wisdom globally to help individuals achieve their true potential for health, happiness, and peace.",
        icon: "Flower2",
        gradient: "from-yellow-400 to-orange-600"
      }
    ]
  },
  {
    id: 'ttcs',
    title: 'Yoga Teacher Training Courses (TTCs)',
    faqs: [
      {
        id: 4,
        question: "What types of Yoga Teacher Training Courses do you offer?",
        answer: "They offer various durations: 50 Hours Yoga TTC, 85 Hours Pre & Postnatal Yoga TTC, 100 Hours Yoga TTC, 200 Hours Yoga TTC, 300 Hours Yoga TTC. These courses are multi-style, covering Hatha, Ashtanga, Vinyasa, and Iyengar yoga, along with Pranayama, Meditation, Anatomy, Philosophy, and Teaching Methodology.",
        icon: "Award",
        gradient: "from-green-400 to-blue-600"
      },
      {
        id: 5,
        question: "Are your Yoga Teacher Training Courses certified?",
        answer: "Yes, all their Yoga Teacher Training Courses (TTCs) are certified by Yoga Alliance, USA. Upon successful completion, students receive a Yoga Alliance-recognized certification (e.g., RYT 200, RYT 300, RYT 500 when combined with a 200-hour).",
        icon: "Award",
        gradient: "from-purple-400 to-pink-600"
      },
      {
        id: 6,
        question: "Who are the instructors at Rishikul Yogshala Kerala?",
        answer: "The courses are led by experienced and RYT-certified yoga instructors, including Master Gangesha and Master Bipin Baloni, who provide guidance, personalized attention, and a deep understanding of yoga.",
        icon: "Users",
        gradient: "from-yellow-400 to-red-600"
      },
      {
        id: 7,
        question: "What is the curriculum for your TTCs?",
        answer: "The curriculum typically covers Techniques, Training and Practice (Asanas, Pranayama, Kriyas, Chanting, Meditation), Teaching Methodology, Anatomy and Physiology, Yoga Philosophy, Lifestyle and Ethics, and Practicum. Specific hours for each module vary by course duration.",
        icon: "MessageCircle",
        gradient: "from-teal-400 to-blue-600"
      },
      {
        id: 8,
        question: "Is previous yoga experience required for TTCs?",
        answer: "Most of their TTCs, especially the 50, 100, and 200-hour courses, are suitable for beginners as well as experienced practitioners. The 300-hour TTC is designed for advanced practitioners who have already completed a 200-hour certification.",
        icon: "Users",
        gradient: "from-green-400 to-cyan-600"
      },
      {
        id: 9,
        question: "What is included in the course fees?",
        answer: "Course fees typically include residential accommodation, all meals (pure vegetarian & yogic food with vegan & gluten-free options), weekly excursions, and the full training program with certification. Airport pickup assistance is offered but usually incurs separate charges.",
        icon: "Clock",
        gradient: "from-emerald-400 to-green-600"
      }
    ]
  },
  {
    id: 'retreats',
    title: 'Yoga and Ayurveda Retreats',
    faqs: [
      {
        id: 10,
        question: "What types of Yoga and Ayurveda Retreats do you offer?",
        answer: "They offer 7-day, 14-day, and 21-day Yoga and Ayurveda Retreats in their Varkala locations.",
        icon: "Flower2",
        gradient: "from-orange-400 to-red-500"
      },
      {
        id: 11,
        question: "What is included in the retreat programs?",
        answer: "Retreats include daily yoga and guided meditation, authentic Ayurveda treatments, nourishing Sattvic meals, accommodation, and weekly excursions, designed for holistic wellness and mental peace.",
        icon: "Heart",
        gradient: "from-pink-400 to-rose-600"
      },
      {
        id: 12,
        question: "Is previous experience needed for retreats?",
        answer: "Their retreats are generally suitable for beginners, aiming to help individuals reconnect with their body, mind, and spirit.",
        icon: "Users",
        gradient: "from-yellow-400 to-amber-600"
      }
    ]
  },
  {
    id: 'accommodation',
    title: 'Accommodation and Food',
    faqs: [
      {
        id: 13,
        question: "What kind of accommodation is provided?",
        answer: "Residential accommodation is provided, with options for private or shared rooms. Specific details like AC availability and associated costs can vary by program and location.",
        icon: "MapPin",
        gradient: "from-green-400 to-emerald-600"
      },
      {
        id: 14,
        question: "What kind of food is served?",
        answer: "They serve pure vegetarian and yogic food, three times a day (breakfast, lunch, dinner), along with herbal tea. Vegan, gluten-free, and allergy-specific options are available on demand. Meals are prepared using fresh, locally sourced ingredients.",
        icon: "Clock",
        gradient: "from-teal-400 to-cyan-600"
      },
      {
        id: 15,
        question: "Are there facilities like Wi-Fi and hot water?",
        answer: "Yes, facilities typically include 24/7 WiFi, hot water, a help desk, health care services, and a travel desk.",
        icon: "Zap",
        gradient: "from-yellow-400 to-orange-600"
      }
    ]
  },
  {
    id: 'travel',
    title: 'Travel and Logistics',
    faqs: [
      {
        id: 16,
        question: "How can I reach Rishikul Yogshala Kerala?",
        answer: "By Air: Trivandrum International Airport (TRV) is the nearest, about 45 km away. Taxis are available. By Train: Varkala Sivagiri railway station (VAK) is the nearest, about 3 km away. Taxis or auto-rickshaws are available. By Bus: Varkala is well-connected by bus to major cities. Taxis or auto-rickshaws are available from the Varkala bus stop. By Car: Accessible via NH 66 from Trivandrum and Kochi. Airport pickup assistance is offered, but charges are usually separate from the course fee.",
        icon: "MapPin",
        gradient: "from-emerald-400 to-green-600"
      },
      {
        id: 17,
        question: "What if I have other questions not covered here?",
        answer: "You can contact them via email at contact.us@rishikulyogshalakerala.com or call them at +91 91083 83786 or +91 80899 98454.",
        icon: "MessageCircle",
        gradient: "from-teal-400 to-blue-600"
      }
    ]
  }
];

// Flatten all FAQs into a single array and create icon components
const faqs = faqCategories.flatMap(category =>
  category.faqs.map(faq => ({
    ...faq,
    icon: (() => {
      const icons: { [key: string]: any } = {
        Flower2,
        MapPin,
        Award,
        Users,
        MessageCircle,
        Clock,
        Heart,
        Zap
      };
      return icons[faq.icon];
    })()
  }))
);

const contactInfo = {
  email: "contact.us@rishikulyogshalakerala.com",
  phones: ["+91 91083 83786", "+91 80899 98454"],
  legalName: "Rishikul Foundation"
};

const policies = [
  "Privacy & Policy",
  "Terms and Conditions",
  "Cancellation Policy"
];

export default function FAQPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <>
      {/* Hero Section */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-yellow-50">
          {/* Floating Geometric Shapes */}
          <motion.div
            className="absolute top-16 left-16 w-40 h-40 bg-emerald-200/20 rounded-full blur-2xl"
            animate={{
              y: [0, 50, 0],
              x: [0, 30, 0],
              scale: [1, 1.2, 1],
              rotate: [0, 360, 0]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl"
            animate={{
              y: [0, -60, 0],
              x: [0, -40, 0],
              scale: [1, 0.8, 1],
              rotate: [360, 0, 360]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="faq-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                  <circle cx="30" cy="30" r="1" fill="#059669" opacity="0.3"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#faq-grid)"/>
            </svg>
          </div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                <Flower2 className="w-10 h-10 text-white" />
              </div>
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-light text-gray-900 mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
              Frequently Asked
            </span>
            <br />
            <span className="text-gray-800 font-normal">Questions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Find answers to everything you need to know about our transformative yoga teacher training programs and retreat experiences
          </motion.p>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto"
          >
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/30">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">15K+</div>
              <div className="text-sm text-gray-600">Students Trained</div>
            </div>

            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/30">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">100+</div>
              <div className="text-sm text-gray-600">Countries Served</div>
            </div>

            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/30">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">10+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-gray-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50/30 via-white/50 to-yellow-50/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">

            {/* Section Header */}
            <motion.div
              className="text-center mb-16"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Common Questions Answered
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to know before starting your yoga journey with us
              </p>
            </motion.div>

            {/* FAQ Accordions */}
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/40 overflow-hidden"
                >
                  <motion.button
                    className={`w-full flex items-center justify-between p-8 text-left transition-all duration-300 ${
                      openFAQ === faq.id ? 'bg-gradient-to-r from-emerald-50 to-yellow-50' : ''
                    }`}
                    onClick={() => toggleFAQ(faq.id)}
                    whileHover={{ backgroundColor: openFAQ !== faq.id ? "rgba(16, 185, 129, 0.05)" : undefined }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-full bg-gradient-to-br ${faq.gradient} text-white shadow-lg`}>
                        {React.createElement(faq.icon)}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {faq.question}
                      </h3>
                    </div>

                    <motion.div
                      animate={{ rotate: openFAQ === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-4 flex-shrink-0"
                    >
                      {openFAQ === faq.id ? (
                        <ChevronUp className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-emerald-600" />
                      )}
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {openFAQ === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.25, 0.1, 0.25, 1]
                        }}
                        className="overflow-hidden"
                      >
                        <div className={`px-8 pb-8 bg-gradient-to-br ${faq.gradient} bg-opacity-5`}>
                          <motion.div
                            className="pt-6 border-t border-gray-200/50"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            <p className="text-gray-700 leading-relaxed text-base pl-16">
                              {faq.answer}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <motion.section
        className="py-20 bg-gradient-to-r from-emerald-600 to-yellow-600 text-white"
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-yellow-600"
          animate={{
            background: [
              "linear-gradient(45deg, #059669, #fbbf24)",
              "linear-gradient(135deg, #059669, #fbbf24)",
              "linear-gradient(225deg, #059669, #fbbf24)",
              "linear-gradient(45deg, #059669, #fbbf24)"
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-8 h-8" />
              </div>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Still Have Questions?
            </motion.h2>

            <motion.p
              className="text-xl text-white/90 mb-8"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Our experienced team is here to help you find the perfect program for your journey
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-600 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, backgroundColor: "#f8fafc" }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Contact Us
              </motion.a>

              <motion.a
                href="/"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Flower2 className="w-5 h-5 mr-2" />
                View Courses
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
