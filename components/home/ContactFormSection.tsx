'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, User, MessageSquare, Flower2, Sparkles } from 'lucide-react';

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
    // Reset form after 2 seconds
    setTimeout(() => setSubmitted(false), 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 98765 43210',
      subtext: 'Mon-Fri, 9AM-6PM IST',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@rishikulyogshala.in',
      subtext: 'We respond within 24 hours',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      icon: MapPin,
      label: 'Address',
      value: 'Varkala, Kerala, India',
      subtext: 'Our main campus location',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50'
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F7FFFC 0%, #FFF8D6 25%, #F7FFFC 50%, #FFF8D6 75%, #F7FFFC 100%)'
      }}
    >
      {/* Spiritual Background Elements */}
      <div className="absolute inset-0 opacity-8">
        {/* Floating Lotus Pattern */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + (i % 4) * 20}%`,
              top: `${15 + Math.floor(i / 4) * 35}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          >
            <Flower2 size={35 + (i % 3) * 10} className="text-green-200/30" />
          </motion.div>
        ))}

        {/* Wave patterns */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <svg viewBox="0 0 1440 120" className="w-full h-full">
            <motion.path
              d="M0,80 C240,120 480,50 720,80 C960,110 1200,40 1440,80 V120 H0 Z"
              style={{
                fill: 'linear-gradient(90deg, rgba(34, 197, 94, 0.08), rgba(252, 211, 77, 0.08), rgba(34, 197, 94, 0.08))'
              }}
              animate={{
                d: ["M0,80 C240,120 480,50 720,80 C960,110 1200,40 1440,80 V120 H0 Z",
                    "M0,60 C240,100 480,70 720,60 C960,90 1200,60 1440,60 V120 H0 Z"]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </svg>
        </motion.div>

        {/* Floating gradient orbs */}
        <motion.div
          className="absolute top-40 right-20 w-80 h-80 rounded-full blur-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.08), rgba(252, 211, 77, 0.08))' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-40 left-20 w-72 h-72 rounded-full blur-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(252, 211, 77, 0.06), rgba(34, 197, 94, 0.06))' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.06, 0.12, 0.06]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16 lg:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-50 to-yellow-50 rounded-full border border-green-100 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-600 tracking-wide uppercase">
              Connect With Us
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-800 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Begin Your
            <span className="block font-semibold bg-gradient-to-r from-green-600 via-yellow-600 to-green-700 bg-clip-text text-transparent">
              Spiritual Journey
            </span>
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to transform your life through yoga? We're here to guide you every step of the way.
            Reach out to us and take the first step towards discovering your inner peace.
          </motion.p>

          {/* Elegant divider */}
          <motion.div
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-green-200"></div>
            <Flower2 className="w-6 h-6 text-green-600" />
            <div className="w-16 h-px bg-gradient-to-r from-green-200 to-transparent"></div>
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24">

          {/* Left Column - Contact Info */}
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.h3
                className="text-2xl lg:text-3xl font-semibold text-gray-800 leading-tight"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                Let's Create Something Beautiful Together
              </motion.h3>

              <motion.p
                className="text-base text-gray-600 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Whether you're seeking spiritual guidance, teacher training, or simply want to connect
                with our community, we're here to support your journey towards enlightenment and wellness.
              </motion.p>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={index}
                    className="group relative p-8 bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 overflow-hidden"
                    whileHover={{
                      scale: 1.03,
                      y: -8,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 1.0 + index * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                    viewport={{ once: true }}
                  >
                    {/* Decorative gradient background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${info.color.split(' ')[0].replace('from-', '')}10, ${info.color.split(' ')[1].replace('to-', '')}10)`
                      }}
                    />

                    <div className="relative flex items-start gap-6">

                      {/* Icon with gradient background */}
                      <motion.div
                        className={`relative w-16 h-16 bg-gradient-to-br ${info.bgColor} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}
                        whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className={`w-8 h-8 bg-gradient-to-br ${info.color} bg-clip-text text-transparent`} />
                        </motion.div>

                        {/* Glow effect */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${info.color} blur-xl rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                        />
                      </motion.div>

                      <div className="flex-1">
                        <motion.h4
                          className="text-xl font-semibold text-gray-800 mb-2"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {info.label}
                        </motion.h4>

                        <motion.p
                          className="text-lg text-gray-700 font-medium mb-2"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          {info.value}
                        </motion.p>

                        <motion.p
                          className="text-sm text-green-600 font-medium"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                        >
                          {info.subtext}
                        </motion.p>
                      </div>
                    </div>

                    {/* Sliding line decoration */}
                    <motion.div
                      className={`absolute bottom-4 left-20 h-0.5 w-0 bg-gradient-to-r ${info.color} rounded-full`}
                      whileHover={{ width: "60%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Additional information */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-600 mb-4">
                <strong className="text-green-600">Follow our spiritual journey</strong> on Instagram for daily inspiration and community updates.
              </p>
              <motion.button
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-yellow-600 hover:from-green-700 hover:to-yellow-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-3"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-5 h-5" />
                Follow @rishikulyogshala
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 pt-8 pb-12 overflow-hidden"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              style={{
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(255, 255, 255, 0.1)'
              }}
            >
              {/* Top gradient accent */}
              <div className="h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-green-400"></div>

              {/* Success Message */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center rounded-3xl z-20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div
                      className="text-center px-6"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
                      </motion.div>
                      <h3 className="text-3xl font-bold text-gray-800 mb-3">Namaste! 🙏</h3>
                      <p className="text-gray-600 text-lg">
                        Your message has been sent. We'll connect with you within 24 hours.
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="p-8 md:p-10">
                <motion.form onSubmit={handleSubmit} className="space-y-8">

                  <motion.div
                    className="text-center mb-10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      Share Your Journey
                    </h3>
                    <p className="text-green-600 font-medium">
                      We'd love to hear about your path and guide you forward
                    </p>
                  </motion.div>

                  {/* Name Field */}
                  <div className="relative group">
                    <motion.label
                      className={`absolute left-4 transition-all duration-400 pointer-events-none font-medium ${
                        focusedField === 'name' || formData.name
                          ? 'top-3 text-sm text-green-600'
                          : 'top-1/2 -translate-y-1/2 text-gray-500'
                      }`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      Your Full Name *
                    </motion.label>

                    <motion.input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(formData.name ? 'name' : null)}
                      className="w-full pt-8 pb-4 px-4 bg-transparent border-2 border-gray-200 rounded-2xl focus:border-green-400 focus:ring-0 transition-all duration-300 text-gray-800 placeholder-transparent text-lg"
                      placeholder="Enter your name"
                      required
                      whileFocus={{ scale: 1.01, y: -1 }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    />

                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      whileHover={{ scale: 1.1 }}
                    >
                      <User className="w-6 h-6 text-gray-400 group-focus-within:text-green-500 transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Email Field */}
                  <div className="relative group">
                    <motion.label
                      className={`absolute left-4 transition-all duration-400 pointer-events-none font-medium ${
                        focusedField === 'email' || formData.email
                          ? 'top-3 text-sm text-green-600'
                          : 'top-1/2 -translate-y-1/2 text-gray-500'
                      }`}
                    >
                      Email Address *
                    </motion.label>

                    <motion.input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(formData.email ? 'email' : null)}
                      className="w-full pt-8 pb-4 px-4 bg-transparent border-2 border-gray-200 rounded-2xl focus:border-green-400 focus:ring-0 transition-all duration-300 text-gray-800 placeholder-transparent text-lg"
                      placeholder="your@email.com"
                      required
                      whileFocus={{ scale: 1.01, y: -1 }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    />

                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Mail className="w-6 h-6 text-gray-400 group-focus-within:text-green-500 transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Phone Field */}
                  <div className="relative group">
                    <motion.label
                      className={`absolute left-4 transition-all duration-400 pointer-events-none font-medium ${
                        focusedField === 'phone' || formData.phone
                          ? 'top-3 text-sm text-green-600'
                          : 'top-1/2 -translate-y-1/2 text-gray-500'
                      }`}
                    >
                      Phone Number
                    </motion.label>

                    <motion.input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(formData.phone ? 'phone' : null)}
                      className="w-full pt-8 pb-4 px-4 bg-transparent border-2 border-gray-200 rounded-2xl focus:border-green-400 focus:ring-0 transition-all duration-300 text-gray-800 placeholder-transparent text-lg"
                      placeholder="+91 98765 43210"
                      whileFocus={{ scale: 1.01, y: -1 }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    />

                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Phone className="w-6 h-6 text-gray-400 group-focus-within:text-green-500 transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Message Field */}
                  <div className="relative group">
                    <motion.label
                      className={`absolute left-4 transition-all duration-400 pointer-events-none font-medium ${
                        focusedField === 'message' || formData.message
                          ? 'top-3 text-sm text-green-600'
                          : 'top-5 text-gray-500'
                      }`}
                    >
                      Tell us about your yoga journey
                    </motion.label>

                    <motion.textarea
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(formData.message ? 'message' : null)}
                      className="w-full pt-10 pb-4 px-4 bg-transparent border-2 border-gray-200 rounded-2xl focus:border-green-400 focus:ring-0 transition-all duration-300 text-gray-800 placeholder-transparent resize-none text-lg"
                      placeholder="Share your thoughts..."
                      whileFocus={{ scale: 1.01, y: -1 }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    />

                    <motion.div
                      className="absolute right-4 top-8"
                      whileHover={{ scale: 1.1 }}
                    >
                      <MessageSquare className="w-6 h-6 text-gray-400 group-focus-within:text-green-500 transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full py-6 bg-gradient-to-r from-green-600 via-yellow-600 to-green-700 hover:from-green-700 hover:via-yellow-700 hover:to-green-800 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center gap-3 text-lg relative overflow-hidden group"
                    whileHover={{
                      scale: 1.02,
                      y: -3,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    {/* Button background glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    <motion.span
                      className="relative z-10"
                      initial={{ x: 0 }}
                      whileHover={{ x: -2 }}
                      transition={{ duration: 0.3 }}
                    >
                      Send Your Message
                    </motion.span>

                    <motion.div
                      className="relative z-10"
                      initial={{ x: 0 }}
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Send className="w-6 h-6" />
                    </motion.div>
                  </motion.button>

                  {/* Privacy note */}
                  <motion.p
                    className="text-xs text-gray-500 text-center mt-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                  >
                    We respect your privacy and will only use this information to communicate with you about your yoga journey.
                  </motion.p>
                </motion.form>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom section with additional CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto"
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to transform your life? Join thousands who've discovered their true potential through our authentic yoga programs.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-yellow-600 hover:from-green-700 hover:to-yellow-700 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-3"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Flower2 className="w-5 h-5" />
              Explore Programs
            </motion.button>
            <motion.button
              className="px-8 py-4 border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-2xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Call
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
