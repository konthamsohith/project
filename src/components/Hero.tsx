import { Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FF88]/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#10B981]/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] border border-[#00FF88]/30 rounded-full mb-8 animate-fadeIn">
          <Sparkles className="text-[#00FF88]" size={16} />
          <span className="text-sm text-[#A1A1AA]">AI-Powered Video Creation Studio</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-slideUp">
          <span className="text-white">Show, Don't Tell</span>
          <br />
          <span className="bg-gradient-to-r from-[#00FF88] to-[#10B981] bg-clip-text text-transparent">
            Create. Animate. Captivate.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[#A1A1AA] max-w-3xl mx-auto mb-12 animate-slideUp delay-200">
          Transform your ideas into stunning visual stories with cutting-edge AI technology.
          From viral reels to immersive long-form content, we bring your vision to life.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slideUp delay-300">
          <a href="#showcase" className="group px-8 py-4 bg-gradient-to-r from-[#00FF88] to-[#10B981] text-black font-bold rounded-full hover:shadow-2xl hover:shadow-[#00FF88]/50 transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2">
            <Play size={20} className="group-hover:animate-pulse" />
            Watch Reel
          </a>
          <a href="#contact" className="px-8 py-4 bg-transparent border-2 border-[#00FF88] text-[#00FF88] font-bold rounded-full hover:bg-[#00FF88] hover:text-black transition-all duration-300 transform hover:scale-105 inline-flex items-center">
            Work With Me
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { label: 'Videos Created', value: '50+' },
            { label: 'Happy Clients', value: '15+' },
            { label: 'Total Views', value: '50K+' },
            { label: 'AI Powered', value: '100%' },
          ].map((stat, index) => (
            <div
              key={index}
              className="p-6 bg-[#111111] rounded-2xl border border-white/8 hover:border-[#00FF88]/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-3xl md:text-4xl font-bold text-[#00FF88] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#A1A1AA]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
