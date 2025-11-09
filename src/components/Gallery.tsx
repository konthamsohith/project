import { useState } from "react";
import { Play } from "lucide-react";

export default function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Tech Product Launch",
      category: "reels",
      thumbnail: "https://ik.imagekit.io/ji2lkjg53/extropic.png",
      // views: "2.5M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/Extropic_1_1.mp4",
    },
    {
      id: 2,
      title: "Fashion Brand Campaign",
      category: "reels",
      thumbnail:
        "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      // views: "1.8M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/_tools1_1.mp4",
    },
    {
      id: 3,
      title: "AI Avatar Tutorial",
      category: "heygen",
      thumbnail:
        "https://ik.imagekit.io/ji2lkjg53/Premium%20Christmas%20-%20Instagram%20Stories.png",
      // views: "950K",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/honor%20robot_1.mp4",
    },
    {
      id: 4,
      title: "Behind The Scenes",
      category: "reels",
      thumbnail:
        "https://ik.imagekit.io/ji2lkjg53/canva.png",
      // views: "3.2M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/affinity.mp4",
    },
    {
      id: 5,
      title: "Tech Product Launch",
      category: "reels",
      thumbnail: "https://ik.imagekit.io/ji2lkjg53/hatch.png",
      // views: "2.5M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/hatch.mp4",
    },
    {
      id: 6,
      title: "Fashion Brand Campaign",
      category: "shorts",
      thumbnail:
        "https://ik.imagekit.io/ji2lkjg53/nvidia.jpg",
      // views: "1.8M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/Nvidia_1.mp4",
    },
    {
      id: 7,
      title: "AI Avatar Tutorial",
      category: "heygen",
      thumbnail:
        "https://ik.imagekit.io/ji2lkjg53/_Hope%20Falling%20Like%20Rain%20%20(1).png",
      // views: "950K",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/Neo%20(1).mp4",
    },
    {
      id: 8,
      title: "Behind The Scenes",
      category: "shorts",
      thumbnail:
        "https://ik.imagekit.io/ji2lkjg53/Generated%20Image%20November%2007,%202025%20-%208_57PM.png",
      // views: "3.2M",
      videoUrl: "https://ik.imagekit.io/ji2lkjg53/Orchids_1.mp4",
    },
  ];

  return (
    <section id="showcase" className="relative py-32 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Content </span>
            <span className="bg-gradient-to-r from-[#00FF88] to-[#10B981] bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-3xl mx-auto">
            Explore our portfolio of viral videos, immersive campaigns, and
            cutting-edge AI content.
          </p>
        </div>

        {/* Video grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#111111] border border-white/8 hover:border-[#00FF88] transition-all duration-300 transform hover:scale-105"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* ✅ Conditional rendering: show video if playing */}
              {playingVideo === project.id ? (
                project.videoUrl.endsWith(".mp4") ? (
                  <video
                    src={project.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <iframe
                    src={`${project.videoUrl}?autoplay=1`}
                    title={project.title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                )
              ) : (
                <>
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        className="w-16 h-16 bg-[#00FF88] rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300"
                        onClick={() => setPlayingVideo(project.id)}
                      >
                        <Play className="text-black" size={24} />
                      </button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#A1A1AA] capitalize">
                          {project.category}
                        </span>
                        <span className="text-sm text-[#00FF88] font-semibold">
                          {/* {project.views} views */}
                        </span>
                      </div>
                    </div>
                  </div>

                  {hoveredIndex === index && (
                    <div className="absolute inset-0 border-2 border-[#00FF88] rounded-2xl pointer-events-none shadow-[0_0_30px_rgba(0,255,136,0.6)]"></div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
