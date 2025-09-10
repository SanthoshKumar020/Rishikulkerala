'use client';

import { Flower2, StretchHorizontal, UserCheck } from 'lucide-react';

const ttcCourses = [
  {
    icon: Flower2,
    title: '100 Hr Multi-Style Yoga TTC',
    description:
      'The 100-Hour Yoga Teacher Training Course offers a comprehensive journey for those seeking to elevate their yoga practice. Whether you are a beginner or an experienced practitioner, this program provides valuable insights and a deeper understanding of yoga.',
  },
  {
    icon: StretchHorizontal,
    title: '200 Hr Multi-Style Yoga TTC',
    description:
      'The 200-Hour Yoga Teacher Training Course is a comprehensive program designed for anyone seeking to advance their yoga practice. Whether you are a beginner or an experienced practitioner, this course offers an in-depth exploration of yoga, helping you deepen your knowledge and understanding.',
  },
  {
    icon: UserCheck,
    title: '300 Hr Multi-Style Yoga TTC',
    description:
      'The 300-Hour Yoga Teacher Training Course is a complete program for anyone looking to enhance their yoga practice. This course is perfect for both beginners and experienced practitioners who want to deepen their knowledge and understanding of yoga.',
  },
];

export default function TTCFeatures() {
  return (
    <section className="relative z-10 bg-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Grid layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ttcCourses.map((course, index) => {
            const IconComponent = course.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 text-[#117335]">
                    <IconComponent className="w-10 h-10" />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-2">
                      {course.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
