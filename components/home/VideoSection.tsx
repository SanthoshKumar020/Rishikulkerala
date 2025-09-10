'use client';

const VideoSection = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <div className="border-[3px] border-[#117335] rounded-md overflow-hidden shadow-lg">
          <video
            controls
            preload="metadata"
            className="w-full h-auto aspect-video"
            title="Introduction to Rishikesh Yogkulam"
            aria-label="Promotional video for yoga teacher training"
            poster="/300/3bs1.MOV" // Optional: Add a poster image
          >
            <source src="/hmvcp.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
