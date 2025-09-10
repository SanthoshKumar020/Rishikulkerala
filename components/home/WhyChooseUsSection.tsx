'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function WhyChooseUsSection() {
  return (
    <section className="bg-[#f6f6f6] pt-20 pb-20 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center">
          <p className="text-[#117335] font-semibold text-lg mb-2">Why Choose Rishikul Yogshala Kerala?</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            What Makes Your Journey With Us Truly Special?
          </h2>
          <div className="mt-2 flex justify-center">
            <Image src="/decorativeline.png" alt="decorative divider" width={150} height={20} />
          </div>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg mb-10">
            Greetings, Yoga Seekers! <br />
            At <strong>Rishikul Yogshala Kerala</strong>, we stand apart through our unwavering commitment to authentic teachings,
            spiritual depth, and holistic healing. Set amidst Kerala’s calm backwaters and coconut groves, our school is more than a destination — 
            it’s a soulful experience rooted in traditional wisdom and modern transformation.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <Image
              src="/home/Certifcate holder.jpg"
              alt="Yoga teacher holding certificate at Rishikul Yogshala Kerala"
              width={500}
              height={600}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>

          {/* List */}
          <ul className="space-y-6 text-gray-800 text-base leading-relaxed list-none">
            {[
              "Traditional Yet Evolving Faculty: Learn from highly experienced and devoted teachers who live what they teach. Our mentors bring decades of experience in Hatha, Ashtanga, pranayama, and yogic philosophy.",
              "Authenticity in Every Practice: We stay true to the ancient teachings of yoga and Ayurveda, infused with daily rituals, mindful living, and community-centered practices.",
              "Courses for All Levels: From beginner to advanced, we offer 100, 200 and 300 Hour Yoga TTCs — each designed to support your unique path with depth and clarity.",
              "Integrated Holistic Approach: Our curriculum balances asana, pranayama, meditation, philosophy, and Ayurveda, helping you grow physically, mentally, and spiritually.",
              "Peaceful Coastal Location: Set in the tranquil shores of Varkala, Kerala, our school offers a sacred atmosphere — just minutes from the beach, temples, and Ayurvedic wellness hubs.",
              "Smaller Batches, Deeper Learning: We limit class sizes to 15–20 students per group to ensure personalized attention and meaningful connections.",
               "Integrated Holistic Approach: Our curriculum balances asana, pranayama, meditation, philosophy, and Ayurveda, helping you grow physically, mentally, and spiritually.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-[#117335] text-lg">🙏</span>
                <p className="text-gray-800">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-700 mb-4">
            Ready to experience yoga as a lifestyle and a path to transformation?
            Join Rishikul Yogshala Kerala and begin your journey in one of the most serene yoga destinations in India.
          </p>
          <Link href="/curriculum">
            <button className="border-2 border-[#117335] text-[#117335] font-semibold px-6 py-2 rounded hover:bg-[#117335] hover:text-white transition">
              Explore Courses
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
