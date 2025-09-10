'use client';

import Image from 'next/image';

export default function OnlineCourseHighlights() {
  return (
    <section className="bg-white py-16 px-4 sm:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Yoga Image */}
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-xl">
          <Image
            src="/home/41.jpg"
            alt="Online Yoga Teacher Training"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-8 text-gray-800">
          {[
            {
              title: '300+ Video Lessons',
              description:
                'Experience the enriching curriculum of our Online Yoga Teacher Training Course with more than 300+ pre-recorded videos for in-detail learning and fulfilling knowledge.',
            },
            {
              title: 'Flexible Duration',
              description:
                'We understand that your schedule gets very busy and tiring in your daily life, thus the best thing about the Online Yoga Teacher Training course is its flexible duration. This course is self-paced and you can complete it within 1 year from the starting date according to your time and schedule.',
            },
            {
              title: '6 Live Classes Every Week',
              description:
                'The live classes for your course are scheduled for 28 days and there are 6 live classes for every week during the training. A regular live class, attentive quizzes and Q&As enable you to enhance your abilities and knowledge.',
            },
            {
              title: 'Comprehensive Manual With Illustrative Photos',
              description:
                'With all the perks and benefits of an online YTTC, you also get our 200+ pages Yoga Manual for detailed instructions and information.',
            },
          ].map((item, index) => (
            <div key={index}>
              <h3 className="text-lg font-bold">
                {item.title}
                <span className="block w-10 h-[2px] bg-[#117335] mt-1"></span>
              </h3>
              <p className="mt-2 text-base leading-relaxed">{item.description}</p>
            </div>
          ))}

          {/* Final point styled distinctly */}
          <div className="pt-2">
            <h3 className="text-lg font-bold text-[#117335]">
              No Mandate To Attend All Live Classes
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Join live sessions as per your convenience—replay access included!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
