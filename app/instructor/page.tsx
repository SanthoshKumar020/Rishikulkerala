'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, Send, Flower2, Users, Award, Heart, Globe, BookOpen, Star, Target, Calendar, Clock, CheckCircle, Sparkles, Mountain, Waves, ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Yoga Styles Offered
const yogaStyles = [
  {
    title: 'Hatha Yoga',
    icon: Heart,
    color: 'from-orange-500 to-red-600',
    philosophy: 'Focus on reviving pure, natural, and peaceful living.',
    content: 'Covers everything from basics to complex methods. Learning from highly qualified teachers to cultivate values like courage, determination, and patience.',
    image: '/home/yoga1.jpg'
  },
  {
    title: 'Ashtanga Yoga',
    icon: Star,
    color: 'from-blue-500 to-indigo-600',
    philosophy: 'Graceful discipline uniting breath and movement for inner freedom and self-mastery.',
    content: 'Designed to advance practice to the next level. Knowledgeable instructors guide through Ashtanga Yoga techniques to deepen practice and achieve goals.',
    image: '/home/yoga2.jpg'
  },
  {
    title: 'Vinyasa Yoga',
    icon: Sparkles,
    color: 'from-purple-500 to-pink-600',
    philosophy: 'Moving meditation that rhymes breath with movement.',
    content: 'Perfect for deepening practice and becoming a certified instructor in this style. Builds strength, flexibility, endurance, mindfulness, and relaxation.',
    image: '/home/yoga3.jpg'
  }
];

// Rewards of Certification
const rewardsOfCertification = [
  "Unlock ancient yoga wisdom from its source",
  "Become a world-renowned yoga instructor",
  "Join the Indian yogic movement",
  "Meet fellow yoga enthusiasts globally",
  "Learn from experienced yoga gurus in Kerala",
  "Return home with a peaceful mind, healthier body, and deeper purpose"
];

// Best Tourist Places in Kerala
const touristPlaces = [
  {
    name: 'Munnar',
    description: 'Green paradise with tea gardens, hills, Eravikulam National Park, Kundala Lake',
    icon: Mountain,
    image: '/home/munnar.jpg'
  },
  {
    name: 'Alleppey',
    description: 'Unique waterways, houseboats, local food, sunsets',
    icon: Waves,
    image: '/home/alleppey.jpg'
  },
  {
    name: 'Fort Kochi',
    description: 'Old town with historical buildings, Chinese fishing nets, art, and performances',
    icon: Star,
    image: '/home/fortkochi.jpg'
  },
  {
    name: 'Varkala',
    description: 'Golden beaches, clear blue water, relaxation, water sports, Ayurvedic treatments',
    icon: Sparkles,
    image: '/home/varkala.jpg'
  },
  {
    name: 'Thekkady',
    description: 'Wild animals, thick forests, boat safaris (elephants, tigers, species), spice gardens',
    icon: Heart,
    image: '/home/thekkady.jpg'
  },
  {
    name: 'Trivandrum',
    description: 'Capital city, culture, history, Padmanabhaswamy Temple, Napier Museum',
    icon: Compass,
    image: '/home/trivandrum.jpg'
  }
];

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

export default function InstructorPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    courseType: ''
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
              Certified Yoga Instructor Course In India
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Yoga Teacher Training is about guiding souls towards self-discovery, healing, and transformation, one breath at a time.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/payment"
                className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-xl hover:bg-green-700 transition-colors duration-200 shadow-lg"
              >
                Start Your Journey
              </Link>
              <Link
                href="#yoga-styles"
                className="inline-block bg-yellow-600 text-white px-8 py-4 rounded-lg font-bold text-xl hover:bg-yellow-700 transition-colors duration-200 shadow-lg"
              >
                Explore Styles
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Introduction Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-lg border border-green-100 mb-12">
              <Award className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Become a Certified Yoga Instructor</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                For those interested in becoming a yoga instructor and sharing yoga knowledge.
                Expert yoga teachers specialize in training multi-style yoga forms to develop skilled yoga instructors and experienced yogis.
              </p>
              <p className="text-gray-600 italic">
                "The journey requires patience and a sincere desire to share the benefits of Yoga."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Yoga Styles Section */}
      <section id="yoga-styles" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Yoga Styles Offered for Instructor Training
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {yogaStyles.map((style, index) => {
                const IconComponent = style.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${style.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{style.title}</h3>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-green-700 text-sm mb-1">Philosophy</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{style.philosophy}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-green-700 text-sm mb-1">Training Program</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{style.content}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rewards of Certification Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Rewards of Graduating with Yoga Instructor Certification in India
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rewardsOfCertification.map((reward, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="bg-green-600 rounded-full p-3 flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{reward}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join Rishikul Yogshala Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Join Rishikul Yogshala for Yoga Teacher Training in Kerala
            </h2>

            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-green-100 mb-8">
              <Globe className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Registered yoga school in the peaceful landscapes of Kerala. Experience blissful practice among natural landscapes and training under experienced yoga teachers with a Yoga Alliance-certified curriculum.
              </p>
              <blockquote className="text-lg text-green-700 font-semibold italic">
                "Let the beauty of Kerala and the joy of Yoga guide you towards a path of self-discovery and inner peace."
              </blockquote>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tourist Places Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Best Tourist Places To Visit In Kerala
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {touristPlaces.map((place, index) => {
                const IconComponent = place.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100 hover:shadow-lg transition-shadow duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="text-center mb-4">
                      <IconComponent className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h3 className="text-lg font-bold text-gray-800">{place.name}</h3>
                    </div>
                    <p className="text-gray-600 text-sm text-center leading-relaxed">{place.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Locations of Rishikul Yogshala Kerala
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
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name"
                      className="w-full"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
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

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="courseType" className="block text-sm font-medium text-gray-700 mb-2">
                    Select the Course *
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
                    <option value="50hrs">50Hrs Yoga TTC</option>
                    <option value="100hrs">100Hrs Yoga TTC</option>
                    <option value="200hrs">200Hrs Yoga TTC</option>
                    <option value="300hrs">300Hrs Yoga TTC</option>
                    <option value="yoga-retreat">Yoga Retreats</option>
                    <option value="ayurveda-retreat">Ayurveda Retreats</option>
                    <option value="other">Any Other Courses</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                >
                  Send Inquiry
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
