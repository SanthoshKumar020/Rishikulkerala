'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: '/home/31.jpg',
      alt: 'Yoga practice session at sunrise',
    },
    {
      src: '/home/32.jpg',
      alt: 'Group meditation in the yoga hall',
    },
    {
      src: '/home/33.jpg',
      alt: 'Advanced yoga poses training',
    },
    {
      src: '/home/34.jpg',
      alt: 'Peaceful yoga practice by the water',
    },
    {
      src: '/home/35.jpg',
      alt: 'Students learning yoga philosophy',
    },
    {
      src: '/home/38.jpg',
      alt: 'Traditional pranayama practice',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Life at <span className="text-[#117335]">Rishikul Yogshala Kerala</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the peaceful rhythms of coastal Kerala, soul-nourishing practices, and our vibrant yoga community.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  View Image
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
                aria-label="Close"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged gallery"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
