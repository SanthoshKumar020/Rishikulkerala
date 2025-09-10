'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, Sunrise, Utensils, BookOpen, Heart, Users } from 'lucide-react';

export default function DailyScheduleSection() {
  const scheduleItems = [
    {
      time: "5:30 AM - 6:30 AM",
      activity: "Morning Practices",
      description: "Begin your day with kriya, pranayama, and meditation practices",
      icon: Sunrise,
      duration: "1 hour"
    },
    {
      time: "7:00 AM - 9:00 AM",
      activity: "Morning Asana Practice",
      description: "Engage in traditional Hatha and Ashtanga yoga sessions",
      icon: Calendar,
      duration: "2 hours"
    },
    {
      time: "9:30 AM - 11:00 AM",
      activity: "Philosophy & Theory",
      description: "Study yoga philosophy and foundational teachings",
      icon: BookOpen,
      duration: "1.5 hours"
    },
    {
      time: "12:00 PM - 1:00 PM",
      activity: "Sattvic Lunch",
      description: "Nutritious, mindful meals that support your practice",
      icon: Utensils,
      duration: "1 hour"
    },
    {
      time: "2:00 PM - 4:00 PM",
      activity: "Afternoon Sessions",
      description: "Continue with anatomy lectures and teaching practice",
      icon: Calendar,
      duration: "2 hours"
    },
    {
      time: "5:00 PM - 6:30 PM",
      activity: "Evening Reflections",
      description: "Meditation and reflective practices to conclude the day",
      icon: Heart,
      duration: "1.5 hours"
    },
    {
      time: "7:00 PM - 8:30 PM",
      activity: "Community & Teaching",
      description: "Group activities and teaching practice sessions",
      icon: Users,
      duration: "1.5 hours"
    }
  ];

  return (
    <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-green-50 via-yellow-50 to-green-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #16a34a 0.5px, transparent 0.5px),
                          radial-gradient(circle at 75% 75%, #eab308 0.5px, transparent 0.5px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-green-700 mb-3 tracking-wide">
              Daily Routine at Our Yoga Campus
            </h2>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              A Day in the Life of a Yogi at Rishikul Yogshala Kerala
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-yellow-400 mx-auto rounded-full"></div>
          </motion.div>

          {/* Schedule Description */}
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-emerald-100">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                  At <strong className="text-emerald-700">Rishikul Yogshala Kerala</strong>, each day is designed to immerse you fully into the yogic way of life — blending movement, breath, study, and self-reflection.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  From the moment the sun rises over Kerala's tranquil coastline, you'll begin your journey with traditional practices that set the tone for clarity and intention throughout your day.
                </p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-emerald-100">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                  Our daily rhythm promotes discipline, harmony, and transformation — creating the perfect environment to deepen your connection with your body, mind, and soul.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  You'll live and learn alongside a supportive community of fellow seekers while being guided by experienced teachers who embody the essence of yoga.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Daily Schedule Timeline */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-300 via-teal-300 to-cyan-300"></div>

            {scheduleItems.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  className={`relative mb-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex items-center`}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-500 rounded-full shadow-lg z-10 border-4 border-white"></div>

                  {/* Time Badge */}
                  <div className="hidden lg:block w-32 flex-shrink-0 text-center mb-4 lg:mb-0">
                    <motion.div
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.time}
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full lg:w-96 lg:flex-shrink-0 ${isEven ? 'lg:mr-8' : 'lg:ml-8'}`}>
                    <motion.div
                      className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-emerald-100 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                      whileHover={{ y: -5, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <motion.div
                          className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300"
                          whileHover={{ rotate: 5, scale: 1.1 }}
                        >
                          <Icon className="w-6 h-6 text-emerald-600" />
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="lg:hidden text-sm font-semibold text-emerald-600 mb-2">
                            {item.time}
                          </div>
                          <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-emerald-700 transition-colors duration-300">
                            {item.activity}
                          </h3>
                          <p className="text-gray-600 mb-3 leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {item.duration}
                            </div>
                            <motion.button
                              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium rounded-lg text-sm hover:from-emerald-600 hover:to-teal-600 transition-all duration-300"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              Join Session
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer for alignment */}
                  <div className="hidden lg:block w-32 flex-shrink-0"></div>
                </motion.div>
              );
            })}
          </div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
              Ready to embark on this transformative journey? Join thousands of students who have found peace, purpose, and profound transformation at Rishikul Yogshala Kerala.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey Today
              </motion.button>
              <motion.button
                className="px-8 py-4 border-2 border-emerald-500 text-emerald-700 hover:bg-emerald-50 font-semibold rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View Full Curriculum
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
