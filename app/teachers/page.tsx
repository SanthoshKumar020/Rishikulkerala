
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Award, Users, BookOpen, Heart, Flower2, Facebook, Instagram, Youtube, Twitter, Linkedin } from "lucide-react";

// Lead Teachers and Specialists
const leadTeachers = [
  {
    name: "Gangesha Chaitanya",
    title: "Yoga Philosophy, Meditation, Pranayama, Spiritual Guidance",
    background: "Drawn to spirituality at a young age, studied under Swami Rama and at institutions like the Himalayan tradition, Sri Aurobindo Ashram, Brahama Kumaris, and Maha Yana Buddhist tradition.",
    expertise: "Deep understanding of meditation, Kundalini yoga, and pranayama.",
    teachingStyle: "Infuses novelty and variety, harmonious fusion of tradition and innovation, serene aura of compassion and guidance.",
    image: "/home/Teacher1.jpg",
    experience: "15+ Years"
  },
  {
    name: "Abin Ji",
    title: "Philosophy, Pranayama & Meditation",
    background: "Early fascination with yoga's spiritual aspects and metaphysics. Initiated into Mantra marga of Kaula tradition and Kriya Yoga of Sri Shyama Charan Lahiri's lineage. Taught math for GRE/GMAT, worked in Process Excellence and Analytics before becoming a full-time yoga teacher.",
    qualifications: "Yoga Alliance accredited 200 Hour and 300 Hour courses.",
    teachings: "Delves into Vedanta, Samkhya, Yoga Sutra, and Tantra.",
    teachingStyle: "Influenced by Ashtanga Vinyasa, Bihar School of Yoga, and the Ghosh School. Combines spirituality and practicality.",
    image: "/home/Teacher2.jpg",
    experience: "10+ Years"
  },
  {
    name: "Purnima Ji",
    title: "Meditation Facilitator",
    background: "Spiritual quest began in Karnataka, steeped in Basavanna's teachings. Guided by Sri Ganeswer Avadhut and Swami Veda Bharthi. Served in ashrams, impacting lives across 42 villages in Karnataka. Arrived in Rishikesh in 2015 to deepen yoga passion.",
    teachingStyle: "Guides towards inner peace and self-discovery with compassion.",
    image: "/home/Teacher3.jpg",
    experience: "12+ Years"
  },
  {
    name: "Swami Amarna Ji",
    title: "Pranayama & Meditation Expert",
    background: "Passionate yoga professional from Nepal with experience in Reiki healing, Singing Bowl Therapy, and Yoga Therapy. Senior Yoga Instructor at Purna Yoga Retreat Center in Pokhara, Nepal since 2012.",
    qualifications: "Yoga for Wellbeing Training (2007), Yoga Teacher Training (2014), Science of Yoga Therapy (MSc) (2019). Practiced Reiki since 2006.",
    teachingStyle: "Guides towards balance, serenity, and spiritual growth with inspiring dedication.",
    image: "/home/Teacher1.jpg",
    experience: "15+ Years"
  },
  {
    name: "Kavitha Ji",
    title: "Hatha Yoga Expert",
    background: "Spiritually rich family in Karnataka, imbibing Basavanna's teachings. Practiced pranayama under Sri Ganeswer Avadhut, meditation and philosophy under Swami Veda Bharthi.",
    teachingStyle: "Guides towards inner peace and self-discovery with expert guidance.",
    image: "/home/Teacher2.jpg",
    experience: "8+ Years"
  },
  {
    name: "Himanshu Ji",
    title: "Yoga Instructor",
    background: "Born and raised in Rishikesh, dedicated several years to teaching Ashtanga and Hatha Yoga at Pankaj Yogpeeth. Studied under numerous esteemed teachers in Rishikesh.",
    teachingStyle: "Classes known for energy and power, infusing profound philosophy to deepen dimensions.",
    image: "/home/Teacher3.jpg",
    experience: "10+ Years"
  },
  {
    name: "Sam John Chandy",
    title: "Philosophy & Meditation Expert",
    background: "Born in Manipur with spiritual grandma influence. Studied History at Don Bosco College. Spiritual turn in 2017 at Swami Rama Sadhaka Grama Ashram in Rishikesh.",
    qualifications: "Diploma in holistic science, Master's in Yogashastra from Kavi Kulgurukalidas Sanskrit University. 500-hour Teacher Training accredited by Yoga Alliance.",
    teachingStyle: "Guides towards inner harmony with spiritual values and extensive yoga knowledge.",
    image: "/home/Teacher1.jpg",
    experience: "7+ Years"
  },
  {
    name: "Lakshmi Gowda",
    title: "Yoga Anatomy Specialist",
    background: "Yoga Anatomy, Yin Yoga, and Pre & Postnatal Yoga Expert with over 7 years of experience. Passionate about supporting women through pregnancy and postpartum.",
    teachingStyle: "Gentle yet empowering approach creating balanced, safe, inclusive environment encouraging deep body connection.",
    image: "/home/Teacher2.jpg",
    experience: "7+ Years"
  }
];

