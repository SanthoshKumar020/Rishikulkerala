'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      title: '200 Hour Yoga Teacher Training',
      duration: '28 Days',
      students: '12 Students Max',
      rating: '4.9',
      price: '$1,299',
      description: 'Perfect for beginners looking to deepen their practice and become certified yoga instructors.',
      features: ['Hatha & Vinyasa Yoga', 'Meditation & Pranayama', 'Yoga Philosophy', 'Teaching Methodology'],
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      href: '/curriculum',
    },
    {
      title: '300 Hour Advanced Training',
      duration: '35 Days',
      students: '10 Students Max',
      rating: '4.9',
      price: '$1,699',
      description: 'Advanced training for experienced practitioners ready to deepen their knowledge and skills.',
      features: ['Advanced Asanas', 'Adjustments & Modifications', 'Ayurveda Basics', 'Advanced Philosophy'],
      image: 'https://images.pexels.com/photos/3984344/pexels-photo-3984344.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      href: '/curriculum',
    },
    {
      title: '500 Hour Comprehensive Training',
      duration: '65 Days',
      students: '8 Students Max',
      rating: '5.0',
      price: '$2,799',
      description: 'Complete transformation journey combining 200hr and 300hr programs with additional specializations.',
      features: ['Complete Curriculum', 'Multiple Yoga Styles', 'Business of Yoga', 'Therapeutic Applications'],
      image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      href: '/curriculum',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-[#117335] to-[#89c9a7] bg-clip-text text-transparent">Training Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive yoga teacher training programs designed to meet you wherever you are in your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center space-x-1 shadow-md">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{program.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {program.title}
                </h3>

                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{program.students}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {program.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-[#117335] rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-[#117335]">
                    {program.price}
                  </div>
                  <Link href={program.href}>
                    <Button className="bg-[#117335] hover:bg-[#0e5c2c] text-white">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/curriculum">
            <Button
              variant="outline"
              size="lg"
              className="border-[#117335] text-[#117335] hover:bg-[#117335] hover:text-white"
            >
              View All Programs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Programs;
