"use client";
import React from "react";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Phone, Mail, MapPin, Heart, ArrowUp } from "lucide-react";

// Custom Lotus icon component
const Lotus = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path d="M12 21c4.5-2.5 7-6.5 7-10.5C19 6.5 16.5 3 12 3S5 6.5 5 10.5C5 14.5 7.5 18.5 12 21z" stroke="currentColor" strokeWidth="2" />
    <path d="M12 17c2.5-1.5 4-4 4-6.5C16 7.5 14.5 5 12 5S8 7.5 8 10.5C8 13 9.5 15.5 12 17z" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const Footer = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{ y: backgroundY }}
      >
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${8 + (i * 8)}%`,
              top: `${10 + (i * 7)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 20 + i * 3,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Lotus size={30 + i * 3} />
          </motion.div>
        ))}
      </motion.div>

      {/* Main Footer Content */}
      <div className="relative z-10 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Top Section with CTA */}
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20 px-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-300 bg-clip-text text-transparent leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ready to Begin Your Journey?
            </motion.h2>
            <motion.p
              className="text-sm sm:text-base md:text-lg lg:text-xl text-green-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join thousands of students who have transformed their lives through our authentic yoga teachings
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                href="/curriculum"
                className="group relative bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-green-900 px-8 py-4 rounded-full font-bold text-lg shadow-2xl overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Courses
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 backdrop-blur-sm border-2 border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-green-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-8 mb-12 px-4">
            {/* Column 1: Logo + Description */}
            <motion.div
              className="space-y-4 sm:space-y-6 text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Lotus size={36} className="text-yellow-300 flex-shrink-0" />
                </motion.div>
                <Image
                  src="/keralalogo.png"
                  alt="Rishikul Yogshala Kerala"
                  width={140}
                  height={44}
                  className="brightness-0 invert w-auto h-8 sm:h-9 lg:h-10"
                />
              </div>
              <p className="text-green-100 leading-relaxed text-sm sm:text-base px-2 lg:px-0">
                Discover authentic yoga teachings amidst the serene beauty of Kerala, India.
                Transform your practice and share the gift of yoga with the world.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-3 text-yellow-300">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current flex-shrink-0" />
                </motion.div>
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Made with love in Kerala</span>
              </div>
            </motion.div>

            {/* Column 2: Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center sm:text-left"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-yellow-300 mb-4 sm:mb-6">Quick Links</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About Us', href: '/about' },
                  { label: 'Gallery', href: '/gallery' },
                  { label: 'Contact', href: '/contact' }
                ].map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex justify-center sm:justify-start"
                  >
                    <Link
                      href={link.href}
                      className="text-green-100 hover:text-yellow-300 transition-colors duration-300 flex items-center group text-sm sm:text-base"
                    >
                      <motion.span
                        className="w-0 group-hover:w-3 sm:group-hover:w-4 h-0.5 bg-yellow-300 mr-0 group-hover:mr-2 transition-all duration-300"
                        initial={{ width: 0 }}
                        whileHover={{ width: 12 }} // Smaller on mobile
                      />
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: Popular Courses */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center sm:text-left"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-yellow-300 mb-4 sm:mb-6">Our Courses</h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  { label: '200 Hour YTTC', href: '/course/200-Hrs-Courses' },
                  { label: '300 Hour YTTC', href: '/course/300-Hrs-Course' },
                  { label: 'Meditation Course', href: '/course/100-Hrs-Meditation-Course' },
                  { label: 'Yoga Immersion', href: '/course/21DaysYogaImmersion-Program' }
                ].map((course, index) => (
                  <motion.li
                    key={course.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex justify-center sm:justify-start"
                  >
                    <Link
                      href={course.href}
                      className="text-green-100 hover:text-yellow-300 transition-colors duration-300 flex items-center group text-xs sm:text-sm lg:text-base"
                    >
                      <motion.span
                        className="w-0 group-hover:w-3 sm:group-hover:w-4 h-0.5 bg-yellow-300 mr-0 group-hover:mr-2 transition-all duration-300"
                        initial={{ width: 0 }}
                        whileHover={{ width: 12 }}
                      />
                      {course.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Column 4: Contact + Socials */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center sm:text-left"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-yellow-300 mb-4 sm:mb-6">Connect With Us</h3>
              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <motion.div
                  className="flex items-center justify-center sm:justify-start gap-3 text-green-100"
                  whileHover={{ scale: 1.02 }}
                >
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">Varkala, Kerala, India</span>
                </motion.div>
                <motion.div
                  className="flex items-center justify-center sm:justify-start gap-3 text-green-100"
                  whileHover={{ scale: 1.02 }}
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">+91 98765 43210</span>
                </motion.div>
                <motion.div
                  className="flex items-center justify-center sm:justify-start gap-3 text-green-100"
                  whileHover={{ scale: 1.02 }}
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 flex-shrink-0" />
                  <span className="text-xs sm:text-sm break-all sm:break-normal">info@rishikulyogshala.com</span>
                </motion.div>
              </div>

              {/* Social Media Links */}
              <div className="flex justify-center sm:justify-start gap-3 sm:gap-4">
                {[
                  { icon: FaInstagram, href: "https://www.instagram.com/rishikulyogshala", color: "hover:text-pink-400" },
                  { icon: FaFacebookF, href: "https://www.facebook.com/", color: "hover:text-blue-400" },
                  { icon: FaYoutube, href: "https://www.youtube.com/", color: "hover:text-red-400" },
                  { icon: FaWhatsapp, href: "https://wa.me/919876543210", color: "hover:text-green-400" }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`text-green-100 ${social.color} transition-colors duration-300 p-2 sm:p-3 rounded-full bg-white/10 backdrop-blur-sm min-w-[44px] min-h-[44px] flex items-center justify-center`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <social.icon className="text-lg sm:text-xl flex-shrink-0" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Newsletter Section */}
          <motion.div
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center">
              <motion.h3
                className="text-2xl font-bold text-yellow-300 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                Stay Connected
              </motion.h3>
              <motion.p
                className="text-green-100 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Get the latest updates on our courses, retreats, and yoga wisdom
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-full bg-white/20 border border-yellow-300/30 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                />
                <motion.button
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-green-900 px-6 py-3 rounded-full font-semibold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Section */}
      <motion.div
        className="border-t border-green-700/50 bg-green-950/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              className="text-green-200 text-sm"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
            >
              © {new Date().getFullYear()} Rishikul Yogshala Kerala. All Rights Reserved.
            </motion.div>

            <motion.div
              className="flex items-center gap-6 text-sm text-green-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
            >
              <Link href="/privacy" className="hover:text-yellow-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-yellow-300 transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="hover:text-yellow-300 transition-colors">
                Sitemap
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-green-900 p-3 sm:p-4 rounded-full shadow-2xl z-50 min-w-[44px] min-h-[44px] flex items-center justify-center"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
      </motion.button>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 right-20 w-16 h-16 bg-yellow-300/10 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-12 h-12 bg-green-300/10 rounded-full"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </footer>
  );
};

export default Footer;
