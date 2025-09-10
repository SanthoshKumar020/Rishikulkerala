"use client";

import Image from "next/image";
import React from "react";

const blogs = [
  {
    title: "Ultimate Travel Guide: Things to Know Before Visiting Kerala, India",
    image: "/home/49.JPG",
  },
  {
    title: "Which Visa is Required for Yoga and Ayurveda Retreats in Kerala?",
    image: "/home/50.JPG",
  },
  {
    title: "Kerala Weather Guide: Best Time to Explore God's Own Country",
    image: "/home/51.JPG",
  },
];

const BlogSection = () => {
  return (
    <section className="py-20 px-4 bg-white text-center">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-[#117335] text-lg font-semibold mb-1">
          Our Latest Blogs
        </h3>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
          Blogs
        </h2>
        <div className="flex justify-center my-4">
          <div className="h-1 w-16 bg-black relative">
            <div className="absolute left-1/2 -translate-x-1/2 -top-3 text-sm font-serif">
              <span className="text-2xl">❈</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow rounded-lg overflow-hidden transition hover:shadow-xl"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 text-left">
                <h3 className="text-sm font-medium text-gray-900 leading-snug">
                  {blog.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
