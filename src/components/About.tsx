import { Brain, Zap, Sparkles, Video as VideoIcon } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Driven Storytelling',
      description: 'Leverage cutting-edge AI to craft narratives that resonate and convert.',
    },
    {
      icon: VideoIcon,
      title: 'Multi-Format Mastery',
      description: 'From TikTok reels to YouTube documentaries, we master every platform.',
    },
    {
      icon: Zap,
      title: 'Rapid Production',
      description: 'Lightning-fast turnaround without compromising on quality or creativity.',
    },
    {
      icon: Sparkles,
      title: 'Avatar Integration',
      description: 'Seamlessly integrate Heygen avatars and AI voices for unique content.',
    },
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Where </span>
            <span className="bg-gradient-to-r from-[#00FF88] to-[#10B981] bg-clip-text text-transparent">
              Technology Meets Creativity
            </span>
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-3xl mx-auto">
            We're not just video creators—we're digital storytellers pushing the boundaries
            of what's possible with AI-powered media production.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-[#111111] rounded-2xl border border-white/8 hover:border-[#00FF88]/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#00FF88]/20"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00FF88]/20 to-[#10B981]/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="text-[#00FF88]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-[#A1A1AA] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Main content with embedded video */}
        <div className="bg-[#111111] rounded-3xl border border-white/8 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left text */}
            <div className="p-12 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                The Creative Process,
                <span className="text-[#00FF88]"> Reimagined</span>
              </h3>
              <p className="text-[#A1A1AA] mb-6 leading-relaxed">
                Our workflow combines human creativity with AI precision. Every project begins
                with understanding your vision, then our advanced tools bring it to life with
                stunning visuals, dynamic animations, and compelling narratives.
              </p>
              <p className="text-[#A1A1AA] leading-relaxed">
                Whether you need attention-grabbing social media content or polished commercial
                campaigns, we deliver results that exceed expectations.
              </p>
            </div>

            {/* ✅ Replaced green animation with playable video */}
            <div className="relative min-h-[400px] bg-black flex items-center justify-center">
              <video
                src="https://ik.imagekit.io/ji2lkjg53/_scene_id_1_202510301305%20(1).mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
