'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const courses = [
  {
    title: 'Sound Healing Course',
    image: '/home/48.jpg',
    label: 'SOUND HEALING',
    price: '$799',
    type: 'Entire Course',
    levels: [
      { name: 'Level 1', price: '$110' },
      { name: 'Level 2', price: '$190' },
      { name: 'Level 3', price: '$220' },
    ],
  },
  {
    title: 'Reiki Healing Course',
    image: '/home/38.jpg',
    label: 'REIKI HEALING',
    price: '$399',
    type: 'Entire Course',
    levels: [
      { name: 'Level 1', price: '$129' },
      { name: 'Level 2', price: '$149' },
      { name: 'Master Level', price: '$179' },
    ],
  },
  {
    title: 'Panchakarma Treatment',
    image: '/home/39.jpg',
    label: 'PANCHAKARMA',
    price: '$420',
    type: 'Entire Course',
    levels: [
      { name: '7 Days', price: '$300' },
      { name: '11 Days', price: '$360' },
      { name: '14 Days', price: '$420' },
    ],
  },
];

export default function WellnessCoursesSection() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-16 text-gray-800">
      <div className="max-w-5xl mx-auto text-center">
        <h4 className="text-[#117335] text-lg font-semibold mb-2">
          Short-Term Wellness Courses In Kerala
        </h4>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
          Short Wellness Courses –Rishikul Yogshala Kerala<sup>®</sup>
        </h2>
        <div className="flex justify-center mb-8">
          <div className="w-32 h-1 border-t-2 border-black border-dotted" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto text-left text-base sm:text-lg leading-relaxed space-y-6">
        <p>
          Apart from 200, 300, and 500 hours YTTC, we also offer various short courses you can do during your visit to Rishikesh. These enhance your journey and deepen your practice. Our sound healing course has 4 levels—Level 1 to Master Level—giving you a complete understanding of sound science.
        </p>
        <p>
          Reiki healing courses include 3 levels, helping with emotional release and self-healing. Panchakarma treatment detoxifies the body, improves digestion, and strengthens immunity. These courses support better sleep, weight balance, and mental wellness.
        </p>
        <p>
          Booking is simple. Apply for a longer Visa (90–180 days) and join these courses after completing your TTC. Courses can be booked upon arrival. Accommodation and meals are not included, but we’ll assist in arrangements.
        </p>
      </div>

      {/* Course Cards */}
      <div className="max-w-7xl mx-auto mt-16 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-gray-200 overflow-hidden shadow-md hover:shadow-lg transition-all bg-white"
          >
            <div className="relative w-full h-64">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={idx === 0} // prioritize first image
              />
              <div className="absolute top-3 left-3 bg-[#117335] text-white text-xs font-semibold px-2 py-1 rounded">
                {course.label}
              </div>
              <div className="absolute bottom-2 left-2 flex flex-wrap gap-2">
                {course.levels.map((level, i) => (
                  <span
                    key={i}
                    className="bg-[#117335] text-white text-[11px] px-2 py-1 rounded"
                  >
                    {level.name}: {level.price}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-2 right-3 text-white text-right">
                <div className="text-base font-bold">{course.price}</div>
                <div className="text-xs font-medium">{course.type}</div>
              </div>
            </div>

            <div className="p-4 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
              <button
                className="bg-[#117335] text-white p-2 rounded-full hover:bg-[#0e5c2c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#117335]"
                aria-label={`Learn more about ${course.title}`}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
