'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [activeCourseDropdown, setActiveCourseDropdown] = useState<string | null>(null);
  const [activeRetreatDropdown, setActiveRetreatDropdown] = useState<string | null>(null);
  const [activeAboutDropdown, setActiveAboutDropdown] = useState<string | null>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMegaMenu(null);
        setIsMenuOpen(false);
      }
      if (event.key === 'Enter' || event.key === ' ') {
        const focusedElement = document.activeElement as HTMLElement;
        if (focusedElement && focusedElement.closest('[data-dropdown]')) {
          event.preventDefault();
          const dropdownType = focusedElement.getAttribute('data-dropdown');
          if (dropdownType === 'about') {
            setActiveAboutDropdown(activeAboutDropdown === 'about' ? null : 'about');
          } else if (dropdownType === 'courses') {
            setActiveCourseDropdown(activeCourseDropdown === 'courses' ? null : 'courses');
          } else if (dropdownType === 'retreats') {
            setActiveRetreatDropdown(activeRetreatDropdown === 'retreats' ? null : 'retreats');
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAboutDropdown, activeCourseDropdown, activeRetreatDropdown]);

  const yogaCourses = {
    'south': [
      { label: '50 Hours Yoga TTC', href: '/Southcliff/Course/50hrs-ytc' },
      { label: '85 Hours Pre & Postnatal Yoga TTC', href: '/Southcliff/Course/85hrs-prepostnatal-course' },
      { label: '100 Hours Yoga TTC', href: '/Southcliff/Course/100Hrs-YTTC' },
      { label: '200 Hours Yoga TTC', href: '/Southcliff/Course/200hrs-yttc' },
      { label: '300 Hours Yoga TTC', href: '/Southcliff/Course/300hrs-yttc' }
    ],
    'north': [
      { label: '50 Hours Yoga TTC', href: '/Northcliff/Course/50hrs-ytc' },
      { label: '85 Hours Post & Prenatal Yoga TTC', href: '/Northcliff/Course/85hrs-prepostnatal-course' },
      { label: '100 Hours Yoga TTC', href: '/Northcliff/Course/100Hrs-YTTC' },
      { label: '200 Hours Yoga TTC', href: '/Northcliff/Course/200hrs-yttc' },
      { label: '300 Hours Yoga TTC', href: '/Northcliff/Course/300hrs-yttc' }
    ],
    'paravur': [
      { label: '85 Hours Post & Prenatal Yoga TTC', href: '/Paravur/Course/85hrs-prepostnatal-course' },
      { label: '200 Hours Yoga TTC', href: '/Paravur/Course/200hrs-yttc' },
      { label: '300 Hours Yoga TTC', href: '/Paravur/Course/300hrs-yttc' }
    ]
  };

  const retreats = {
    'south': [
      { label: '7 Days Yoga & Ayurveda Retreat', href: '/Southcliff/Retreat/7days-retreat' },
      { label: '14 Days Yoga & Ayurveda Retreat', href: '/Southcliff/Retreat/14days-retreat' },
      { label: '21 Days Yoga & Ayurveda Retreat', href: '/Southcliff/Retreat/21days-retreat' },
    ],
    'north': [
      { label: '7 Days Yoga & Ayurveda Retreat', href: '/Northcliff/Retreat/7days-retreat' },
      { label: '14 Days Yoga & Ayurveda Retreat', href: '/Northcliff/Retreat/14days-retreat' },
      { label: '21 Days Yoga & Ayurveda Retreat', href: '/Northcliff/Retreat/21days-retreat' },
    ],
    'paravur': [
      { label: '7 Days Yoga & Ayurveda Retreat', href: '/Paravur/Retreat/7days-retreat' },
      { label: '14 Days Yoga & Ayurveda Retreat', href: '/Paravur/Retreat/14days-retreat' },
      { label: '21 Days Yoga & Ayurveda Retreat', href: '/Paravur/Retreat/21days-retreat' },
    ]
  };

  const aboutUsLinks = [
    { label: 'Programme and Schedule', href: '/programme-schedule' },
    { label: 'Curriculum', href: '/curriculum' },
    { label: 'Yoga Instructor', href: '/teachers' },
    { label: 'About Kerala', href: '/about-kerala' }
  ];

  const leftNavItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'About Us', href: '/about' }
  ];

  const rightNavItems = [
    { label: 'FAQ"s', href: '/faq' },
    { label: 'Our Yoga Teachers', href: '/teachers' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Payment', href: '/payment' }
  ];

  const handleMouseEnter = (menuType: string) => {
    if (window.innerWidth >= 1024) {
      setActiveMegaMenu(menuType);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      setActiveMegaMenu(null);
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Main Header */}
      <motion.nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          {/* Mobile & Tablet - Enhanced responsive layout */}
          <div className={`lg:hidden flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'h-14 py-2' : 'h-16 sm:h-18 md:h-20 lg:h-20 py-3'
          }`}>
            {/* Mobile Menu Button - Enhanced touch targets */}
            <motion.button
              className="p-3 sm:p-3.5 md:p-4 rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-r from-green-50 to-yellow-50 hover:from-green-100 hover:to-yellow-100 border border-green-200/50 shadow-sm hover:shadow-md transition-all duration-200 min-w-[48px] min-h-[48px] sm:min-w-[52px] sm:min-h-[52px] flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-green-600" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-green-600" />
                )}
              </motion.div>
            </motion.button>

            {/* Center Logo - Mobile/Tablet */}
            <motion.div
              className="flex-1 flex justify-center mx-1 sm:mx-2 md:mx-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/" className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <Image
                    src="/keralalogo.png"
                    alt="Rishikul Yogshala Kerala"
                    width={120}
                    height={40}
                    priority
                    className="h-7 sm:h-9 md:h-11 lg:h-12 w-auto object-contain"
                  />
                </motion.div>
              </Link>
            </motion.div>

            {/* CTA Button - Progressive visibility with enhanced touch targets */}
            <motion.div
              className="hidden xs:flex sm:flex md:flex lg:hidden xl:hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/payment">
                <motion.button
                  className="px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold text-sm sm:text-base md:text-base rounded-lg sm:rounded-xl md:rounded-xl shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] flex items-center justify-center"
                  whileTap={{ scale: 0.95 }}
                  aria-label="Book now"
                >
                  Book Now
                </motion.button>
              </Link>
            </motion.div>
            <div className="xs:hidden w-[44px] h-[44px]"></div>
          </div>

          {/* For Desktop - Logo Between Retreats and FAQ's */}
          <div className="hidden lg:flex items-center justify-center h-20">
            {/* Left Section: Left Nav + Yoga Courses + Retreats */}
            <div className="flex items-center space-x-6 mr-6">
              {/* Left Navigation Items */}
              <motion.div
                key="Home"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="flex items-center"
              >
                <Link
                  href="/"
                  className="relative px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 flex items-center whitespace-nowrap"
                >
                  Home
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-green-500 to-yellow-500 group-hover:w-full group-hover:left-0 transition-all duration-300"
                    initial={{ width: 0, left: '50%' }}
                    whileHover={{ width: '100%', left: 0 }}
                  />
                </Link>
              </motion.div>

              {/* About Us Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('about')}
                onMouseLeave={handleMouseLeave}
              >
                <motion.button
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 whitespace-nowrap"
                  whileHover={{ y: -1 }}
                >
                  About Us
                  <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200 flex-shrink-0" />
                </motion.button>
              </div>

              <motion.div
                key="Blog"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="flex items-center"
              >
                <Link
                  href="/blog"
                  className="relative px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 flex items-center whitespace-nowrap"
                >
                  Blog
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-green-500 to-yellow-500 group-hover:w-full group-hover:left-0 transition-all duration-300"
                    initial={{ width: 0, left: '50%' }}
                    whileHover={{ width: '100%', left: 0 }}
                  />
                </Link>
              </motion.div>

              {/* Yoga Courses Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('courses')}
                onMouseLeave={handleMouseLeave}
              >
                <motion.button
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 whitespace-nowrap"
                  whileHover={{ y: -1 }}
                >
                  Yoga Courses
                  <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200 flex-shrink-0" />
                </motion.button>
              </div>

              {/* Retreats Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('retreats')}
                onMouseLeave={handleMouseLeave}
              >
                <motion.button
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 whitespace-nowrap"
                  whileHover={{ y: -1 }}
                >
                  Retreats
                  <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200 flex-shrink-0" />
                </motion.button>
              </div>
            </div>

            {/* Center Logo */}
            <motion.div
              className="flex-shrink-0 px-6"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/" className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <Image
                    src="/keralalogo.png"
                    alt="Rishikul Yogshala Kerala"
                    width={150}
                    height={48}
                    priority
                    className="h-12 w-auto object-contain"
                  />
                </motion.div>
              </Link>
            </motion.div>

            {/* Right Section: FAQ's + Right Nav */}
            <div className="flex items-center space-x-6 ml-6">
              {/* Right Navigation Items */}
              {rightNavItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index + 2) * 0.05 }}
                  className="flex items-center"
                >
                  <Link
                    href={item.href}
                    className="relative px-3 py-2 text-gray-700 hover:text-green-600 font-medium text-sm transition-colors duration-300 group rounded-lg hover:bg-green-50 flex items-center whitespace-nowrap"
                  >
                    {item.label}
                    <motion.div
                      className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-green-500 to-yellow-500 group-hover:w-full group-hover:left-0 transition-all duration-300"
                      initial={{ width: 0, left: '50%' }}
                      whileHover={{ width: '100%', left: 0 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="hidden lg:block bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg"
              onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
                {activeMegaMenu === 'about' && (
                  <div className="max-w-2xl">
                    <h3 className="text-lg font-bold text-green-800 mb-4">
                      About Rishikul Yogshala Kerala
                    </h3>
                    <div className="space-y-2">
                      {aboutUsLinks.map((link, index) => (
                        <motion.div
                          key={link.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            href={link.href}
                            className="block py-3 px-4 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200 font-medium"
                          >
                            {link.label}
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeMegaMenu === 'courses' && (
                  <div className="grid grid-cols-3 gap-8">
                    {/* South Cliff Courses */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Kerala Varkala South
                      </h3>
                      <div className="space-y-2">
                        {yogaCourses.south.map((course, index) => (
                          <motion.div
                            key={course.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={course.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {course.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* North Cliff Courses */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Kerala Varkala North
                      </h3>
                      <div className="space-y-2">
                        {yogaCourses.north.map((course, index) => (
                          <motion.div
                            key={course.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={course.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {course.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Paravur Courses */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Kerala Varkala Paravur
                      </h3>
                      <div className="space-y-2">
                        {yogaCourses.paravur.map((course, index) => (
                          <motion.div
                            key={course.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={course.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {course.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMegaMenu === 'retreats' && (
                  <div className="grid grid-cols-3 gap-8">
                    {/* South Cliff Retreats */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Retreats in South Cliff
                      </h3>
                      <div className="space-y-2">
                        {retreats.south.map((retreat, index) => (
                          <motion.div
                            key={retreat.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={retreat.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {retreat.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* North Cliff Retreats */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Retreats in North Cliff
                      </h3>
                      <div className="space-y-2">
                        {retreats.north.map((retreat, index) => (
                          <motion.div
                            key={retreat.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={retreat.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {retreat.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Paravur Retreats */}
                    <div>
                      <h3 className="text-lg font-bold text-green-800 mb-4">
                        Retreats in Paravur
                      </h3>
                      <div className="space-y-2">
                        {retreats.paravur.map((retreat, index) => (
                          <motion.div
                            key={retreat.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={retreat.href}
                              className="block py-2 px-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md transition-all duration-200"
                            >
                              {retreat.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className={`lg:hidden fixed left-0 w-full bg-white/95 backdrop-blur-md overflow-y-auto z-50 ${
              isScrolled
                ? 'top-12 sm:top-13 md:top-14 h-[calc(100vh-3rem)] sm:h-[calc(100vh-3.25rem)] md:h-[calc(100vh-3.5rem)]'
                : 'top-16 sm:top-18 md:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-4.5rem)] md:h-[calc(100vh-5rem)]'
            }`}
          >
            <div className="px-4 sm:px-6 py-4 sm:py-6">
              {/* Mobile Logo */}
              <div className="flex items-center justify-center mb-6 sm:mb-8">
                <Link href="/" className="flex items-center gap-2 sm:gap-3" onClick={() => setIsMenuOpen(false)}>
                  <Image
                    src="/keralalogo.png"
                    alt="Rishikul Yogshala Kerala"
                    width={120}
                    height={38}
                    className="h-8 sm:h-10 w-auto object-contain"
                  />
                </Link>
              </div>

              {/* Mobile Nav Items */}
              <div className="space-y-2 sm:space-y-4">

                {/* Left Nav Mobile */}
                <div className="space-y-2">
                  <motion.div
                    key="Home"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Link
                      href="/"
                      className="block py-3 px-4 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg font-medium transition-all min-h-[48px] flex items-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Home
                    </Link>
                  </motion.div>

                  {/* About Us Mobile Accordion */}
                  <div>
                    <motion.button
                      className="w-full flex items-center justify-between py-3 px-4 text-left text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg min-h-[48px]"
                      onClick={() => setActiveAboutDropdown(activeAboutDropdown === 'about' ? null : 'about')}
                      data-dropdown="about"
                      aria-expanded={activeAboutDropdown === 'about'}
                      aria-haspopup="true"
                    >
                      <span className="font-medium">About Us</span>
                      <motion.div
                        animate={{ rotate: activeAboutDropdown === 'about' ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 flex-shrink-0" />
                      </motion.div>
                    </motion.button>
                    <AnimatePresence>
                      {activeAboutDropdown === 'about' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-6 mt-2 space-y-1"
                        >
                          {aboutUsLinks.map((link, index) => (
                            <motion.div
                              key={link.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Link
                                href={link.href}
                                className="block py-2 px-6 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-all"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {link.label}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.div
                    key="Blog"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Link
                      href="/blog"
                      className="block py-3 px-4 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg font-medium transition-all"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Blog
                    </Link>
                  </motion.div>
                </div>

                {/* Yoga Courses Mobile Accordion */}
                <div className="border-t pt-4">
                  <motion.button
                    className="w-full flex items-center justify-between py-3 px-4 text-left text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg min-h-[48px] touch-manipulation"
                    onClick={() => setActiveCourseDropdown(activeCourseDropdown === 'courses' ? null : 'courses')}
                  >
                    <span className="font-medium">Yoga Courses</span>
                    <motion.div
                      animate={{ rotate: activeCourseDropdown === 'courses' ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 flex-shrink-0" />
                    </motion.div>
                  </motion.button>
                  <AnimatePresence>
                    {activeCourseDropdown === 'courses' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-6 mt-2 space-y-1"
                      >
                        {Object.entries(yogaCourses).map(([location, courses]) => (
                          <div key={location} className="mb-3">
                            <h4 className="font-medium text-green-800 mb-2 capitalize px-3">
                              Kerala Varkala {location}
                            </h4>
                            {courses.map((course, index) => (
                              <motion.div
                                key={course.href}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Link
                                  href={course.href}
                                  className="block py-2 px-6 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-all"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  {course.label}
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Retreats Mobile Accordion */}
                <div>
                  <motion.button
                    className="w-full flex items-center justify-between py-3 px-4 text-left text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg min-h-[48px] touch-manipulation"
                    onClick={() => setActiveRetreatDropdown(activeRetreatDropdown === 'retreats' ? null : 'retreats')}
                  >
                    <span className="font-medium">Retreats</span>
                    <motion.div
                      animate={{ rotate: activeRetreatDropdown === 'retreats' ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 flex-shrink-0" />
                    </motion.div>
                  </motion.button>
                  <AnimatePresence>
                    {activeRetreatDropdown === 'retreats' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-6 mt-2 space-y-1"
                      >
                        {Object.entries(retreats).map(([location, retreatList]) => (
                          <div key={location} className="mb-3">
                            <h4 className="font-medium text-green-800 mb-2 capitalize px-3">
                              Retreats in {location === 'south' ? 'South Cliff' : location === 'north' ? 'North Cliff' : 'Paravur'}
                            </h4>
                            {retreatList.map((retreat, index) => (
                              <motion.div
                                key={retreat.href}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Link
                                  href={retreat.href}
                                  className="block py-2 px-6 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-md transition-all"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  {retreat.label}
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right Nav Mobile */}
                <div className="border-t pt-4 space-y-2">
                  {rightNavItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className="block py-3 px-4 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg font-medium transition-all"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </motion.header>
  );
}
