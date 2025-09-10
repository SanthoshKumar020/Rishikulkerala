'use client';

import Image from 'next/image';

export default function TransformativeSection() {
  return (
    <section className="bg-white py-14 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
          Transformative Yoga School In Kerala
        </h2>

        {/* Divider */}
        <div className="flex justify-center mb-6">
          <span className="inline-block text-2xl text-black select-none">
            ❮ <span className="text-lg font-serif tracking-widest">ॐ</span> ❯
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-10 max-w-4xl mx-auto">
          Many of us begin our yoga journey for a stronger and more flexible body. While these benefits are real and wonderful, they are truly just the beginning. Yoga is a treasure that refreshes and rejuvenates you inside and out. Unlock your full potential while finding peace within and discover a new world ahead! Yoga transforms your body, mind and soul. Whether you are looking to deepen your practice or just starting as a newbie, <strong>Rishikul Yogshala</strong> will guide you in your quest for self-discovery.
        </p>

        {/* Certificate Image */}
        <div className="flex justify-center mb-12">
          <div className="w-full sm:w-[90%] md:w-4/5 lg:w-2/3 rounded-xl overflow-hidden shadow-md">
            <Image
              src="/home/Graduation 1.jpg"
              alt="Graduation ceremony at Rishikul Yogshala"
              width={1200}
              height={700}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="text-left">
          <h3 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
            Why Yoga Teacher Training Programs And Retreats?
          </h3>
          <div className="w-20 h-1 bg-[#117335] mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "At Rishikul Yogshala Kerala, immerse yourself in an authentic Ayurvedic experience that integrates deeply with yoga, offering holistic rejuvenation and personalized care under the guidance of experienced therapists and Ayurvedic doctors.",
              "Tailored detoxification therapies designed to cleanse the body of toxins through time-tested Ayurvedic processes (Panchakarma Detox Programs).",
              "Relaxing oil flow treatments for the head (Shirodhara) and healing pressure for vital energy points (Marma) to soothe the nervous system.",
              "Individual dosha assessments and health evaluations guide bespoke treatment and lifestyle plans (Personalized Ayurvedic Consultations).",
              "Custom therapies targeting issues like joint pain, stress relief, immunity boosting, and seasonal imbalances, using herbal oils and decoctions (Specialized & Herbal Therapies).",
              "Holistic integration of yoga and mindfulness practices to enhance healing effects and promote mental clarity (Daily Yoga & Meditation Sessions).",
              "Nourishing sattvic meals, herbal teas, and practical cooking sessions tailored to your dosha and healing journey (Ayurvedic Nutrition & Cooking Workshops).",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg bg-white shadow-sm"
              >
                <div className="min-w-[32px] min-h-[32px] bg-[#117335] text-white font-semibold flex items-center justify-center rounded-full">
                  {i + 1}
                </div>
                <p className="text-gray-800 text-base leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What Our Teachings Include */}
        <div className="mt-20 text-left">
          <h3 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
            What Our Teachings Include
          </h3>
          <div className="w-20 h-1 bg-[#117335] mb-6" />

          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
            The class of <span className="text-[#117335] font-semibold">Rishikul Yoga Teacher Trainings</span> and other yoga courses and programs brings a bucket full of knowledge for you. You will get to learn and explore more with us. Here are the highlights of some of the topics covered during the course:
          </p>

          <ul className="space-y-4 text-gray-800 text-base">
{[
  {
    title: "Hatha & Ashtanga Yoga",
    desc: "Learn classical postures with correct alignment, breath, and flow.",
  },
  {
    title: "Pranayama (Breathwork)",
    desc: "Master yogic breathing techniques to energize, balance, and calm the body and mind.",
  },
  {
    title: "Meditation & Mindfulness",
    desc: "Develop mental clarity and inner peace through various meditation practices.",
  },
  {
    title: "Yoga Philosophy",
    desc: "Dive into ancient yogic texts like the Yoga Sutras, Bhagavad Gita, and more.",
  },
  {
    title: "Anatomy & Physiology",
    desc: "Understand how yoga affects the body, muscles, and nervous system safely and effectively.",
  },
  {
    title: "Teaching Methodology",
    desc: "Learn how to structure classes, use cues, adjust students, and hold space as a confident teacher.",
  },
]
.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#117335] text-xl">🧘</span>
                <span>
                  <strong>{item.title}</strong> - {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Graduation Gallery */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { src: "/home/Graduation 2.jpg", alt: "Yoga graduation group photo 1" },
              { src: "/home/Graduation 3.png", alt: "Yoga graduation group photo 2" },
              { src: "/home/Graduation 4.png", alt: "Yoga graduation group photo 3" },
            ].map((img, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-md">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex justify-center gap-6 flex-wrap">
            <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] font-semibold rounded-md hover:bg-[#117335] hover:text-white transition">
              Join Us Now
            </button>
            <button className="px-6 py-2 border-2 border-[#117335] text-[#117335] font-semibold rounded-md hover:bg-[#117335] hover:text-white transition">
              Chat With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
