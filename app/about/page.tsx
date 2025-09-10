'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Users, Award, Heart, Globe, Flower2, Star, Target, BookOpen, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, Linkedin } from 'lucide-react';

// Founders Section
const FoundersSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('founders');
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

  const founders = [
    {
      name: 'Master Gangesha',
      role: 'Co-Founder',
      image: 'https://images.pexels.com/photos/5473298/pexels-photo-5473298.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop&crop=face',
      description: 'Traditional yoga master dedicated to preserving ancient teachings.'
    },
    {
      name: 'Master Bipin Baloni',
      role: 'Co-Founder',
      image: 'https://images.pexels.com/photos/6787202/pexels-photo-6787202.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop&crop=face',
      description: 'Expert in modern yoga education with 20+ years of experience.'
    }
  ];

  return (
    <section id="founders" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Our Founders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {founders.map((founder, index) => (
                <motion.div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold text-green-800 mb-2">{founder.name}</h3>
                  <p className="text-green-600 font-medium mb-3">{founder.role}</p>
                  <p className="text-gray-700">{founder.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Accreditation and Impact Section
const AccreditationSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('accreditation');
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
    <section id="accreditation" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Accreditation & Global Impact
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Yoga Alliance Registered</h3>
              <p className="text-gray-700">Registered Yoga School (RYS) recognized by Yoga Alliance International, delivering high-quality yoga education that meets international standards.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">10,000+ Students Trained</h3>
              <p className="text-gray-700">Over 10,000 students have trained and become yoga professionals and influencers, shaping the global yoga community.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100 text-center md:col-span-2 lg:col-span-1"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Star className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">International Recognition</h3>
              <p className="text-gray-700">RYS-200, RYS-500 certification in Kerala, accredited by Yoga Alliance USA for comprehensive yoga teacher training programs.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Mission Section
const MissionSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('mission');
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
    <section id="mission" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Our Mission
          </h2>

          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-md border border-green-100">
            <div className="space-y-6 text-gray-700">
              <p className="text-lg leading-relaxed">
                Our core purpose is to keep the science of yoga alive by preserving and promoting its authentic teachings. We value the knowledge received from ancient Indian sages regarding health, happiness, and peace, and we are committed to sharing this wisdom globally to help individuals achieve their true potential and purpose.
              </p>

              <div className="border-t border-green-200 pt-6">
                <h3 className="text-xl font-bold text-green-800 mb-4">Program Focus</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🎯 Multi-style Yoga</h4>
                    <p className="text-gray-600">Specializes in classical traditions (Hatha, Ashtanga, Vinyasa) and modern styles (Power, Yin, Aerial yoga).</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">🧘 Complementary Disciplines</h4>
                    <p className="text-gray-600">Provides holistic learning in Pranayama, Meditation, Ayurveda, and Philosophy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Vision Section
const VisionSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('vision');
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
    <section id="vision" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Our Vision
          </h2>

          <div className="space-y-6">
            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Globe className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-3">Global Community</h3>
              <p className="text-gray-700 leading-relaxed">
                To create a worldwide community of knowledgeable yogis, grounded in both traditional and modern yoga teachings, united in their sincere desire to learn and spread the wisdom of yoga.
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Heart className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-3">Guiding Light</h3>
              <p className="text-gray-700 leading-relaxed">
                To illuminate the path for seekers, helping them discover their true potential through Yoga, creating positive transformation and spiritual awakening.
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-3">Ideal World</h3>
              <p className="text-gray-700 leading-relaxed">
                We dream of a world where people live in peace, harmony, healthily, and mindfully, united by the transformative power of yoga and authentic spiritual practices.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Key Offerings Section
const KeyOfferingsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('offerings');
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

  const yolacaourses = [
    { name: "50 Hours Yoga TTC", locations: ["South Cliff", "North Cliff", "Paravur"] },
    { name: "85 Hours Pre & Postnatal Yoga TTC", locations: ["South Cliff", "North Cliff", "Paravur"] },
    { name: "100 Hours Yoga TTC", locations: ["South Cliff", "North Cliff", "Paravur"] },
    { name: "200 Hours Yoga TTC", locations: ["South Cliff", "North Cliff", "Paravur"] },
    { name: "300 Hours Yoga TTC", locations: ["South Cliff", "North Cliff", "Paravur"] }
  ];

  const retreats = [
    { name: "7 Days Yoga & Ayurveda Retreat", location: "South Cliff" },
    { name: "14 Days Yoga & Ayurveda Retreat", location: "South Cliff" },
    { name: "21 Days Yoga & Ayurveda Retreat", location: "South Cliff" }
  ];

  return (
    <section id="offerings" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Our Key Offerings
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <BookOpen className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-4">Yoga Teacher Training Courses</h3>
              <div className="space-y-3">
                {yolacaourses.map((course, index) => (
                  <div key={index} className="bg-green-50 rounded p-3">
                    <div className="font-semibold text-gray-800">{course.name}</div>
                    <div className="text-sm text-gray-600">Locations: {course.locations.join(", ")}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, x: 30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Heart className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-4">Yoga and Ayurveda Retreats</h3>
              <div className="space-y-3">
                {retreats.map((retreat, index) => (
                  <div key={index} className="bg-yellow-50 rounded p-3">
                    <div className="font-semibold text-gray-800">{retreat.name}</div>
                    <div className="text-sm text-gray-600">Location: {retreat.location}</div>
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

// Our Locations Section
const OurLocationsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('locations');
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
    "Temple Rd, near South cliff, Varkala, Kerala 695141",
    "Palm beach Ayurvedic beach resort, Varkala, Kerala 695141",
    "16/672, Kalakkodu Road, Pattambil, Paravur, Kerala 691302"
  ];

  return (
    <section id="locations" className="relative py-12 md:py-16 lg:py-20 bg-white">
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

// Contact Information Section
const ContactInformationSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('contact-info');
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

  const socialPlatforms = [
    { icon: Facebook, name: "Facebook", url: "#" },
    { icon: Instagram, name: "Instagram", url: "#" },
    { icon: Youtube, name: "YouTube", url: "#" },
    { icon: Twitter, name: "X (Twitter)", url: "#" },
    { icon: Linkedin, name: "LinkedIn", url: "#" }
  ];

  return (
    <section id="contact-info" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Contact Information
          </h2>

          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-lg p-8 shadow-md border border-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6 text-left">
              <div className="flex items-center space-x-4">
                <Mail className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600">Rishikulyogshalakerala@gmail.com</p>
                  <p className="text-gray-600">contact.us@rishikulyogshalakerala.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Phone className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Phone</h4>
                  <p className="text-gray-600">8089992515</p>
                  <p className="text-gray-600">+91 91083 83786</p>
                  <p className="text-gray-600">+91 80899 98454</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Flower2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Legal Name</h4>
                  <p className="text-gray-600">Rishikul Foundation</p>
                </div>
              </div>
            </div>

            <div className="border-t border-green-200 pt-6 mt-6">
              <h4 className="font-semibold text-gray-800 mb-4 text-center">Follow Us</h4>
              <div className="flex justify-center space-x-4">
                {socialPlatforms.map((platform, index) => {
                  const IconComponent = platform.icon;
                  return (
                    <motion.a
                      key={index}
                      href={platform.url}
                      className="text-green-600 hover:text-green-700 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </motion.a>
                  );
                })}
              </div>
              <div className="text-sm text-gray-600 mt-2">
                Facebook, Instagram, YouTube, X (Twitter), LinkedIn
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Hero Section
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('hero');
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
    <section id="hero" className="relative py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <Flower2 className="w-12 h-12 text-green-600 inline-block mr-4" />
            Welcome to Rishikul Yogshala Kerala
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Established in 2010 by our visionary founders Master Gangesha and Master Bipin Baloni,
            we are dedicated to sharing the spiritual beauty of Yoga with the world and encouraging
            a calm, yogic lifestyle across the globe.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// Main About Page Component
export default function Page() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FoundersSection />
      <AccreditationSection />
      <MissionSection />
      <VisionSection />
      <KeyOfferingsSection />
      <OurLocationsSection />
      <ContactInformationSection />

      {/* Call to Action */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
            Join Our Yoga Journey
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Experience the transformative power of authentic yoga education in the spiritual heart of Kerala.
          </p>
          <Link
            href="/#courses"
            className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Explore Our Courses
          </Link>
        </div>
      </section>
    </div>
  );
}
