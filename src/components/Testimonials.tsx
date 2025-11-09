import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Director',
      company: 'TechFlow Inc',
      content:
        'The quality and creativity exceeded all expectations. Our campaign reached 5M+ views in the first week. Absolutely phenomenal work!',
      rating: 5,
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Founder & CEO',
      company: 'StartupHub',
      content:
        'Working with this team transformed our brand presence. The AI-powered content they created was both innovative and authentic.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    },
    {
      name: 'Emily Watson',
      role: 'Creative Director',
      company: 'Brand Studio',
      content:
        'From concept to delivery, every step was seamless. The Heygen avatar integration was particularly impressive and engaging.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-32 px-6 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Trusted By </span>
            <span className="bg-gradient-to-r from-[#00FF88] to-[#10B981] bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-3xl mx-auto">
            Don't just take our word for it—hear from the brands we've helped transform.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-[#0A0A0A] rounded-3xl border border-white/8 p-8 md:p-12 overflow-hidden">
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === activeIndex
                      ? 'opacity-100 transform translate-x-0'
                      : 'opacity-0 absolute inset-0 transform translate-x-full'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#00FF88]"
                    />
                    <div>
                      <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                      <p className="text-[#A1A1AA]">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-[#00FF88] fill-[#00FF88]" size={20} />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-[#F5F5F5] leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'w-8 bg-[#00FF88]'
                        : 'bg-[#A1A1AA] hover:bg-[#00FF88]/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2 bg-[#111111] border border-white/8 rounded-full hover:border-[#00FF88] hover:text-[#00FF88] transition-all duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 bg-[#111111] border border-white/8 rounded-full hover:border-[#00FF88] hover:text-[#00FF88] transition-all duration-300"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
