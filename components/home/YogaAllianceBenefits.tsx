'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function YogaAllianceBenefits() {
  return (
    <section className="bg-[#fafafa] py-16 px-4 sm:px-6 lg:px-20">
      {/* Section Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
          What’s Included in Our Yoga Modules?
        </h2>
        <p className="text-xl text-gray-700">
          Dive into a 24-day journey of transformation with our in-depth residential teacher training curriculum.
        </p>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
        {/* Module 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-[#117335] mb-2">
            🧘‍♂️ Module 1 – Techniques & Practices (75 Hours)
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li>Practice of 70+ asanas with alignment and correction techniques</li>
            <li>Systematic sequencing of Pranayama (breathing practices)</li>
            <li>Meditation techniques based on traditional lineage</li>
            <li>Introduction to Yoga Nidra, conscious rest and dream stages</li>
          </ul>
        </div>

        {/* Module 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-[#117335] mb-2">
            🧬 Module 2 – Anatomy & Physiology (30 Hours)
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li>Understanding joints, limitations, and safe movement principles</li>
            <li>Major muscles involved in yoga and their roles</li>
            <li>System integration: respiratory, nervous & endocrine systems</li>
            <li>Biomechanics of joint movement & contraindications</li>
          </ul>
        </div>

        {/* Module 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-[#117335] mb-2">
            📚 Module 3 – Yoga Humanities & Ethics (30 Hours)
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li>Study of yoga’s origins and historical development</li>
            <li>Connection between asana, pranayama & meditation</li>
            <li>Self-inquiry and philosophy in daily life</li>
            <li>Introduction to Patanjali’s Yoga Sutras</li>
          </ul>
        </div>

        {/* Module 4 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-[#117335] mb-2">
            🎓 Module 4 – Professional Development & Teaching (50 Hours)
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-2">
            <li>Lesson planning and effective teaching methodology</li>
            <li>Ethics, responsibility, and scope of a yoga teacher</li>
            <li>Professional marketing and promotion tips</li>
            <li>Hands-on practice teaching for real-time growth</li>
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-8">
        <Link href="/curriculum">
          <button className="px-6 py-3 bg-[#117335] text-white font-semibold rounded hover:bg-[#0d5a29] transition">
            Explore Full Curriculum
          </button>
        </Link>
      </div>
    </section>
  );
}
