'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, Send, Flower2, Users, Award, Heart, Globe, BookOpen, Star, Target, Calendar, Clock, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Type definitions
type ModuleContent = string[] | { [key: string]: string[] };

interface CurriculumModule {
  title: string;
  hours: string;
  icon: any;
  color: string;
  content: ModuleContent;
}

// Curriculum Modules Data
const curriculumModules: CurriculumModule[] = [
  {
    title: 'Techniques, Training And Practice (100 Hours)',
    hours: '100 Hours',
    icon: Star,
    color: 'from-green-500 to-emerald-600',
    content: {
      'Hatha Yoga - Primary Series': [
        'Introduction to Hatha Yoga',
        'Surya Namaskar (Sun Salutations) with Mantra Awareness',
        'Sukshma Vyayama (joints and glands exercise)',
        'Asana Series: Standing, Kneeling, Sitting, Prone Position, Supine, and Inverted Poses',
        'Hatha Yoga benefits and its risks',
        'Pranayama techniques while performing Hatha Yoga'
      ],
      'Ashtanga Yoga - Primary Series': [
        'Ashtanga Yoga: its origin, history, and philosophy',
        'Introduction to the Eight Limbs of Yoga',
        'Practicing Ashtanga series',
        'Pranayama and Meditation while performing asanas'
      ]
    }
  },
  {
    title: 'Teaching Methodology (25 Hours)',
    hours: '25 Hours',
    icon: Users,
    color: 'from-blue-500 to-indigo-600',
    content: [
      'Adjustment and alignment principles while teaching',
      'Learning modifications of asanas',
      'How to correct postures verbally during yoga class',
      'Benefits and limitations of asanas',
      'Business studies in the yoga teaching career'
    ]
  },
  {
    title: 'Anatomy and Physiology (20 Hours)',
    hours: '20 Hours',
    icon: Heart,
    color: 'from-purple-500 to-pink-600',
    content: [
      'Understanding Yoga Anatomy (working of bodily systems and the effect of yoga practice on the body)',
      'Performing Shatkarmas (cleansing techniques)',
      'Basic injury prevention techniques for safety during Asana classes'
    ]
  },
  {
    title: 'Yoga Philosophy, Lifestyle and Ethics for Yoga Teachers (30 Hours)',
    hours: '30 Hours',
    icon: BookOpen,
    color: 'from-orange-500 to-red-600',
    content: [
      'Meaning and importance of Yoga',
      'Spiritual teachings in yoga',
      'Study of ancient Yogic scriptures',
      'Introduction to Yogic Lifestyle',
      'Yoga Ethics for Teachers and Students'
    ]
  },
  {
    title: 'Practicum (10 Hours)',
    hours: '10 Hours',
    icon: Target,
    color: 'from-teal-500 to-cyan-600',
    content: [
      'Understanding the Yoga Teaching Process',
      'Techniques and skills for teaching Yoga: observation, demonstration, assistance, lesson planning and more.',
      'Preparing yoga sequence for a class session',
      'Teaching an actual class',
      'Practicals and written exams'
    ]
  }
];

// Contact Information
const contactInfo = {
  email: ["contact.us@rishikulyogshalakerala.com"],
  phones: ["+91 91083 83786", "+91 80899 98454"],
  whatsapp: "+91 91083 83786"
};

// Physical Locations
const locations = [
  {
    name: "Main/South Cliff Location",
    address: "Temple Rd, near South cliff, Varkala, Kerala 695141, India"
  },
  {
    name: "Palm Beach Location",
    address: "Palm beach Ayurvedic beach resort, Varkala, Kerala 695141, India"
  },
  {
    name: "Paravur Location",
    address: "16/672, Kalakkodu Road, Pattambil, Paravur, Kerala 691302, India"
  }
];

// Quick Links
const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About Us', href: '/about' },
  { name: 'Booking', href: '/payment' },
  { name: 'FAQ\'s', href: '/faq' },
  { name: 'Our Yoga Teachers', href: '/teachers' },
  { name: 'Contact', href: '/contact' }
];

// Legal Links
const legalLinks = [
  "Privacy & Policy",
  "Terms and Conditions",
  "Cancellation Policy"
];

// Social Media Platform
const socialPlatforms = [
  { icon: Users, name: "Facebook", url: "#" },
  { icon: Heart, name: "Instagram", url: "#" },
  { icon: Star, name: "YouTube", url: "#" },
  { icon: BookOpen, name: "X (Twitter)", url: "#" },
  { icon: Target, name: "LinkedIn", url: "#" }
];

