'use client';

export default function ResidentialCourseInfo() {
  return (
    <section
      aria-labelledby="residential-course-heading"
      className="bg-[#f9f9f9] py-14 px-4 sm:px-6 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading Section */}
        <header className="text-center mb-12">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#117335]">
            Traditional In-Person Yoga Training
          </h2>
          <h1
            id="residential-course-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2"
          >
            Residential Yoga Teacher Training in Kerala
          </h1>
          {/* Decorative Divider */}
          <div className="mt-4 flex justify-center">
            <span className="inline-block w-20 border-t-2 border-gray-500 relative">
              <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-xl">
                ❧
              </span>
            </span>
          </div>
        </header>

        {/* Text Content */}
        <div className="space-y-6 text-gray-700 text-base sm:text-lg leading-relaxed">
          <p>
            Our <span className="text-[#117335] font-medium">residential yoga teacher training</span> is designed for
            those who seek deep immersion in yogic learning, self-discovery, and spiritual growth — away from digital distractions.
          </p>

          <p>
            Set in the serene coastal town of Varkala, Kerala, this program offers a calm, focused environment where you live,
            learn, and grow within a community of like-minded seekers under the direct guidance of our experienced teachers.
          </p>

          <p>
            Over the course of <strong>24 days</strong>, you’ll experience daily classes in asana, pranayama, meditation, philosophy,
            and anatomy — balanced with sattvic meals, nature walks, mantra chanting, and workshops that enrich your lifestyle.
          </p>

          <p>
            Upon successful completion, you’ll be awarded a <strong>Yoga Alliance USA certified 200-Hour certificate</strong>,
            which qualifies you to teach yoga internationally with confidence and integrity.
          </p>

          <p>
            This program is ideal for aspiring teachers, dedicated practitioners, and spiritual seekers who value
            authentic learning, community connection, and personal transformation through in-person training.
          </p>

          <p>
            Join us to experience yoga the way it has been traditionally passed down — through presence, energy, and
            lived experience.
          </p>
        </div>
      </div>
    </section>
  );
}
