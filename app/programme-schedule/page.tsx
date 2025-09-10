'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Flower2, Clock, MapPin, Calendar, CheckCircle, Heart, BookOpen, Users, Star } from 'lucide-react';

// Daily Schedule Data
const dailySchedule = [
  { time: '06:00 AM – 08:00 AM', activity: 'Hatha Yoga', icon: Star },
  { time: '08:00 AM – 09:00 AM', activity: 'Pranayama', icon: Flower2 },
  { time: '09:00 AM – 10:00 AM', activity: 'Breakfast', icon: Heart },
  { time: '10:00 AM – 12:00 PM', activity: 'Philosophy', icon: BookOpen },
  { time: '12:00 PM – 01:00 PM', activity: 'Anatomy', icon: Users },
  { time: '01:00 PM – 03:00 PM', activity: 'Lunch', icon: Heart },
  { time: '03:00 PM – 04:00 PM', activity: 'Ashtanga', icon: Star },
  { time: '04:00 PM – 06:00 PM', activity: 'Meditation', icon: Flower2 },
];

// Yoga Program Details
const programDetails = [
  {
    title: "Comprehensive Curriculum",
    description: "Meets Yoga Alliance requirements and covers various aspects of yoga, meditation, and holistic wellness. Ensures a well-rounded education with a deep understanding of yoga as an art form, its practices, and its benefits.",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600"
  },
  {
    title: "Meditation & Mindfulness",
    description: "Aims to help individuals connect with their soul and find a peaceful mental space. Supports creating a mindful way of living through comprehensive yoga programs.",
    icon: Flower2,
    color: "from-purple-500 to-purple-600"
  },
  {
    title: "Yoga And Ayurveda Retreat",
    description: "Offers an immersion in the ancient healing science of Ayurveda blended with yoga practices. Promotes physical, mental, and emotional balance through integrated wellness approaches.",
    icon: Heart,
    color: "from-green-500 to-green-600"
  },
  {
    title: "Expert Yoga Teachers",
    description: "Programs are supported by expert yoga teachers who provide deep understanding of yoga as an art form, its practices, and its benefits through personalized guidance.",
    icon: Users,
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "A Spiritual Experience",
    description: "Explores ancient wisdom through authentic yoga practice, soothing meditation sessions, and deep philosophical discussions in workshops to embrace spirituality.",
    icon: Star,
    color: "from-rose-500 to-pink-600"
  },
  {
    title: "Multi-Style Yoga",
    description: "Offers a diverse range of asana practices tailored to specific needs, from gentle stretching to dynamic flows, providing physical challenges to develop great yoga teachers.",
    icon: CheckCircle,
    color: "from-teal-500 to-cyan-600"
  }
];

// Navigation Links
const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About Us', href: '/about' },
  { name: 'Booking', href: '/payment' },
  { name: 'FAQ\'s', href: '/faq' },
  { name: 'Our Yoga Teachers', href: '/teachers' },
  { name: 'Contact Us', href: '/contact' }
];

// Courses by Location
const coursesByLocation = {
  south: ['50', '85 (Pre & Postnatal)', '100', '200', '300 Hours Yoga TTC'],
  north: ['50', '85 (Pre & Postnatal)', '100', '200', '300 Hours Yoga TTC'],
  paravur: ['85 (Pre & Postnatal)', '200', '300 Hours Yoga TTC']
};

// Retreats by Location
const retreatsByLocation = {
  south: ['7', '14', '21 days Retreats'],
  north: ['7', '14', '21 days Retreats'],
  paravur: ['7', '14', '21 days Retreats']
};

// Legal Links
const legalLinks = [
  "Privacy & Policy",
  "Terms and Conditions",
  "Cancellation Policy"
];

// Social Media Platforms
const socialPlatforms = [
  { icon: 'Facebook', name: "Facebook", url: "#" },
  { icon: 'Instagram', name: "Instagram", url: "#" },
  { icon: 'Youtube', name: "YouTube", url: "#" },
  { icon: 'Twitter', name: "X (Twitter)", url: "#" },
  { icon: 'Linkedin', name: "LinkedIn", url: "#" }
];

// Locations
const locations = [
  "Temple Rd, near South cliff, Varkala, Kerala 695141",
  "Palm beach Ayurvedic beach resort, Varkala, Kerala 695141",
  "16/672, Kalakkodu Road, Pattambil, Paravur, Kerala 691302"
];

