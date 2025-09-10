'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  Flower2,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Linkedin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Contact Information
const contactInfo = {
  email: "contact.us@rishikulyogshalakerala.com",
  phones: ["+91 91083 83786", "+91 80899 98454", "+98 93807 04308"],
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
  },
  {
    name: "Tehran, Iran Office",
    address: "Unit H2, Level +5, Ava Platt Commercial Complex, Moheddanesh St., Aghdasiyeh St., Tehran, Iran",
    flag: "/iranlogo.png" // Iran flag path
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
  { icon: Facebook, name: "Facebook", url: "#" },
  { icon: Instagram, name: "Instagram", url: "#" },
  { icon: Youtube, name: "YouTube", url: "#" },
  { icon: Twitter, name: "X (Twitter)", url: "#" },
  { icon: Linkedin, name: "LinkedIn", url: "#" }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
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
              Contact <span className="text-green-700">Us</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Ready to begin your transformative yoga journey? Connect with us today to explore our comprehensive programs and find the perfect path for your wellness goals.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Information Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-12 text-center">
              Get in Touch
            </h2>

            {/* Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <motion.div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100">
                <Mail className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">Email Us</h3>
                <p className="text-gray-600 text-sm">{contactInfo.email}</p>
              </motion.div>

              <motion.div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-6 shadow-md border border-yellow-100">
                <Phone className="w-8 h-8 text-yellow-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">Call Us</h3>
                {contactInfo.phones.map((phone, i) => (
                  <p key={i} className="text-gray-600 text-sm">{phone}</p>
                ))}
              </motion.div>

              <motion.div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-6 shadow-md border border-teal-100">
                <MessageCircle className="w-8 h-8 text-teal-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">WhatsApp</h3>
                <p className="text-gray-600 text-sm">{contactInfo.whatsapp}</p>
              </motion.div>

              <motion.div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 shadow-md border border-orange-100">
                <MessageCircle className="w-8 h-8 text-orange-600 mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">Office Hours</h3>
                <p className="text-gray-600 text-sm">Mon-Sat: 9:00 AM - 6:00 PM IST</p>
                <p className="text-gray-600 text-sm">Sunday: 10:00 AM - 4:00 PM IST</p>
              </motion.div>
            </div>

            {/* Locations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-6 h-6 text-green-600" />
                    {location.flag && (
                      <Image
                        src={location.flag}
                        alt="Iran Flag"
                        width={26}
                        height={26}
                        className="rounded-sm shadow-sm bg-green-100 p-1 border border-green-600"
                      />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{location.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{location.address}</p>
                </motion.div>
              ))}
            </div>

            {/* Google Maps */}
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

      {/* Contact Form */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Send Us a Message
            </h2>

            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg border border-green-100 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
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
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder="Tell us about yourself and how we can help you..."
                    className="w-full"
                    required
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

      {/* Social Media */}
      <section className="relative py-8 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-2">Follow Us</h3>
            <p className="text-gray-600 mb-6">Stay connected and be part of our yoga community</p>

            <div className="flex justify-center space-x-6">
              {socialPlatforms.map((platform, index) => {
                const IconComponent = platform.icon;
                return (
                  <motion.a
                    key={index}
                    href={platform.url}
                    className="text-green-600 hover:text-green-700 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                    title={platform.name}
                  >
                    <IconComponent className="w-6 h-6" />
                  </motion.a>
                );
              })}
            </div>
            <div className="text-sm text-gray-600 mt-4">
              Facebook | Instagram | YouTube | X (Twitter) | LinkedIn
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
