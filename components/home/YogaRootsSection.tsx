'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function YogaRootsSection() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Image */}
        <div className="w-full h-full">
          <div className="relative w-full h-[450px] md:h-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/home/ayurveda.jpg" // Ensure this image exists in /public/home/
              alt="Kerala Yoga Retreat"
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        </div>

        {/* Right Text Content */}
        <div className="flex flex-col gap-8 text-gray-800 text-base sm:text-lg leading-relaxed">
          {/* Block 1 */}
          <div className="flex items-start gap-3">
            <span className="text-[#117335] text-xl">🌴</span>
            <p>
              <strong>Cradle of Ayurveda & Wellness:</strong> Kerala, known as “God’s Own Country,” is globally renowned
              for its Ayurvedic healing systems and serene landscapes. Its rich heritage of wellness and holistic living
              blends naturally with traditional yoga practices.
            </p>
          </div>

          {/* Block 2 */}
          <div className="flex items-start gap-3">
            <span className="text-[#117335] text-xl">🌴</span>
            <p>
              <strong>Tranquil Yoga Retreats:</strong> From the peaceful backwaters to lush tropical forests,
              Kerala offers the perfect backdrop for deep yoga immersion. Ashrams and wellness centers flourish
              here, guided by experienced yogis and healers.
            </p>
          </div>

          {/* Block 3 */}
          <div className="flex items-start gap-3">
            <span className="text-[#117335] text-xl">🌴</span>
            <p>
              <strong>Global Wellness Destination:</strong> Kerala attracts spiritual seekers from around the world.
              Its unique fusion of yoga, meditation, and Ayurvedic treatments creates a deeply rejuvenating experience
              for body and soul.
            </p>
          </div>

          {/* Block 4 */}
          <div className="flex items-start gap-3">
            <span className="text-[#117335] text-xl">🌴</span>
            <p>
              <strong>Spiritual Harmony:</strong> Rooted in ancient Indian traditions, Kerala’s culture celebrates
              spiritual connection and inner peace. Temples, rituals, and nature all contribute to the sacred ambiance
              ideal for deepening one’s yoga practice.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex justify-center mt-12 gap-6 flex-wrap">
        <Link href="/contact" passHref>
          <button className="px-6 py-3 border border-[#117335] text-[#117335] hover:bg-[#117335] hover:text-white transition rounded-md font-medium text-sm sm:text-base">
            Join Us Now
          </button>
        </Link>

        <Link
          href="https://wa.me/yourwhatsapplink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="px-6 py-3 border border-[#117335] text-[#117335] hover:bg-[#117335] hover:text-white transition rounded-md font-medium text-sm sm:text-base">
            Chat with us
          </button>
        </Link>
      </div>
    </section>
  );
}