export default function ProgrammeSchedulePage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    courseType: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        courseType: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        className="relative py-20 bg-gradient-to-br from-green-50 to-yellow-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              <Flower2 className="w-12 h-12 text-green-600 inline-block mr-4" />
              Programme & Schedule
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover our transformative yoga sanctuary in Kerala, where ancient yogic wisdom meets the tranquility of nature.
              Join us on a journey of holistic wellness designed to harmonize mind, body, and soul.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Introduction Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
                Welcome to Rishikul Yogshala Kerala
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100">
                  <Flower2 className="w-8 h-8 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Ancient Yogic Wisdom</h3>
                  <p className="text-gray-600 text-sm">Experience traditional yoga practices passed down through generations.</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100">
                  <Heart className="w-8 h-8 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Holistic Transformation</h3>
                  <p className="text-gray-600 text-sm">Dedicated to guiding you toward harmony between mind, body, and soul.</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100">
                  <Star className="w-8 h-8 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Immersive Experience</h3>
                  <p className="text-gray-600 text-sm">Enjoy carefully designed programs combining yoga, meditation, and Ayurveda.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Yoga Program Details Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Our Yoga Program Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programDetails.map((detail, index) => {
                const IconComponent = detail.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-green-100 hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${detail.color} rounded-full flex items-center justify-center mb-6 mx-auto`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{detail.title}</h3>
                    <p className="text-gray-600 text-center leading-relaxed">{detail.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <p className="text-lg text-gray-700 max-w-4xl mx-auto">
                Experience the vast world of yoga amidst Kerala's natural splendor, where traditional practices meet modern wellness needs.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Daily Schedule Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Daily Schedule (Example)
            </h2>

            <div className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-8 shadow-lg border border-green-100">
              <h3 className="text-xl font-semibold text-green-800 mb-6 text-center">Typical Day Schedule</h3>

              <div className="space-y-4">
                {dailySchedule.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.div
                      key={index}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-lg p-6 shadow-sm border border-gray-100"
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="font-semibold text-gray-800 border-r-2 border-green-600 pr-4 mb-2 sm:mb-0 flex items-center">
                        <IconComponent className="w-4 h-4 text-green-600 mr-2" />
                        <span className="font-semibold">{item.time}</span>
                      </div>
                      <div className="text-gray-700 ml-0 sm:ml-4 text-center sm:text-left flex items-center">
                        <span className="text-lg">{item.activity}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 p-6 bg-yellow-50 rounded-lg">
                <p className="text-gray-700 text-center">
                  <strong>Note:</strong> Our schedules are thoughtfully crafted to balance intensive practice with adequate rest and nourishment,
                  ensuring a sustainable and enriching yoga journey.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Our Locations
            </h2>

            <div className="space-y-4 mb-12">
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-center bg-gradient-to-r from-white to-green-50 rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <MapPin className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-center">{location}</span>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
              {Object.entries(coursesByLocation).map(([location, courses], index) => (
                <motion.div
                  key={location}
                  className="bg-white rounded-lg p-8 shadow-md border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <h3 className="text-xl font-bold text-green-800 mb-4 capitalize">
                    Kerala Varkala {location === 'south' ? 'South' : location === 'north' ? 'North' : 'Paravur'}
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <BookOpen className="w-4 h-4 mr-2 text-green-600" />
                        Yoga TTC Courses
                      </h4>
                      <div className="space-y-2">
                        {courses.map((course, idx) => (
                          <div key={idx} className="bg-green-50 rounded p-2 border-l-4 border-green-600">
                            <span className="font-medium text-gray-800">{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <Heart className="w-4 h-4 mr-2 text-yellow-600" />
                        Retreats
                      </h4>
                      <div className="space-y-2">
                        {retreatsByLocation[location as keyof typeof retreatsByLocation].map((retreat, idx) => (
                          <div key={idx} className="bg-yellow-50 rounded p-2 border-l-4 border-yellow-600">
                            <span className="font-medium text-gray-800">{retreat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Enquire Now
            </h2>

            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg shadow-lg border border-green-100 p-8">
              {isSubmitted ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
                  <p className="text-lg text-gray-700">Your inquiry has been submitted successfully. We'll get back to you soon!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="Enter your first name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Enter your last name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="courseType" className="block text-sm font-medium text-gray-700 mb-2">
                      Select Course Interest *
                    </label>
                    <select
                      id="courseType"
                      name="courseType"
                      value={formData.courseType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    >
                      <option value="">Choose a course</option>
                      <option value="50hrs">50 Hours Yoga TTC</option>
                      <option value="85hrs">85 Hours Pre & Postnatal Yoga TTC</option>
                      <option value="100hrs">100 Hours Yoga TTC</option>
                      <option value="200hrs">200 Hours Yoga TTC</option>
                      <option value="300hrs">300 Hours Yoga TTC</option>
                      <option value="retreats">Yoga Retreats</option>
                      <option value="ayurveda">Ayurveda Retreats</option>
                      <option value="other">Any Other Courses</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Links */}
      <section className="relative py-8 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Quick Links</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">
              {navigationLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="bg-white rounded-lg p-3 shadow-sm border border-green-100 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.02 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-sm font-medium text-gray-800 hover:text-green-700 transition-colors">
                    {link.name}
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="text-center mb-8">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Follow Us</h4>
              <div className="flex justify-center space-x-6 mb-4">
                {socialPlatforms.map((platform, index) => (
                  <div key={platform.name} className="text-center">
                    <a href={platform.url} className="text-green-600 hover:text-green-700 transition-colors">
                      <div className="text-2xl pb-2">{platform.icon}</div>
                    </a>
                    <div className="text-xs text-gray-600">{platform.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mb-8">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-600 hover:text-green-700 transition-colors hover:underline"
                >
                  {link}
                </a>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-500 text-sm">© Copyrights 2000-2025 All Rights Reserved</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
