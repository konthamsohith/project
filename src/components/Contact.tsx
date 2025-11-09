import { useState, useRef } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });
  const formRef = useRef<HTMLFormElement>(null);

  // OPTIONAL: one-time init (not required if you pass publicKey to send/sendForm)
  // emailjs.init({ publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, msg: '' });
    setLoading(true);

    // Sanity check your envs in dev only
    if (import.meta.env.DEV) {
      console.log('EmailJS ENV', {
        service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.slice(0, 6) + '…',
      });
    }

    try {
      // sendForm uses input/textarea "name" attributes
      const res = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current as HTMLFormElement,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      if (import.meta.env.DEV) console.log('EmailJS OK:', res);

      setStatus({ type: 'success', msg: 'Thanks! Your message has been sent.' });
      setFormData({ name: '', email: '', message: '' });
      formRef.current?.reset();
    } catch (err: any) {
      // Surface the real reason:
      const details =
        err?.text || err?.message || (typeof err === 'string' ? err : JSON.stringify(err));
      console.error('EmailJS ERROR:', err);
      setStatus({ type: 'error', msg: `Oops, something went wrong. ${details}` });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="relative py-32 px-6 bg-[#0A0A0A]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#00FF88]/10 to-[#10B981]/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#00FF88] to-[#10B981] bg-clip-text text-transparent">
              Let's Build Something Great
            </span>
          </h2>
          <p className="text-lg text-[#A1A1AA] max-w-3xl mx-auto">
            Ready to elevate your brand with stunning video content? Let's start a conversation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#F5F5F5] mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111111] border border-white/8 rounded-xl text-white placeholder-[#A1A1AA] focus:outline-none focus:border-[#00FF88] transition-colors duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#F5F5F5] mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111111] border border-white/8 rounded-xl text-white placeholder-[#A1A1AA] focus:outline-none focus:border-[#00FF88] transition-colors duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#F5F5F5] mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/8 rounded-xl text-white placeholder-[#A1A1AA] focus:outline-none focus:border-[#00FF88] transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full px-8 py-4 bg-gradient-to-r from-[#00FF88] to-[#10B981] text-black font-bold rounded-xl transition-all duration-300 transform flex items-center justify-center gap-2
                  ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-2xl hover:shadow-[#00FF88]/50 hover:scale-105'}`}
              >
                <Send size={20} />
                {loading ? 'Sending...' : 'Send Message'}
              </button>

              {status.type && (
                <div className={`text-sm mt-2 ${status.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {status.msg}
                </div>
              )}
            </form>
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-[#111111] rounded-2xl border border-white/8">
              <div className="flex items-start gap-4 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00FF88]/20 to-[#10B981]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#00FF88]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                  <a href="mailto:nithishnaidu.ai@gmail.com" className="text-[#A1A1AA] hover:text-[#00FF88]">
                    nithishnaidu.ai@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="p-8 bg-[#111111] rounded-2xl border border-white/8">
              <div className="flex items-start gap-4 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#00FF88]/20 to-[#10B981]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#00FF88]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Contact Number</h3>
                  <a href="tel:+918074914825" className="text-[#A1A1AA] hover:text-[#00FF88]">
                    +91 8074914825
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>      

      <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-12 border-t border-white/8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-bold">
            <span className="text-[#00FF88]">NITHISH</span><span className="text-white">AI</span>
          </div>
          <p className="text-[#A1A1AA] text-center md:text-left">© 2025 Nithish Ai Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="text-[#A1A1AA] hover:text-[#00FF88] transition-colors duration-300">Privacy</a>
            <a className="text-[#A1A1AA] hover:text-[#00FF88] transition-colors duration-300">Terms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
