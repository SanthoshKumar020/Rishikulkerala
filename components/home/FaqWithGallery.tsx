'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const faqs = [
  {
    question: "What types of yoga teacher training do you offer?",
    answer:
      "We offer 100, 200, 300, and 500 Hour Yoga Teacher Training Courses, all certified by Yoga Alliance USA. Each course is tailored to suit beginners, intermediate, and advanced practitioners.",
  },
  {
    question: "Is Rishikul Yogshala certified by Yoga Alliance?",
    answer:
      "Yes, Rishikul Yogshala is a Yoga Alliance USA registered school (RYS). Upon successful completion, you will receive an internationally recognized certificate to teach yoga globally.",
  },
  {
    question: "Do I need prior yoga experience to join the course?",
    answer:
      "No prior experience is required for our 100 and 200 Hour programs. They are suitable for beginners. The 300 and 500 Hour TTCs are best suited for those who have already completed the 200 Hour course.",
  },
  {
    question: "Where is the Kerala campus located?",
    answer:
      "Our school is located near the serene coastal town of Varkala, Kerala, close to the beach and surrounded by palm trees, Ayurvedic wellness centers, and peaceful backwaters.",
  },
  {
    question: "What kind of accommodation and food is provided?",
    answer:
      "We offer clean, comfortable rooms with attached bathrooms. All meals are sattvic, vegetarian, and Ayurvedic-inspired, supporting both physical health and yogic practice.",
  },
  {
    question: "Do you offer Ayurveda treatments or retreats?",
    answer:
      "Yes! We offer authentic Ayurveda treatments, including Panchakarma, herbal therapies, consultations, and rejuvenation retreats that can be combined with yoga training or taken separately.",
  },
  {
    question: "What should I bring for the course or retreat?",
    answer:
      "Bring comfortable yoga clothing, a journal, reusable water bottle, any personal medicines, and an open heart. We provide yoga mats, study materials, and other essentials.",
  },
  {
    question: "Do you offer airport pickup or travel assistance?",
    answer:
      "Yes, we provide airport pickup services from Trivandrum International Airport (TRV) upon request, and can assist with travel planning and local guidance.",
  },
  {
    question: "Is it safe for solo travelers or international students?",
    answer:
      "Absolutely. Kerala is known for its hospitality and peaceful environment. Our campus is safe, community-oriented, and many of our students are solo international travelers.",
  },
  {
    question: "How can I register or book my spot?",
    answer:
      "You can register through our official website or contact our support team via email or WhatsApp. Early booking is recommended as spots are limited to ensure personalized attention.",
  },
];

const galleryItems = [
  {
    label: "Room",
    image: "/home/55.jpg",
  },
  {
    label: "Yoga Hall",
    image: "/home/56.jpg",
  },
  {
    label: "Excursion",
    image: "/home/Excursion.jpg",
  },
  {
    label: "Surrounding",
    image: "/home/53.jpg",
  },
  {
    label: "Private Room",
    image: "/home/52.jpg",
  },
];

const FaqWithGallery = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* FAQ SECTION */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-[#117335] text-lg font-semibold mb-1">
            Questions You May Have
          </h3>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Common Queries About Our Kerala Yoga Teacher Training
          </h2>

          <div className="flex justify-center my-4">
            <div className="h-1 w-16 bg-black relative">
              <div className="absolute left-1/2 -translate-x-1/2 -top-3 text-sm font-serif">
                <span className="text-2xl">❈</span>
              </div>
            </div>
          </div>

          <div className="mt-10 text-left">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="border-b border-[#117335] py-4 cursor-pointer"
                onClick={() => toggle(index)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-gray-800 text-sm md:text-base font-medium">
                    {item.question}
                  </h4>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-600 transform transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {openIndex === index && (
                  <p className="mt-2 text-gray-600 text-sm">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SLIDER SECTION */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-[#117335] text-lg font-semibold mb-1">
            Campus Life & Facilities
          </h3>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            Discover the Rishikul Yogshala Kerala Experience
          </h2>
          <div className="flex justify-center my-4">
            <div className="h-1 w-16 bg-black relative">
              <div className="absolute left-1/2 -translate-x-1/2 -top-3 text-sm font-serif">
                <span className="text-2xl">❈</span>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000 }}
            loop
            pagination={{ clickable: true }}
            spaceBetween={20}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {galleryItems.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="border border-[#117335] p-2 rounded-md hover:shadow-lg transition">
                  <div className="relative w-full h-56">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <p className="mt-2 text-sm md:text-base font-medium text-gray-800">
                    {item.label}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};

export default FaqWithGallery;
