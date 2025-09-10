'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, MapPin, Phone, Mail, ArrowRight, Star, Users, Award, Heart, Flower2, BookOpen, Target, HeartHandshake, Zap, Plane, Train, Truck, Car } from 'lucide-react';
import Hero from '@/components/home/Hero';
import StudentReviews from '@/components/home/StudentReviews';
import ContactFormSection from '@/components/home/ContactFormSection';

// Yoga Program Section Component
const YogaProgramSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const parallaxWaves = useTransform(scrollYProgress, [0, 1], [0, -200]);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('yoga-program');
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
    <section id="yoga-program" className="relative py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      {/* Enhanced modern section with subtle elegant waves */}
      <div className="absolute inset-0 overflow-hidden">
      {/* Ultra soft light green background */}
        <div className="absolute inset-0 bg-lite-green/20"></div>

        {/* Subtle animated wave for elegance */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <svg viewBox="0 0 1440 120" className="w-full h-full">
            <motion.path
              d="M0,60 C360,100 720,20 1080,60 C1260,80 1440,30 1440,30 V120 H0 Z"
              style={{ fill: 'var(--lite-yellow)', opacity: 0.3 }}
              animate={{
                d: ["M0,60 C360,100 720,20 1080,60 C1260,80 1440,30 1440,30 V120 H0 Z",
                    "M0,70 C360,30 720,100 1080,50 C1260,70 1440,40 1440,40 V120 H0 Z",
                    "M0,60 C360,100 720,20 1080,60 C1260,80 1440,30 1440,30 V120 H0 Z"]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </svg>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="space-y-8 order-2 lg:order-1"
          >
            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-serif font-bold text-gray-800 leading-tight tracking-tight">
                An Inner Transformational Yoga Program In Kerala
              </h2>
            </motion.div>

            {/* Elegant divider with lotus icon */}
            <motion.div
              className="flex items-center justify-start gap-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="w-12 h-0.5 bg-gradient-to-r from-green-600 to-amber-600"></div>
              <Flower2 className="w-5 h-5 text-emerald-600" />
              <div className="w-12 h-0.5 bg-gradient-to-r from-amber-600 to-green-600"></div>
            </motion.div>

            {/* Subheading */}
            <motion.h3
              className="text-lg md:text-xl lg:text-2xl text-gray-700 font-medium font-sans tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Experience Authentic Yoga Teacher Training in India
            </motion.h3>

            {/* Main paragraph */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed font-sans">
                Rishikul Yogshala, a renowned Yoga Teacher Training School in India, offers an immersive yogic journey in the serene natural beauty of Kerala. Our programs, including the 50-Hour, 100-Hour, 200-Hour, and 300-Hour Yoga Teacher Training courses, provide an authentic cultural experience. Designed to recreate the essence of a traditional ashram, our school offers a sanctuary where you can practice yoga and embrace the true yogic lifestyle.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group min-w-[160px]"
              >
                Join Now
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold text-lg rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 min-w-[160px]"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Main Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative order-1 lg:order-2"
          >
            <motion.div
              className="relative overflow-hidden rounded-3xl shadow-2xl mx-auto max-w-lg lg:max-w-none"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src="/home/Graduation 1.jpg"
                alt="Yoga group practice in Kerala"
                width={600}
                height={450}
                className="w-full h-80 md:h-96 lg:h-[500px] object-cover"
                loading="lazy"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            {/* Floating decorative elements */}
            <motion.div
              className="absolute -top-8 -right-8 w-16 h-16 opacity-20"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity }
              }}
            >
              <Flower2 className="w-full h-full text-emerald-600" />
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 w-12 h-12 opacity-15"
              animate={{
                rotate: [360, 0],
                scale: [1, 0.9, 1]
              }}
              transition={{
                rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity }
              }}
            >
              <Flower2 className="w-full h-full text-amber-600" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Yoga Teacher Training School Section Component
const YogaTeacherTrainingSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('yoga-training-school');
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
    <section id="yoga-training-school" className="relative py-12 md:py-16 lg:py-20 overflow-hidden bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Heading */}
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight tracking-wide text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Yoga Teacher Training School
            </motion.h2>

            {/* Light Green accent line */}
            <div className="w-20 sm:w-32 md:w-40 lg:w-48 h-1 mx-auto lg:mx-0" style={{ backgroundColor: '#DFF5E3' }}></div>

            {/* Subheading */}
            <motion.h3
              className="text-lg md:text-xl lg:text-2xl text-gray-700 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Amazing Journey In Kerala
            </motion.h3>

            {/* Paragraph with light yellow highlights */}
            <motion.div
              className="space-y-4 text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p>
                Rishikul Yogshala is a renowned yoga teacher training school in Kerala, offering{" "}
                <span className="px-2 py-1 rounded" style={{ backgroundColor: '#FFF8D6' }}>
                  authentic yoga programs
                </span>{" "}that blend tradition with modern wellness practices.
              </p>
              <p>
                With{" "}
                <span className="px-2 py-1 rounded" style={{ backgroundColor: '#FFF8D6' }}>
                  18,000+ global graduates
                </span>, our comprehensive curriculum focuses on the{" "}
                <span className="px-2 py-1 rounded" style={{ backgroundColor: '#FFF8D6' }}>
                  mind-body-spirit experience
                </span>{" "}to prepare you as professional yoga instructors.
              </p>
              <p>
                Our modern yoga studio follows the finest traditions while embracing contemporary teaching methodology for authentic lineage and experiential learning.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center px-10 py-4 text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 group"
                style={{
                  background: 'linear-gradient(to right, #DFF5E3, #FFF8D6)',
                  color: '#257551'
                }}
              >
                JOIN OUR FAMILY TODAY
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {/* Main featured image */}
              <motion.div
                className="relative col-span-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
               >
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/home/Graduation 1.jpg"
                    alt="Yoga training session"
                    width={500}
                    height={350}
                    className="w-full h-80 lg:h-96 object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              {/* Image 2 */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/home/31.jpg"
                    alt="Yoga practice"
                    width={200}
                    height={150}
                    className="w-full h-40 lg:h-48 object-cover"
                  />
                </div>
              </motion.div>

              {/* Image 3 */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.9 }}
                whileHover={{ scale: 1.05 }}
                style={{ transform: 'translateY(-20px)' }}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/home/32.jpg"
                    alt="Yoga community"
                    width={200}
                    height={150}
                    className="w-full h-40 lg:h-48 object-cover"
                  />
                </div>
              </motion.div>

              {/* Image 4 */}
              <motion.div
                className="relative col-span-2 mt-4"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative overflow-hidden rounded-3xl shadow-xl">
                  <Image
                    src="/home/33.jpg"
                    alt="Meditation session"
                    width={500}
                    height={200}
                    className="w-full h-32 lg:h-40 object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Subtle lotus decoration */}
            <motion.div
              className="absolute top-1/4 right-10 w-20 h-20 opacity-10"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Flower2 size={80} className="text-green-600" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Yoga Teacher Training Certification Section Component - Unique Simple Design
