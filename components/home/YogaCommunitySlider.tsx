"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const community = [
  {
    name: "ANGELICA CRITES",
    username: "@geli11",
    image: "/community/angelica.jpg",
    insta: "https://www.instagram.com/geli11",
  },
  {
    name: "ANNA KUDELIA",
    username: "@finishyourgreens",
    image: "/community/anna.jpg",
    insta: "https://www.instagram.com/finishyourgreens",
  },
  {
    name: "BIANCA MARTINEZ",
    username: "@biancanlira",
    image: "/community/bianca.jpg",
    insta: "https://www.instagram.com/biancanlira",
  },
  {
    name: "DANA REIFF",
    username: "@nadana.yoga",
    image: "/community/dana.jpg",
    insta: "https://www.instagram.com/nadana.yoga",
  },
];

const YogaCommunitySlider = () => {
  return (
    <section className="py-20 px-4 bg-white text-center">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h3 className="text-[#117335] text-lg font-semibold mb-1">
          Our Yoga Community
        </h3>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
          Yoga Community Of Rishikul Yogshala Kerala®
        </h2>
        <div className="flex justify-center my-4">
          <div className="h-1 w-16 bg-black relative">
            <div className="absolute left-1/2 -translate-x-1/2 -top-3 text-sm font-serif">
              <span className="text-2xl">❈</span>
            </div>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          autoplay={{ delay: 3000 }}
          loop={true}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          modules={[Autoplay]}
        >
          {community.map((person, index) => (
            <SwiperSlide key={`${person.username}-${index}`}>
              <div className="text-center p-4">
                {/* Profile Image */}
                <div className="relative w-28 h-28 mx-auto rounded-full border-2 border-[#117335] overflow-hidden mb-4">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Name Tag */}
                <div className="bg-[#117335] text-white text-sm font-semibold py-1 px-3 inline-block rounded-sm -mt-2">
                  {person.name}
                </div>

                {/* Instagram Link */}
                <a
                  href={person.insta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center items-center gap-1 mt-2 text-[#117335] hover:underline"
                >
                  <svg
                    className="w-4 h-4 fill-pink-600"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    aria-hidden="true"
                  >
                    <path d="M349.33 69.33H162.67C107.8 69.33 69.33 107.8 69.33 162.67v186.66c0 54.87 38.47 93.34 93.34 93.34h186.66c54.87 0 93.34-38.47 93.34-93.34V162.67c0-54.87-38.47-93.34-93.34-93.34zM256 352c-53.02 0-96-42.98-96-96s42.98-96 96-96 96 42.98 96 96-42.98 96-96 96zm108-170.67c-11.78 0-21.33-9.55-21.33-21.33S352.22 138.67 364 138.67s21.33 9.55 21.33 21.33-9.55 21.33-21.33 21.33z" />
                  </svg>
                  <span className="text-sm">{person.username}</span>
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default YogaCommunitySlider;
