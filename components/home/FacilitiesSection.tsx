'use client';

import Image from 'next/image';

const facilities = [
  {
    title: 'Exciting Excursions',
    description:
      'Explore the lush beauty of Kerala with soul-enriching excursions to beaches, backwaters, and temples. Reconnect with nature and rejuvenate your spirit beyond the mat.',
    image: '/home/Excursion.jpg',
  },
  {
    title: 'Comfortable Accommodation',
    description:
      'Relax in clean, cozy rooms surrounded by coconut trees and the calming sounds of nature — your home away from home in Kerala.',
    image: '/home/47.jpg',
  },
  {
    title: 'International Certification',
    description:
      'Graduate with globally recognized Yoga Alliance certifications that empower you to teach yoga anywhere in the world.',
    image: '/home/Certifcate holder.jpg',
  },
  {
    title: 'Nourishing Ayurvedic Meals',
    description:
      'Start your day with herbal teas and enjoy three sattvic, Ayurvedic meals daily — lovingly prepared to nourish body, mind, and soul.',
    image: '/home/Meals.jpg',
  },
];

const FacilitiesSection = () => {
  return (
    <section className="relative bg-[#f9f9f9] pb-16">
      {/* Top Wave SVG */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-0">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M0,0 C300,100 900,0 1200,80 L1200,0 L0,0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Heading */}
      <div className="text-center pt-20 pb-8 relative z-10">
        <p className="text-[#117335] font-semibold text-lg">
          What You’ll Experience
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-1">
          Facilities at Rishikul Yogshala Kerala – Yoga TTC
        </h2>
        <div className="mt-3 flex justify-center">
          <span className="text-xl text-black">
            &mdash;&nbsp;&nbsp;
            <span className="font-serif text-2xl">&#10048;</span>
            &nbsp;&nbsp;&mdash;
          </span>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-20 mt-10 relative z-10">
        {facilities.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row"
          >
            {/* Image */}
            <div className="md:w-1/2 w-full h-64 md:h-auto relative">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 md:w-1/2 flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-700 mt-2 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacilitiesSection;
