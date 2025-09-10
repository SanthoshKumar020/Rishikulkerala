'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function PrenatalAndTherapyCourses() {
  return (
    <section className="bg-[#f9f9f9] py-12 px-4 sm:px-6 lg:px-20 space-y-24">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* --------- Pre-Postnatal Yoga Section --------- */}
        <div>
          <div className="text-center mb-10">
            <p className="text-[#117335] font-semibold text-lg">Yoga for Pregnancy</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-1">
              Pre & Postnatal Yoga Teacher Training
            </h2>
            <div className="mt-2 flex justify-center">
              <Image src="/decorativeline.png" alt="divider" width={200} height={20} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <Image
                src="/home/57 .jpg"
                alt="Prenatal Yoga"
                width={700}
                height={500}
                className="rounded-lg shadow-lg"
              />
            </div>

            <div>
              <p className="text-gray-700 mb-4">
                Pregnancy is a truly transformative journey in a woman&apos;s life, bringing significant physical, mental, and emotional changes. As the body undergoes hormonal shifts, women often encounter various challenges that impact their overall well-being.
              </p>
              <p className="text-gray-700 mb-4">
                Practicing prenatal and postnatal yoga is a wonderful way to support both physical and mental health during and after pregnancy. This specialized yoga practice enhances flexibility, alleviates stress, and promotes relaxation. By incorporating gentle stretches, mindful breathing, and mental centering techniques, it provides numerous benefits for expectant and new mothers.
              </p>
              <p className="text-gray-700 mb-4">
                If you&apos;re looking to experience the benefits of prenatal and postnatal yoga in the tranquil surroundings of Varkala and Paravur, our 85-hour Pre & Postnatal Yoga Teacher Training at Rishikul Yogshala offers an ideal opportunity to begin your journey.
              </p>
              <p className="text-gray-700 mb-6">
                This comprehensive training not only equips you with the knowledge to support pregnant and postpartum students, but also empowers you as a teacher to hold safe, inclusive, and compassionate space. Immerse yourself in a nurturing environment, surrounded by Kerala’s coastal serenity and spiritual culture, as you grow both personally and professionally.
              </p>

              <Link
                href="/curriculum"
                className="inline-block bg-white text-[#117335] border-2 border-[#117335] hover:bg-[#117335] hover:text-white px-6 py-2 rounded-md text-sm font-semibold transition"
              >
                Know More
              </Link>
            </div>
          </div>
        </div>

        {/* --------- Online Yoga Therapy Course Section --------- */}
        <div>
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Online Yoga Therapy Course
            </h2>
            <div className="mt-2 flex justify-center">
              <Image src="/decorativeline.png" alt="divider" width={200} height={20} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div className="text-gray-700 text-lg leading-relaxed">
              <p className="mb-4">
                Our{' '}
                <span className="text-[#117335] font-semibold">
                  Online Yoga Therapy Course
                </span>{' '}
                is a powerful and practical program designed to help yoga teachers, wellness professionals, and dedicated practitioners understand how to use yoga as a therapeutic tool for physical, mental, and emotional well-being.
              </p>
              <p className="mb-6">
                Whether you&apos;re looking to deepen your own practice or guide others through pain, stress, anxiety, or chronic health conditions – this course offers you the knowledge and techniques to do so with confidence and compassion.
              </p>

              <Link
                href="/curriculum"
                className="inline-block border-2 border-[#117335] text-[#117335] px-6 py-2 rounded-md font-semibold hover:bg-[#117335] hover:text-white transition"
              >
                Know More
              </Link>
            </div>

            {/* Image */}
            <div>
              <Image
                src="/home/58.jpg"
                alt="Online Yoga Therapy"
                width={700}
                height={500}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