// Ayurvedic Physicians
const ayurvedicPhysicians = [
  {
    name: "Dr. Reshma R.S.",
    title: "Ayurvedic Physician",
    specialization: "Sports Medicine, Women's Wellness, Cosmetology, Panchakarma therapies, Joint Disorder management",
    background: "Bachelor of Ayurvedic Medicine, experienced Dietician with integrative approach to health.",
    philosophy: "Believes true healing comes from balance (body, mind, spirit). Empowers patients with tools and knowledge for wellness.",
    services: "Comprehensive care for chronic conditions, women-specific health issues, diet guidance, rejuvenation",
    image: "/home/Teacher3.jpg",
    experience: "10+ Years"
  },
  {
    name: "Dr. Anu Soman",
    title: "Ayurvedic Physician",
    specialization: "Panchakarma Specialist & Holistic Ayurvedic Physician",
    qualifications: "Bachelor of Ayurvedic Medicine and Surgery (BAMS) with 15 years of natural health experience",
    approach: "Authentic Ayurveda with patient-centered, holistic care. Combines ancient wisdom with compassionate, modern approach.",
    services: "Personalized treatment plans for unique constitutions and health needs. Helps overcome chronic conditions.",
    image: "/home/Teacher1.jpg",
    experience: "15+ Years"
  }
];

// Locations
const locations = [
  "Temple Rd, near South cliff, Varkala, Kerala 695141",
  "Palm beach Ayurvedic beach resort, Varkala, Kerala 695141",
  "16/672, Kalakkodu Road, Pattambil, Paravur, Kerala 691302"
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
  { name: 'Contact', href: '/contact' }
];

