"use client";

import React from "react";
import Image from "next/image";

const InstagramFollowers = () => {
  return (
    <section className="py-16 bg-white text-center">
      <div className="max-w-xl mx-auto">
        {/* Instagram Icon */}
        <div className="flex justify-center mb-4">
          <Image
            src="/icons/instagram-gradient.png"
            alt="Instagram Icon"
            width={50}
            height={50}
            className="hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Follower Count */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          20k+ Instagram Followers
        </h2>
        <p className="text-lg font-semibold text-[#117335] mt-1 tracking-wide">
          @rishikulyogshalakerala
        </p>

        {/* Decorative Divider */}
        <div className="mt-6 flex justify-center">
          <span className="inline-block w-10 h-1 bg-[#117335] rounded-full"></span>
        </div>

        {/* Optional CTA */}
        <a
          href="https://www.instagram.com/rishikeshyogkulam"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm text-white bg-[#117335] hover:bg-[#0d5d2a] px-6 py-2 rounded-full transition-all duration-300"
        >
          Follow on Instagram
        </a>
      </div>
    </section>
  );
};

export default InstagramFollowers;
