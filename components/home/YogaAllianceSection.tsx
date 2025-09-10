'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

const YogaAllianceSection = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Section: Certificates */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-purple-900 leading-tight">
            Yoga Alliance USA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              Certified Yoga Course
            </span>
          </h2>
          <div className="w-20 border-b-4 border-purple-600 mt-3 mb-4"></div>
          <p className="text-gray-600 text-base md:text-lg mb-4">
            Globally accredited by Yoga Alliance USA, our teacher training courses provide an authentic and certified path to becoming a yoga teacher.
          </p>

          <div className="flex gap-4 flex-wrap mb-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="w-[280px] border rounded-lg shadow-md p-2 hover:scale-105 transition-transform duration-300 bg-white"
              >
                <Image
                  src={`/home/certificate${i === 1 ? '' : '2'}.png`}
                  alt={`RYS ${i === 1 ? '200' : '300'} Certificate`}
                  width={280}
                  height={200}
                  className="object-contain rounded"
                />
              </div>
            ))}
          </div>

        </div>

        {/* Right Section: Student with certificate */}
        <div className="w-full flex justify-center">
          <div className="relative w-[90%] md:w-[460px] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-500">
            <Image
              src="/home/Certifcate holder.jpg"
              alt="Student with certificate"
              width={460}
              height={360}
              className="object-cover w-full h-full"
              priority
            />
            <div className="absolute bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white px-4 py-3 text-sm">
              Proud graduate with her Yoga Alliance certification
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YogaAllianceSection;
