'use client';

const CourseOverview = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-[#117335] text-lg font-semibold mb-2">
            Choose Your Yoga Path
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Certified Yoga Teacher Training in Kerala, India
          </h2>
          <div className="flex justify-center mt-4">
            <div className="w-24 border-t-2 border-gray-300 mr-2"></div>
            <div className="w-4 h-1 rounded-full bg-gray-500"></div>
            <div className="w-24 border-t-2 border-gray-300 ml-2"></div>
          </div>
        </div>

        {/* Intro Paragraphs */}
        <div className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto mb-10">
          <p className="mb-6">
            <strong>Rishikul Yogshala Kerala</strong> welcomes seekers from all walks of life to experience authentic yoga teacher training in the serene embrace of Kerala’s coastal beauty. Whether you&lsquo;re just starting or looking to deepen your yogic journey, our programs are thoughtfully designed to offer inner growth, healing, and spiritual expansion through the timeless teachings of yoga and Ayurveda.
          </p>

          <p className="mb-6">
            All of our courses are <strong>Yoga Alliance USA</strong> certified, making your qualification globally recognized and professionally respected.
          </p>

          <p className="mb-4 font-semibold text-[#117335]">🌿 Available Yoga Courses in Kerala:</p>
          <ul className="space-y-5">
            <li className="flex items-start">
              <span className="text-[#117335] text-lg font-bold mr-2">✦</span>
              <span><strong>100 Hour Yoga Training</strong> – A perfect introduction to the fundamentals of yoga, ideal for personal growth and self-practice.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#117335] text-lg font-bold mr-2">✦</span>
              <span><strong>200 Hour Yoga Teacher Training</strong> – The foundational course for aspiring yoga teachers, combining theory, practice, and spiritual immersion.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#117335] text-lg font-bold mr-2">✦</span>
              <span><strong>300 Hour Yoga Teacher Training</strong> – An advanced-level course designed for students who have completed the 200-hour TTC and are ready to explore deeper practices.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#117335] text-lg font-bold mr-2">✦</span>
              <span><strong>500 Hour Yoga Teacher Training</strong> – A comprehensive and integrated course that merges both foundational and advanced studies for serious practitioners and future master teachers.</span>
            </li>
          </ul>
        </div>

        {/* Environment & Final Notes */}
        <div className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
          <p className="mb-6">
            Set amidst Kerala’s peaceful backwaters, swaying palms, and Ayurvedic heritage, our campus provides the perfect environment to disconnect from the noise and reconnect with your true self. Each course combines traditional Hatha and Ashtanga yoga, pranayama, meditation, yogic philosophy, and Ayurveda, creating a complete and transformative yogic experience.
          </p>

          <p className="mb-6">
            At <strong>Rishikul Yogshala Kerala</strong>, you don’t just learn yoga — you live it.
          </p>

          <p>
            Begin your spiritual journey with us and return home transformed, ready to guide others on the path of yoga.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;