// Courses by Location
const coursesByLocation = {
  south: ['50', '85 (Pre & Postnatal)', '100', '200', '300 Hours Yoga TTC'],
  north: ['50', '85 (Post & Prenatal)', '100', '200', '300 Hours Yoga TTC'],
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

// Social Media Platform
const socialPlatforms = [
  { icon: Facebook, name: "Facebook", url: "#" },
  { icon: Instagram, name: "Instagram", url: "#" },
  { icon: Youtube, name: "YouTube", url: "#" },
  { icon: Twitter, name: "X (Twitter)", url: "#" },
  { icon: Linkedin, name: "LinkedIn", url: "#" }
];

export default function TeachersPage() {
  const [activeTab, setActiveTab] = useState('teachers');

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
              Our Yoga Teachers
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Meet our exceptional team of master instructors and practitioners who share authentic yoga wisdom and comprehensive knowledge.
            </p>

            {/* Tab Navigation */}
            <div className="flex justify-center mt-12 mb-8">
              <div className="bg-white/70 backdrop-blur-sm rounded-lg p-2 shadow-md">
                <button
                  onClick={() => setActiveTab('teachers')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeTab === 'teachers'
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  Lead Teachers
                </button>
                <button
                  onClick={() => setActiveTab('physicians')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeTab === 'physicians'
                      ? 'bg-yellow-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50'
                  }`}
                >
                  Ayurvedic Physicians
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Teachers Content */}
      {activeTab === 'teachers' && (
        <section className="relative py-12 md:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {leadTeachers.map((teacher, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100 hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="text-center mb-6">
                    <Image
                      src={teacher.image}
                      alt={teacher.name}
                      width={128}
                      height={128}
                      className="w-24 h-24 rounded-full mx-auto object-cover shadow-lg"
                    />
                    <h3 className="text-xl font-bold text-green-800 mt-4 mb-2">{teacher.name}</h3>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span>{teacher.experience} Experience</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-1">Specialization</h4>
                      <p className="text-gray-600 text-sm">{teacher.title}</p>
                    </div>

                    {teacher.background && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Background</h4>
                        <p className="text-gray-600 text-xs leading-relaxed">{teacher.background}</p>
                      </div>
                    )}

                    {teacher.expertise && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Expertise</h4>
                        <p className="text-gray-600 text-xs">{teacher.expertise}</p>
                      </div>
                    )}

                    {teacher.teachings && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Teaching Focus</h4>
                        <p className="text-gray-600 text-xs">{teacher.teachings}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold text-green-700 mb-1">Teaching Style</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">{teacher.teachingStyle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ayurvedic Physicians Content */}
      {activeTab === 'physicians' && (
        <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {ayurvedicPhysicians.map((physician, index) => (
                <motion.div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="text-center mb-6">
                    <Image
                      src={physician.image}
                      alt={physician.name}
                      width={128}
                      height={128}
                      className="w-24 h-24 rounded-full mx-auto object-cover shadow-lg"
                    />
                    <h3 className="text-xl font-bold text-green-800 mt-4 mb-2">{physician.name}</h3>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-2">
                      <Award className="w-4 h-4 text-yellow-500" />
                      <span>{physician.experience} Experience</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-green-700 mb-1">Specialization</h4>
                      <p className="text-gray-700 text-sm">{physician.specialization}</p>
                    </div>

                    {physician.background && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Qualifications</h4>
                        <p className="text-gray-600 text-sm">{physician.background}</p>
                      </div>
                    )}

                    {physician.qualifications && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Certifications</h4>
                        <p className="text-gray-600 text-sm">{physician.qualifications}</p>
                      </div>
                    )}

                    {physician.approach && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-1">Philosophy</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{physician.approach}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold text-green-700 mb-1">Services</h4>
                      <p className="text-gray-600 text-sm">{physician.services}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Statistics Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Our Teaching Excellence
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold text-gray-800 mb-1">10+</div>
                <div className="text-gray-600 text-sm">Expert Teachers</div>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Heart className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                <div className="text-2xl font-bold text-gray-800 mb-1">100+</div>
                <div className="text-gray-600 text-sm">Years Combined Experience</div>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold text-gray-800 mb-1">20K+</div>
                <div className="text-gray-600 text-sm">Students Trained</div>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Award className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold text-gray-800 mb-1">50+</div>
                <div className="text-gray-600 text-sm">Countries Served</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-white">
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
                  className="flex items-center justify-center bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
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

      {/* Courses & Retreats Section */}
      <section className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
              Our Offerings by Location
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {Object.entries(coursesByLocation).map(([location, courses], index) => (
                <motion.div
                  key={location}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-md border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <h3 className="text-xl font-bold text-green-800 mb-4 capitalize">
                    Kuala {location === 'south' ? 'Varkala South' : location === 'north' ? 'Varkala North' : 'Varkala Paravur'}
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <BookOpen className="w-4 h-4 mr-2 text-green-600" />
                        Yoga Teacher Training Courses
                      </h4>
                      <div className="space-y-2">
                        {courses.map((course, idx) => (
                          <div key={idx} className="bg-green-50 rounded p-2 border-l-4 border-green-600 text-sm">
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
                          <div key={idx} className="bg-yellow-50 rounded p-2 border-l-4 border-yellow-600 text-sm">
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
                  transition={{ duration: 0.8, delay: index * 0.03 }}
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
                {socialPlatforms.map((platform, index) => {
                  const IconComponent = platform.icon;
                  return (
                    <motion.a
                      key={index}
                      href="#"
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
              <div className="text-sm text-gray-600">
                Facebook | Instagram | YouTube | X (Twitter) | LinkedIn
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mb-8">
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

            <div className="text-center">
              <p className="text-gray-500 text-sm">© Copyrights 2000-2025 All Rights Reserved</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
