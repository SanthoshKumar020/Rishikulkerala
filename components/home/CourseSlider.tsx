'use client';

import 'keen-slider/keen-slider.min.css';
import { useKeenSlider } from 'keen-slider/react';
import Image from 'next/image';

const courses = [
  { title: 'Yoga Philosophy',        img: '/home/38.jpg' },
  { title: 'Meditation Course',      img: '/home/39.jpg' },
  { title: 'Hatha Yoga Course',      img: '/home/40.jpg' },
  { title: 'Ashtanga Vinyasa Course', img: '/home/43.jpg' },
  { title: 'Ashtanga Vinyasa Course', img: '/home/44.jpg' },
  { title: 'Ashtanga Vinyasa Course', img: '/home/45.jpg' },
  { title: 'Ashtanga Vinyasa Course', img: '/home/41.jpg' },
];

export default function CourseSlider() {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: { perView: 1, spacing: 15 },
    breakpoints: {
      '(min-width: 640px)':  { slides: { perView: 2, spacing: 15 } },
      '(min-width: 1024px)': { slides: { perView: 3, spacing: 20 } },
      '(min-width: 1280px)': { slides: { perView: 4, spacing: 24 } },
    },
    created(s) {
      const interval = setInterval(() => s.next(), 3500);
      return () => clearInterval(interval);
    },
  });

  return (
    <section className="bg-white py-10 px-4 sm:px-8 lg:px-16">
      {/* Slider */}
      <div ref={sliderRef} className="keen-slider">
        {courses.map((course, index) => (
          <div
            key={index}
            className="keen-slider__slide flex flex-col items-center space-y-4 text-center"
          >
            <div className="relative w-full h-60 sm:h-72 rounded-xl overflow-hidden shadow-md">
              <Image
                src={course.img}
                alt={`${course.title} in Kerala`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 25vw"
                priority={index === 0}
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-6">
        <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] font-medium hover:bg-[#117335] hover:text-white transition">
          Join Us Now
        </button>
        <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] font-medium hover:bg-[#117335] hover:text-white transition">
          Chat with Us
        </button>
      </div>

      {/* Quiz Call to Action */}
      <div className="mt-12 bg-[#f9f9f9] rounded-lg overflow-hidden flex flex-col lg:flex-row items-center justify-between px-6 py-6 shadow-lg">
        <p className="text-center text-lg font-medium text-gray-800 mb-4 lg:mb-0 lg:text-left">
          “Ready to become a certified yoga teacher in <strong>Kerala</strong>?<br />
          Discover if our Kerala Yoga Teacher Training Course is the perfect step on your inner journey.”
        </p>
        <button className="bg-[#117335] text-white font-semibold px-6 py-3 rounded hover:bg-red-800 transition">
          Take Our Quiz
        </button>
      </div>
    </section>
  );
}
