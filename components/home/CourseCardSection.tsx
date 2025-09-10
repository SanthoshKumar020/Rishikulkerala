'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';

const courses = [
  {
    level: 'Beginner',
    title: '50 Hour Kerala Yoga & Ayurveda TTC',
    subtitle: 'Teacher Training Course in Kerala',
    duration: '12 Days',
    image: '/home/33.jpg',
    href: '/curriculum',
  },
  {
    level: 'Intermediate',
    title: '100 Hour Kerala Yoga & Ayurveda TTC',
    subtitle: 'Teacher Training Course in Kerala',
    duration: '24 Days',
    image: '/home/31.jpg',
    href: '/curriculum',
  },
  {
    level: 'Pre Advanced',
    title: '200 Hour Kerala Yoga & Ayurveda TTC',
    subtitle: 'Teacher Training Course in Kerala',
    duration: '28 Days',
    image: '/home/32.jpg',
    href: '/curriculum',
  },
  {
    level: 'Advanced',
    title: '300 Hour Kerala Yoga & Ayurveda TTC',
    subtitle: 'Teacher Training Course in Kerala',
    duration: '60 Days',
    image: '/home/34.jpg',
    href: '/curriculum',
  },
];

export default function CourseCardSection() {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course, index) => (
          <div key={index} className="relative group rounded overflow-hidden shadow-lg">
            {/* Banner */}
            <div className="absolute top-0 left-0 z-10">
              <span className="bg-[#117335] text-white text-xs font-semibold px-3 py-1 rotate-45 origin-top-left absolute -top-2 -left-2">
                {course.level}
              </span>
            </div>

            {/* Image */}
            <Image
              src={course.image}
              alt={course.title}
              width={500}
              height={300}
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Course Title */}
            <div className="bg-gradient-to-t from-black via-black/60 to-transparent text-white p-4 absolute bottom-0 w-full">
              <h3 className="text-2xl font-bold">{course.title}</h3>
              <p className="text-sm">{course.subtitle}</p>

              {/* Duration and Button */}
              <div className="flex items-center justify-between mt-4">
                <span className="flex items-center text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  {course.duration}
                </span>
                <Link
                  href={course.href}
                  className="bg-white text-[#117335] border border-white hover:bg-red-600 hover:text-white text-sm font-semibold px-4 py-1 rounded transition"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
