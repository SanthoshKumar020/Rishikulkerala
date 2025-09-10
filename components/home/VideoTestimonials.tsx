"use client";

import React from "react";

const videos = [
  {
    title: "Yoga Student Review Experience",
    url: "https://www.youtube.com/embed/qPPmGyoF9iA",
  },
  {
    title: "500 Hour Yoga TTC Review",
    url: "https://www.youtube.com/embed/ZHqYtI-3dvA",
  },
  {
    title: "Couple Shares Their Experience",
    url: "https://www.youtube.com/embed/4HUIpCSmtmU",
  },
];

const VideoTestimonials = () => {
  return (
    <section className="py-20 px-4 bg-[#f9f9f9] text-center">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-[#117335] text-lg font-semibold mb-1">
          Graduate Success Stories
        </h3>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
          Hear From Our Yoga Teacher Training Graduates
        </h2>
        <div className="flex justify-center my-4">
          <div className="h-1 w-16 bg-black relative">
            <div className="absolute left-1/2 -translate-x-1/2 -top-3 text-sm font-serif">
              <span className="text-2xl">❈</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {videos.map((video, index) => (
            <div
              key={index}
              className="border-2 border-[#117335] p-1 rounded-md overflow-hidden"
            >
              <div className="w-full aspect-[16/9]">
                <iframe
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded"
                ></iframe>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button className="border border-[#117335] text-[#117335] px-6 py-2 rounded-full hover:bg-[#117335] hover:text-white transition font-medium">
            More YouTube Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
