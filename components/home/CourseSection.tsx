'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const courseItems = [
  {
    title: 'Yoga Philosophy',
    src: '/images/yoga-philosophy.webp',
  },
  {
    title: 'Meditation Course',
    src: '/images/meditation-course.webp',
  },
  {
    title: 'Hatha Yoga Course',
    src: '/images/hatha-yoga-course.webp',
  },
  {
    title: 'Ashtanga Vinyasa Course',
    src: '/images/ashtanga-vinyasa-course.webp',
  },
];

export default function CourseSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % courseItems.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Section 1: Course Carousel */}
      <section className="py-10 px-4 sm:px-8 md:px-16">
        <h2 className="text-3xl font-semibold text-center mb-8">Our Online Yoga Courses</h2>
        <div className="relative flex justify-center items-center overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
            {courseItems.map((item, idx) => (
              <motion.div
                key={idx}
                className={`p-4 rounded-lg shadow transition-all duration-500 ease-in-out ${
                  current === idx ? 'opacity-100 scale-100' : 'md:opacity-100 md:scale-100 opacity-0 scale-95'
                }`}
                animate={{ opacity: 1 }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="mx-auto rounded-lg"
                  loading="lazy"
                />
                <h4 className="mt-4 text-center font-medium text-lg">{item.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-2 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white">
            Join Us Now
          </button>
          <button className="px-6 py-2 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white">
            Chat with Us
          </button>
        </div>
      </section>

      {/* Section 2: Daily Schedule */}
      <section className="bg-gray-50 py-12 px-4 sm:px-8 md:px-16">
        <h2 className="text-3xl font-semibold text-center mb-4 text-orange-600">
          Daily Online Live Yoga Classes
        </h2>
        <h3 className="text-2xl font-bold text-center mb-6">Online Yoga Classes - Daily Schedule</h3>
        <p className="max-w-4xl mx-auto text-center text-gray-700 leading-relaxed">
          Welcome to House of Om Kerala’s daily online live yoga classes, designed to bring the serenity of
          Kerala’s backwaters and the spirit of authentic yoga right into your home.
        </p>

        <div className="mt-10 overflow-x-auto rounded-xl border border-gray-200 shadow">
          <Image
            src="/images/schedule-calendar.webp"
            alt="Yoga Class Calendar"
            width={1400}
            height={600}
            className="w-full h-auto rounded-md"
            loading="lazy"
          />
        </div>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-2 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white">
            Book Now
          </button>
          <button className="px-6 py-2 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white">
            Email Us
          </button>
        </div>
      </section>

      {/* Section 3: Why Yoga Teacher Training */}
      <section className="py-12 px-4 sm:px-8 md:px-16 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-4">Why Join Our Yoga Teacher Training in Kerala?</h2>
        <p className="text-center max-w-4xl mx-auto text-gray-700 mb-10">
          Many begin their yoga journey for a healthier body and calmer mind. While these are wonderful benefits,
          our programs in Kerala dive deeper — offering true transformation through ancient yogic wisdom,
          Ayurvedic healing, and serene surroundings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Image
            src="/images/yoga-graduates-1.webp"
            alt="Graduates 1"
            width={600}
            height={400}
            className="rounded-lg"
          />
          <Image
            src="/images/yoga-graduates-2.webp"
            alt="Graduates 2"
            width={600}
            height={400}
            className="rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Start your professional journey with registered certification.",
            "Immerse in authentic yoga & Ayurveda near Kerala’s backwaters.",
            "Beautiful coastal setting enhances focus and clarity.",
            "Escape stress and rediscover balance with our retreats.",
            "Feel spiritually recharged amidst lush tropical nature.",
            "Connect with a global yoga community.",
            "Learn from experienced and certified yoga masters.",
            "Become part of our close-knit, heart-led yoga family.",
          ].map((point, index) => (
            <div
              key={index}
              className={`p-5 border rounded-lg shadow-sm ${
                index === 2 ? 'border-red-600' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 flex items-center justify-center bg-red-600 text-white rounded-full text-sm font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-800">{point}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