export default function CurriculumPage() {
  const [activeModule, setActiveModule] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    courseInterest: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const nextModule = () => {
    setActiveModule((prev) => (prev + 1) % curriculumModules.length);
  };

  const prevModule = () => {
    setActiveModule((prev) => (prev - 1 + curriculumModules.length) % curriculumModules.length);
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
              Curriculum
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Yoga Teacher Training curriculum is recognized by Yoga Alliance. Each course covers similar topics but with varying intensities and durations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">Yoga Alliance Registered</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">Comprehensive Yoga Education</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">Ancient Wisdom & Modern Practice</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Curriculum Modules Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Yoga Teacher Training Course (TTC) Curriculum Modules
            </h2>

            <p className="text-center text-gray-600 mb-12 text-lg">
              Note: The provided text for 50 Hrs, 100 Hrs, and 300 Hrs lists identical curriculum details and hours for each module.
              This suggests a standardized module structure, with the intensity/depth likely increasing with course duration.
            </p>

            {/* Module Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {curriculumModules.map((module, index) => {
                const IconComponent = module.icon;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveModule(index)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                      activeModule === index
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-green-50 text-green-700 hover:bg-green-100'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {module.title.split('(')[0].trim()}
                  </button>
                );
              })}
            </div>

            {/* Active Module Content */}
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-lg border border-green-100">
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={prevModule}
                  className="p-2 rounded-full bg-white hover:bg-gray-50 border border-green-200"
                >
                  <ChevronLeft className="w-5 h-5 text-green-600" />
                </button>

                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{curriculumModules[activeModule].title}</h3>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span className="text-lg font-semibold text-green-700">{curriculumModules[activeModule].hours}</span>
                  </div>
                </div>

                <button
                  onClick={nextModule}
                  className="p-2 rounded-full bg-white hover:bg-gray-50 border border-green-200"
                >
                  <ChevronRight className="w-5 h-5 text-green-600" />
                </button>
              </div>

              {/* Module Content */}
              <div className="space-y-6">
                {(() => {
                  let contentItems: string[] = [];

                  if (Array.isArray(curriculumModules[activeModule].content)) {
                    contentItems = curriculumModules[activeModule].content as string[];
                  } else {
                    // Handle object case with proper type checking
                    const objContent = curriculumModules[activeModule].content as { [key: string]: string[] };
                    contentItems = Object.values(objContent).flat();
                  }

                  return contentItems.map((item: string, index: number) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </motion.div>
                  ));
                })()}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
              Create your future in yoga with Rishikul Yogshala
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              A yoga school you can trust and where you can explore and master any yoga style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/payment"
                className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Now
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-xl hover:bg-green-800 transition-colors duration-200 shadow-lg border-2 border-white"
              >
                Enquire Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Our Locations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                >
                  <MapPin className="w-6 h-6 text-green-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{location.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{location.address}</p>
                </motion.div>
              ))}
            </div>

            {/* Google Maps Integration */}
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Our Primary Location</h3>
              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39385.15675528508!2d76.88557791311864!3d8.737790079220844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05975f1e5e4e4f%3A0x2c67b9d3340fef40!2sVarkala%2C%20Kerala%2C%20India!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Rishikul Yogshala Kerala Location"
                ></iframe>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                *Showing South Cliff location map. All our locations are easily accessible with ample parking facilities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Get In Touch
            </h2>

            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg border border-green-100 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email address"
                      className="w-full"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Number
                    </label>
                    <Input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="courseInterest" className="block text-sm font-medium text-gray-700 mb-2">
                      Course Interest
                    </label>
                    <select
                      id="courseInterest"
                      name="courseInterest"
                      value={formData.courseInterest}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    >
                      <option value="">Select a course</option>
                      <option value="50hrs">50 Hours Yoga TTC</option>
                      <option value="85hrs">85 Hours Pre & Postnatal Yoga TTC</option>
                      <option value="100hrs">100 Hours Yoga TTC</option>
                      <option value="200hrs">200 Hours Yoga TTC</option>
                      <option value="300hrs">300 Hours Yoga TTC</option>
                      <option value="retreat">Yoga Retreats</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder="Tell us about yourself and your interest in yoga..."
                    className="w-full"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Links Footer */}
      <section className="relative py-12 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Quick Links</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="bg-white rounded-lg p-3 shadow-sm border border-green-100 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                >
                  <div className="text-sm font-medium text-gray-800 hover:text-green-700 transition-colors">
                    {link.name}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-8 mt-8 pt-6 border-t border-gray-300">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-600 hover:text-green-700 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center mt-6">
              <p className="text-gray-500 text-sm">
                © Copyrights 2000-2025 All Rights Reserved
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