const YogaCertificationSection = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('yoga-certification');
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

  // Auto-rotate through features
  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentFeature((prev) => (prev + 1) % 4);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const features = [
    {
      icon: Star,
      title: "Certified Excellence",
      description: "Internationally recognized certification from Yoga Alliance and worldwide accepted standards.",
      quote: "Our certification opens doors worldwide"
    },
    {
      icon: Award,
      title: "Professional Mastery",
      description: "Transform your passion into profession with comprehensive skills in yoga instruction and philosophy.",
      quote: "Mastery through authentic practice"
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Join thousands of certified instructors worldwide working towards spreading wellness and yoga knowledge.",
      quote: "Connected through shared wisdom"
    },
    {
      icon: Heart,
      title: "Lifetime Journey",
      description: "Begin your lifelong journey of learning, teaching, and personal growth in the sacred science of yoga.",
      quote: "A journey that lasts forever"
    }
  ];

  return (
    <section id="yoga-certification" className="relative py-12 md:py-16 lg:py-20 overflow-hidden bg-white">
      {/* Ultra minimal floating elements */}
      <div className="absolute inset-0">
        {/* Single floating orb */}
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 rounded-full"
          style={{ backgroundColor: '#F7FFFC', opacity: 0.15 }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Minimalist centered header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <motion.span
              className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wider uppercase rounded-full"
              style={{ backgroundColor: '#FFEFC4', color: '#5A6B2C' }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Certification
            </motion.span>

            <motion.h2
              className="text-4xl md:text-5xl font-light text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Professional Yoga
              <span className="block font-semibold mt-2" style={{ color: '#5A6B2C' }}>
                Instructor Certification
              </span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              World-recognized training that transforms passionate individuals into
              confident, professional yoga instructors.
            </motion.p>
          </motion.div>

          {/* Unique single-card showcase */}
          <motion.div
            className="relative"
            key={currentFeature}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl mx-auto">
              {/* Large feature showcase */}
              <motion.div
                className="bg-white rounded-3xl shadow-xl border border-gray-100 p-12 text-center relative overflow-hidden"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Subtle background pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <motion.div
                    animate={{ rotate: currentFeature * 90 }}
                    transition={{ duration: 2 }}
                  >
                    <Flower2 size={128} className="text-green-600" />
                  </motion.div>
                </div>

                {/* Large icon */}
                <motion.div
                  className="w-24 h-24 mx-auto mb-8 rounded-full flex items-center justify-center shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #F7FFFC, #FFEFC4)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)'
                  }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <motion.div
                    key={currentFeature}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, type: "spring" }}
                  >
                    {React.createElement(features[currentFeature].icon, {
                      className: "w-12 h-12",
                      style: { color: '#5A6B2C' }
                    })}
                  </motion.div>
                </motion.div>

                {/* Content */}
                <motion.h3
                  className="text-3xl font-bold text-gray-900 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {features[currentFeature].title}
                </motion.h3>

                <motion.p
                  className="text-lg text-gray-700 mb-8 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {features[currentFeature].description}
                </motion.p>

                {/* Inspirational quote */}
                <motion.blockquote
                  className="text-base italic text-gray-500 border-l-2 pl-6"
                  style={{ borderLeftColor: '#F7FFFC' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {features[currentFeature].quote}
                </motion.blockquote>
              </motion.div>

              {/* Feature indicators */}
              <div className="flex justify-center mt-8 space-x-3">
                {features.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentFeature(index)}
                    className="relative"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentFeature ? 'bg-green-600' : 'bg-gray-300'
                    }`} />
                    {index === currentFeature && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-green-600"
                        initial={{ scale: 1.5, opacity: 0.5 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Current feature number */}
              <motion.div
                className="text-center mt-6"
                key={`${currentFeature}-counter`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-sm text-gray-500">
                  {currentFeature + 1} of 4
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Minimalist CTA */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href="/curriculum"
                className="inline-flex items-center px-8 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300 group"
                style={{
                  backgroundColor: '#F7FFFC',
                  color: '#5A6B2C'
                }}
              >
                <span className="font-medium">Explore Certification Programs</span>
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Meet Our Experts Section Component
const MeetExpertsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('meet-experts');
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

  const experts = [
    {
      name: "Sarah Johnson",
      designation: "Senior Yoga Instructor",
      image: "/home/Teacher1.jpg",
      description: "Certified yoga teacher with 15+ years of experience in traditional and modern yoga practices."
    },
    {
      name: "Rajesh Kumar",
      designation: "Master Yoga Therapist",
      image: "/home/Teacher2.jpg",
      description: "Specialized in therapeutic yoga and Ayurveda, helping students heal through mindful practices."
    },
    {
      name: "Dr. Maya Patel",
      designation: "Yoga Philosopher",
      image: "/home/Teacher3.jpg",
      description: "PhD in Yoga Philosophy with expertise in ancient texts and spiritual guidance."
    }
  ];

  const nextExpert = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % experts.length);
  };

  const prevExpert = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + experts.length) % experts.length);
  };

  return (
    <section id="meet-experts" className="relative py-12 md:py-16 lg:py-20 bg-white" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center mb-16">
          {/* Main title */}
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 sm:mb-8 px-4 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Meet Our Experts
          </motion.h2>

          {/* Green underline accent */}
          <motion.div
            className="w-16 sm:w-24 md:w-32 h-1 mx-auto"
            style={{ backgroundColor: '#DFF5E3' }}
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          ></motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 mt-4 sm:mt-6 px-4 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover the wisdom of our experienced yoga masters
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Expert Card */}
          <motion.div
            key={currentIndex}
            className="relative bg-white rounded-3xl shadow-2xl p-8 overflow-hidden"
            initial={{ opacity: 0, x: 100 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -10 }}
          >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <pattern id="decoration-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="5" cy="5" r="1" fill="#16a34a" opacity="0.3"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#decoration-pattern)"/>
              </svg>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
              {/* Expert Image */}
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-64 h-64 mx-auto">
                  <div
                    className="w-full h-full rounded-full overflow-hidden shadow-xl"
                    style={{
                      background: 'linear-gradient(135deg, #DFF5E3, #FFF8D6)',
                      padding: '8px'
                    }}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      <Image
                        src={experts[currentIndex].image}
                        alt={experts[currentIndex].name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Glowing border effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full opacity-30"
                    style={{
                      background: 'linear-gradient(135deg, #DFF5E3, #FFF8D6)',
                      filter: 'blur(8px)'
                    }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              {/* Expert Info */}
              <div className="text-center md:text-left">
                <motion.h3
                  className="text-2xl md:text-3xl font-bold text-gray-800 mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {experts[currentIndex].name}
                </motion.h3>

                <motion.p
                  className="text-lg text-green-700 font-medium mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {experts[currentIndex].designation}
                </motion.p>

                <motion.p
                  className="text-gray-600 mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {experts[currentIndex].description}
                </motion.p>

                <motion.button
                  className="px-6 py-3 text-green-700 border-2 border-green-200 hover:border-green-300 rounded-full transition-all duration-300 font-semibold hover:bg-green-50"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-3">
            {experts.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-green-600' : 'bg-gray-300'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-between mt-8 px-4">
            <motion.button
              onClick={prevExpert}
              className="p-3 rounded-full border-2 border-gray-200 hover:border-green-300 text-gray-500 hover:text-green-600 transition-all duration-300"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              ←
            </motion.button>
            <motion.button
              onClick={nextExpert}
              className="p-3 rounded-full border-2 border-gray-200 hover:border-green-300 text-gray-500 hover:text-green-600 transition-all duration-300"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              →
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Our Blogs Section Component
const OurBlogsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('our-blogs');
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

  const blogs = [
    {
      id: 1,
      title: "The Ancient Roots of Yoga in Kerala",
      date: "15 Dec 2024",
      excerpt: "Discover the rich history of yoga practice in Kerala's cultural landscape and how traditional wisdom continues to inspire modern practice.",
      image: "/home/Blog1.jpg",
      slug: "ancient-roots-yoga-kerala"
    },
    {
      id: 2,
      title: "Mindfulness and Meditation Techniques",
      date: "12 Dec 2024",
      excerpt: "Explore powerful meditation techniques that complement your yoga practice and enhance mental clarity and emotional balance.",
      image: "/home/Blog2.jpg",
      slug: "mindfulness-meditation-techniques"
    },
    {
      id: 3,
      title: "Yoga Philosophy and Spiritual Growth",
      date: "8 Dec 2024",
      excerpt: "Dive deep into the philosophical foundations of yoga and learn how ancient wisdom can guide your spiritual development journey.",
      image: "/home/Blog3.jpg",
      slug: "yoga-philosophy-spiritual-growth"
    }
  ];

  return (
    <section id="our-blogs" className="relative py-12 md:py-16 lg:py-20 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #DFF5E3, #FFF8D6)' }}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center mb-8 sm:mb-12 lg:mb-16">
          {/* Main title */}
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8 px-4 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Our Blogs
          </motion.h2>

          {/* Green underline accent */}
          <motion.div
            className="w-16 sm:w-24 md:w-32 h-1 mx-auto mb-4 sm:mb-6"
            style={{ backgroundColor: '#DFF5E3' }}
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          ></motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 mt-2 sm:mt-4 lg:mt-6 px-4 sm:px-0 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Insights, wisdom, and inspiration from the world of yoga and mindfulness
          </motion.p>
        </div>

        {/* Blog cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="group relative overflow-hidden rounded-3xl shadow-xl bg-white"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Blog image with overlay */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={400}
                  height={256}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Date badge */}
                <motion.div
                  className="absolute top-4 left-4 px-3 py-1 text-white text-sm font-semibold rounded-full"
                  style={{ backgroundColor: '#16a34a' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {blog.date}
                </motion.div>
              </div>

              {/* Blog content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight group-hover:text-green-700 transition-colors duration-300">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {blog.excerpt}
                </p>

                {/* Read more button */}
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="group/btn inline-flex items-center px-6 py-3 text-white font-semibold text-sm rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                      style={{
                        background: 'linear-gradient(to right, #DFF5E3, #FFF8D6)',
                        color: '#257551'
                      }}
                    >
                      Continue Reading
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Subtle hover glow effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(135deg, #DFF5E3, #FFF8D6)',
                  filter: 'blur(8px)'
                }}
                initial={false}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Blogs Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 border-2 border-green-600 text-green-700 hover:bg-green-50 font-semibold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Blogs
              <ArrowRight className="w-5 h-5 ml-3" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// How to Reach Section Component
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
      description: "Nearest airport is Trivandrum International Airport (TRV), approximately 60 km from Varkala. Direct flights available from major cities across India and international destinations.",
      details: "Taxi services and local transport readily available from the airport."
    },
    {
      id: 2,
      icon: Train,
      title: "By Train",
      description: "Varkala Train Station is well-connected with all major cities. Direct trains from Delhi, Mumbai, Chennai, and Bangalore to Varkala.",
      details: "Prepaid taxi booths available at the station."
    },
    {
      id: 3,
      icon: Truck,
      title: "By Bus",
      description: "Efficient bus services operated by KSRTC (Kerala State Road Transport Corporation). Direct buses from major cities across South India.",
      details: "Air-conditioned and regular buses available throughout the day."
    },
    {
      id: 4,
      icon: Car,
      title: "By Car",
      description: "Drive via National Highway NH-66 (Mumbai-Kanyakumari Highway). Well-maintained roads with scenic views along the Arabian Sea coast.",
      details: "Parking facilities available on campus."
    }
  ];

  return (
    <section id="how-to-reach" className="relative py-12 md:py-16 lg:py-20 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #DFF5E3, #FFF8D6)' }}>
      {/* Background lotus patterns */}
      <div className="absolute inset-0 opacity-2">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <pattern id="lotus-pattern-transport" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="2" fill="#16a34a" opacity="0.1"/>
              <path d="M25,20 L25,30 M20,25 L30,25" stroke="#f59e0b" strokeWidth="0.3" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#lotus-pattern-transport)"/>
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto text-center mb-8 sm:mb-12 lg:mb-16">
          {/* Main title */}
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8 px-4 sm:px-0"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            How to Reach Rishikul Yogshala Kerala
          </motion.h2>

          {/* Green underline accent */}
          <motion.div
            className="w-24 sm:w-32 md:w-40 h-1 mx-auto mb-4 sm:mb-6"
            style={{ backgroundColor: '#DFF5E3' }}
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          ></motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 mt-2 sm:mt-4 lg:mt-6 max-w-3xl mx-auto px-4 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Multiple transportation options to reach our serene location in beautiful Varkala, Kerala
          </motion.p>
        </div>

        {/* Transport cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {transportOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.id}
                className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Icon with gradient background */}
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #DFF5E3, #FFF8D6)',
                    boxShadow: '0 8px 25px rgba(223, 245, 227, 0.4)'
                  }}
                  initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                  animate={isVisible ? { scale: 1, opacity: 1, rotate: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className="w-10 h-10 text-green-700" />
                </motion.div>

                {/* Title */}
                <motion.h3
                  className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  {option.title}
                </motion.h3>

                {/* Divider line */}
                <motion.div
                  className="w-16 h-0.5 mx-auto mb-6"
                  style={{ backgroundColor: '#DFF5E3' }}
                  initial={{ scaleX: 0 }}
                  animate={isVisible ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                ></motion.div>

                {/* Description */}
                <motion.p
                  className="text-gray-700 text-center leading-relaxed mb-4"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                >
                  {option.description}
                </motion.p>

                {/* Additional details */}
                <motion.p
                  className="text-green-700 font-medium text-center text-sm"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                >
                  {option.details}
                </motion.p>

                {/* Subtle hover glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #DFF5E3, #FFF8D6)',
                    filter: 'blur(15px)'
                  }}
                  initial={false}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Additional Information */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h4 className="text-xl font-semibold text-gray-800 mb-4">
            Additional Transport Information
          </h4>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div>
              <p className="text-gray-700 mb-2">
                <strong className="text-green-700">Local Transport:</strong> Auto-rickshaws, taxis, and local buses are readily available in Varkala
              </p>
              <p className="text-gray-700">
                <strong className="text-green-700">Distance from Centre:</strong> Located 5km from Varkala Cliff and 800m from Varkala Beach
              </p>
            </div>
            <div>
              <p className="text-gray-700 mb-2">
                <strong className="text-green-700">Contact:</strong> We can arrange pickup from any transport hub upon advance request
              </p>
              <p className="text-gray-700">
                <strong className="text-green-700">Best Time:</strong> Plan 1-hour buffer for local travel to our serene campus
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Default export for Next.js page
export default function Page() {
  return (
    <div className="min-h-screen">
      <Hero />
      <YogaProgramSection />
      <YogaTeacherTrainingSection />
      <YogaCertificationSection />
      <StudentReviews />
      <OurBlogsSection />
      <HowToReachSection />
      <ContactFormSection />
    </div>
  );
}
