'use client';

import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'California, USA',
      program: '200 Hour YTT',
      rating: 5,
      text: 'My experience at Rishikul Yogshala Kerala was absolutely transformative. The authentic teachings, beautiful location, and caring instructors created the perfect environment for deep learning and personal growth.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
    },
    {
      name: 'Marco Rodriguez',
      location: 'Madrid, Spain',
      program: '300 Hour Advanced',
      rating: 5,
      text: 'The depth of knowledge and traditional approach to yoga teaching here is unmatched. I came as a student and left as a confident teacher with a profound understanding of yoga philosophy.',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
    },
    {
      name: 'Emma Thompson',
      location: 'London, UK',
      program: '500 Hour Comprehensive',
      rating: 5,
      text: 'Kerala provided the perfect backdrop for this life-changing journey. The combination of authentic yoga teachings, Ayurvedic meals, and the serene environment made this an unforgettable experience.',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="py-20 bg-gradient-to-br from-emerald-50 to-green-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            What Our <span className="text-[#117335]">Students Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from graduates who have transformed their lives and teaching through our programs.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 transition-all duration-300">
            <Quote className="h-12 w-12 text-[#117335] mb-6 mx-auto" />

            <blockquote className="text-center">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
                "{testimonials[currentIndex].text}"
              </p>
            </blockquote>

            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>

            <figcaption className="flex items-center justify-center space-x-4">
              <img
                src={testimonials[currentIndex].image}
                alt={`Photo of ${testimonials[currentIndex].name}`}
                className="w-16 h-16 rounded-full object-cover border border-gray-200"
              />
              <div className="text-left">
                <h4 className="font-semibold text-gray-900">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-gray-600 text-sm">
                  {testimonials[currentIndex].location}
                </p>
                <p className="text-[#117335] text-sm font-medium">
                  {testimonials[currentIndex].program}
                </p>
              </div>
            </figcaption>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            aria-label="Previous Testimonial"
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-6 bg-white shadow hover:shadow-md"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            aria-label="Next Testimonial"
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-6 bg-white shadow hover:shadow-md"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dot Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  currentIndex === index ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
