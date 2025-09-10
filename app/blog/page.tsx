'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, MessageCircle, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, Linkedin, Flower2, BookOpen, Heart } from 'lucide-react';

// Recent Blog Posts Section
const BlogPostsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('blog-posts');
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

  const blogPosts = [
    {
      title: "Happy Yoga Pose: Why This Simple Posture Brings Joy to the Body",
      author: "Rishikul Yogshala Kerala",
      date: "April 25, 2025",
      comments: "No Comments",
      gradient: "from-green-400 to-yellow-600"
    },
    {
      title: "Understanding the 8 Limbs of Yoga (Ashtanga Yoga)",
      author: "Rishikul Yogshala Kerala",
      date: "April 15, 2025",
      comments: "No Comments",
      gradient: "from-yellow-400 to-orange-600"
    },
    {
      title: "How Yoga TTC Can Transform Your Life – Even if You Don't Want to Teach",
      author: "Rishikul Yoga Shala",
      date: "April 11, 2025",
      comments: "No Comments",
      gradient: "from-emerald-400 to-teal-600"
    },
    {
      title: "Why You Should Join a Yoga Teacher Training at Rishikul Yogshala Kerala",
      author: "Rishikul Yoga Shala",
      date: "April 10, 2025",
      comments: "No Comments",
      gradient: "from-green-400 to-cyan-600"
    },
    {
      title: "Yoga for Students: Improving Focus and Reducing Exam Stress",
      author: "Rishikul Yoga Shala",
      date: "April 3, 2025",
      comments: "1 Comment",
      gradient: "from-teal-400 to-blue-600"
    },
    {
      title: "Yoga for Teens: How It Helps with Stress and Growth",
      author: "Rishikul Yogshala Kerala",
      date: "April 1, 2025",
      comments: "No Comments",
      gradient: "from-yellow-400 to-amber-600"
    },
    {
      title: "The Importance of Consistency in Your Yoga Journey",
      author: "Rishikul Yogshala Kerala",
      date: "March 27, 2025",
      comments: "No Comments",
      gradient: "from-emerald-400 to-green-600"
    },
    {
      title: "Yoga vs. Gym: Which One is Right for You?",
      author: "Rishikul Yogshala Kerala",
      date: "March 21, 2025",
      comments: "1 Comment",
      gradient: "from-orange-400 to-red-500"
    },
    {
      title: "How to Maintain Inner Peace in a Busy World",
      author: "Rishikul Yogshala Kerala",
      date: "March 18, 2025",
      comments: "No Comments",
      gradient: "from-green-400 to-emerald-600"
    },
    {
      title: "Silent Yoga Retreat",
      author: "Rishikul Yogshala Kerala",
      date: "March 6, 2025",
      comments: "No Comments",
      gradient: "from-yellow-400 to-yellow-600"
    }
  ];

  return (
    <section id="blog-posts" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
              <Flower2 className="w-12 h-12 text-green-600 inline-block mr-4" />
              Rishikul Yogshala Kerala Blog
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-md border border-green-100 hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                {/* Background Gradient */}
                <div className={`h-2 w-full bg-gradient-to-r ${post.gradient} rounded-t-lg mb-4`} />

                <h3 className="text-xl font-bold text-gray-800 mb-4 leading-tight hover:text-green-700 transition-colors cursor-pointer">
                  {post.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>
                  <a
                    href="#"
                    className="text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    Read More →
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Promotional Content Section
const PromotionalContentSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('promotional');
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
    <section id="promotional" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
            Learn More About Yoga TTC at Rishikul Yogshala Kerala
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Why You Should Join</h3>
              <p className="text-gray-700 mb-4">
                "Why You Should Join a Yoga Teacher Training at Rishikul Yogshala Kerala"
              </p>
              <a
                href="#"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
              >
                Learn More
              </a>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-8 shadow-md border border-yellow-100"
              initial={{ opacity: 0, x: 30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Heart className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Transform Your Life</h3>
              <p className="text-gray-700 mb-4">
                Discover how our Yoga Teacher Training can transform your life and deepen your practice.
              </p>
              <a
                href="#"
                className="inline-block bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors duration-200"
              >
                Explore Now
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Pagination Section
const PaginationSection = () => {
  return (
    <section className="relative py-8 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <nav className="flex justify-center gap-4">
            <a
              href="#"
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
            >
              Page1
            </a>
            <a
              href="#"
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
            >
              Page2
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
};

// Quick Links Section
const QuickLinksSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('quick-links');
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
    <section id="quick-links" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Quick Links
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Home', href: '/' },
              { name: 'Blog', href: '/blog' },
              { name: 'Gallery', href: '/gallery' },
              { name: 'About Us', href: '/about' },
              { name: 'Booking', href: '/payment' },
              { name: 'FAQ"s', href: '/faq' },
              { name: 'Teachers', href: '/teachers' },
              { name: 'Contact', href: '/contact' }
            ].map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-md border border-green-100 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="font-semibold text-gray-800 hover:text-green-700 transition-colors">
                  {link.name}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Courses & Retreats Section
const CoursesAndRetreatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('courses-retreats');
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

  const locationData = {
    south: {
      courses: ['50', '85 (Pre & Postnatal)', '100', '200', '300 Hours Yoga TTC'],
      retreats: ['7', '14', '21 days Retreats']
    },
    north: {
      courses: ['50', '85 (Post & Prenatal)', '100', '200', '300 Hours Yoga TTC'],
      retreats: ['7', '14', '21 days Retreats']
    },
    paravur: {
      courses: ['85 (Pre & Postnatal)', '200', '300 Hours Yoga TTC'],
      retreats: ['7', '14', '21 days Retreats']
    }
  };

  return (
    <section id="courses-retreats" className="relative py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-8 text-center">
            Our Offerings by Location
          </h2>

          <div className="space-y-8">
            {Object.entries(locationData).map(([location, data], index) => (
              <motion.div
                key={location}
                className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg p-8 shadow-md border border-green-100"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <h3 className="text-2xl font-bold text-green-800 mb-6 capitalize">
                  Kerala {location === 'south' ? 'Varkala South' : location === 'north' ? 'Varkala North' : 'Varkala Paravur'}
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <BookOpen className="w-5 h-5 mr-2 text-green-600" />
                      Yoga Teacher Training Courses
                    </h4>
                    <div className="space-y-2">
                      {data.courses.map((course, idx) => (
                        <div key={idx} className="bg-white rounded p-3 border-l-4 border-green-600">
                          <span className="font-medium text-gray-800">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Heart className="w-5 h-5 mr-2 text-yellow-600" />
                      Retreats
                    </h4>
                    <div className="space-y-2">
                      {data.retreats.map((retreat, idx) => (
                        <div key={idx} className="bg-white rounded p-3 border-l-4 border-yellow-600">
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
  );
};

// Our Locations Section
const OurLocationsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('our-locations-blog');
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
    <section id="our-locations-blog" className="relative py-12 md:py-16 lg:py-20 bg-gradient-to-br from-green-50 to-yellow-50">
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
                className="flex items-center justify-center bg-gradient-to-r from-white to-gray-50 rounded-lg p-6 shadow-md border border-green-100"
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

// Footer Section with Legal Links
const FooterSection = () => {
  return (
    <section className="relative py-8 bg-gray-100">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600 mb-4">
            <a href="#" className="hover:text-green-700 transition-colors">Privacy & Policy</a>
            <a href="#" className="hover:text-green-700 transition-colors">Terms and Conditions</a>
            <a href="#" className="hover:text-green-700 transition-colors">Cancellation Policy</a>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              © Copyrights 2000-2025 All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <BlogPostsSection />
      <PromotionalContentSection />
      <PaginationSection />
      <QuickLinksSection />
      <CoursesAndRetreatsSection />
      <OurLocationsSection />
      <FooterSection />
    </div>
  );
}
