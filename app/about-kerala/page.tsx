'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, Send, Flower2, Users, Award, Heart, Globe, BookOpen, Star, Target, Calendar, Clock, CheckCircle, Palmtree, Mountain, Waves, Sparkles, TreePine, Camera, Plane, Umbrella } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Kerala's Natural Beauty Features
const naturalFeatures = [
  {
    title: 'Backwaters',
    description: 'Serene network of lagoons, lakes, canals, and rivers, with houseboats and traditional villages.',
    icon: Waves,
    image: '/home/backwaters.jpg',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    title: 'Beaches',
    description: 'Golden sands meeting the Arabian Sea, including famous spots like Varkala Beach with cliffs and sunset views.',
    icon: Sparkles,
    image: '/home/beaches.jpg',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    title: 'Mountains & Hills',
    description: 'Majestic Western Ghats with lush tea plantations like Munnar, spice gardens, waterfalls, and diverse wildlife.',
    icon: Mountain,
    image: '/home/mountains.jpg',
    color: 'from-green-600 to-teal-700'
  },
  {
    title: 'Lush Greenery',
    description: 'Abundant tropical foliage, coconut groves, and paddy fields contribute to its refreshing atmosphere.',
    icon: TreePine,
    image: '/home/greenery.jpg',
    color: 'from-emerald-500 to-green-600'
  }
];

// Cultural Heritage Elements
const culturalElements = [
  {
    title: 'Classical Arts',
    description: 'Home to Kathakali (elaborate dance-drama) and Mohiniyattam (graceful classical dance).',
    icon: Star,
    image: '/home/arts.jpg'
  },
  {
    title: 'Festivals',
    description: 'Celebrates colorful festivals like Onam (harvest festival) and Thrissur Pooram (elephant parade).',
    icon: Sparkles,
    image: '/home/festivals.jpg'
  },
  {
    title: 'Ayurveda',
    description: 'Birthplace of Ayurveda, offering ancient healing traditions, rejuvenation therapies, and natural wellness.',
    icon: Heart,
    image: '/home/ayurveda.jpg'
  },
  {
    title: 'Spirituality',
    description: 'Many ancient temples, churches, and mosques, reflecting rich spiritual tapestry and harmonious coexistence.',
    icon: Flower2,
    image: '/home/spirituality.jpg'
  }
];

// Why Kerala is Ideal for Yoga
const keralaAdvantages = [
  {
    title: 'Peaceful Atmosphere',
    description: 'The serene environment and natural landscapes are conducive to yoga and meditation.',
    icon: Heart
  },
  {
    title: 'Ayurvedic Heritage',
    description: 'The strong presence of Ayurveda enhances holistic wellness practices.',
    icon: Sparkles
  },
  {
    title: 'Cultural Immersion',
    description: 'Offers a unique opportunity to experience rich Indian culture and spirituality.',
    icon: Globe
  },
  {
    title: 'Relaxation',
    description: 'Provides an escape from the hustle and bustle, allowing for deep relaxation and rejuvenation.',
    icon: Umbrella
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

export default function KeralaPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    interest: '',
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
              <Palmtree className="w-12 h-12 text-green-600 inline-block mr-4" />
              About Kerala
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Discovering "God's Own Country" - Kerala, a land of unparalleled natural beauty, rich cultural heritage, and spiritual tranquility.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">God's Own Country</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">Land of Coconuts</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 border border-green-200">
                <span className="text-green-800 font-semibold">Yoga Paradise</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Introduction to Kerala */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-lg border border-green-100 mb-12">
              <Globe className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to Kerala</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Kerala, India's southernmost state, is reverently dubbed "God's Own Country" and the "Land of Coconuts". Here, nature's grandeur meets cultural richness, creating an enchanting tapestry that attracts seekers from around the world.
              </p>
              <p className="text-green-700 font-semibold italic">
                "An ideal destination for those seeking tranquility, self-discovery, and authentic yoga experiences."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Natural Beauty Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Natural Beauty and Landscape
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {naturalFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{feature.title}</h3>

                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Cultural Heritage and Traditions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {culturalElements.map((element, index) => {
                const IconComponent = element.icon;
                return (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100 hover:shadow-lg transition-shadow duration-300"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-center mb-4">
                      <IconComponent className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h3 className="text-lg font-bold text-gray-800">{element.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm text-center leading-relaxed">{element.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rishikul Yogshala's Connection */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Rishikul Yogshala's Connection to Kerala
            </h2>

            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-green-100 mb-8">
              <Flower2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Rishikul Yogshala Kerala is nestled in this tranquil and vibrant environment, providing an immersive experience that blends authentic yoga teachings with the serene charm of Kerala. We invite individuals to connect with their inner self and embark on a transformative journey amidst Kerala's unparalleled beauty.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Kerala is Ideal for Yoga */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Why Kerala is Ideal for Yoga and Wellness
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {keralaAdvantages.map((advantage, index) => {
                const IconComponent = advantage.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center gap-4 bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="bg-green-100 rounded-full p-4">
                      <IconComponent className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">{advantage.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{advantage.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
              Experience the Magic of Kerala
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Join us in God's Own Country and discover why Kerala is the ultimate destination for yoga enthusiasts and spiritual seekers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/curriculum"
                className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Explore Our Classes
              </Link>
              <Link
                href="/teacher-training"
                className="inline-block bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-xl hover:bg-green-800 transition-colors duration-200 shadow-lg border-2 border-white"
              >
                Teacher Training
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
              Our Locations in Kerala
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
              <h3 className="text-xl font-bold text-gray-800 mb-4">Experience Kerala's Natural Beauty</h3>
              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950425.881045652!2d74.6265718!3d10.1631819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd5827c9e170!2sKerala!5e0!3m2!1sen!2sin!4v1567890123000!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Kerala Locations"
                ></iframe>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                *Explore Kerala's diverse landscapes from serene backwaters to majestic mountains. Our locations offer the perfect setting for yoga and wellness retreat experiences.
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
              Discover Kerala with Us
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
                    <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">
                      Interest
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    >
                      <option value="">Select an interest</option>
                      <option value="yoga-courses">Yoga Courses</option>
                      <option value="teacher-training">Teacher Training</option>
                      <option value="ayurveda">Ayurveda Retreats</option>
                      <option value="retreats">Yoga Retreats</option>
                      <option value="other">Other</option>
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
                    placeholder="Tell us about your interest in Kerala's natural beauty and yoga experience..."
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
