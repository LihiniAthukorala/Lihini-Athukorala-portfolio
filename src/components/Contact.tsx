import React, { useState, useEffect } from 'react';
import { Send, MapPin, Phone, Mail, MessageCircle, Heart, Star } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  // Contact-specific code snippets and symbols
  const contactCodeElements = [
    'Contact', 'Message', 'Email', 'Phone', 'Location', 'Form', 'Submit', 'Send',
    'getInTouch', 'sendMessage', 'contactForm', 'reachOut', 'collaborate', 'connect'
  ];

  const contactTechSymbols = ['💌', '📧', '📱', '📍', '🤝', '💬', '✨', '🌟'];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Enhanced Background with Subtle Animations */}
      <div className="absolute inset-0 bg-slate-900"></div>
      
      {/* Subtle Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          animation: 'contactGridMove 30s linear infinite'
        }}></div>
      </div>

      {/* Subtle Floating Code Snippets for Contact */}
      <div className="absolute inset-0">
        {contactCodeElements.map((code, i) => (
          <div
            key={i}
            className="absolute text-xs font-mono text-blue-300 select-none pointer-events-none font-bold blur-[1px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `contactFloatCode ${15 + Math.random() * 20}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`,
              fontSize: `${10 + Math.random() * 8}px`,
              opacity: 0.15 + Math.random() * 0.2,
              textShadow: '0 0 8px rgba(59, 130, 246, 0.6)',
              zIndex: 1,
            }}
          >
            {code}
          </div>
        ))}
      </div>

      {/* Subtle Floating Tech Symbols for Contact */}
      <div className="absolute inset-0">
        {contactTechSymbols.map((symbol, i) => (
          <div
            key={i}
            className="absolute text-2xl select-none pointer-events-none blur-[1.5px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `contactFloatSymbol ${20 + Math.random() * 15}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.1 + Math.random() * 0.15,
              filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.4))',
              zIndex: 1,
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      {/* Subtle Particle System for Contact */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-r from-blue-400/40 via-purple-500/40 to-pink-500/40 rounded-full blur-[1.5px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `contactParticleFloat ${12 + Math.random() * 15}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.2 + Math.random() * 0.2,
              filter: 'blur(1.5px)',
              boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)',
              zIndex: 1,
            }}
          />
        ))}
      </div>

      {/* Subtle Floating Orbs for Contact */}
      <div className="absolute top-1/5 left-1/5 w-64 h-64 bg-gradient-to-br from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/5 right-1/5 w-72 h-72 bg-gradient-to-br from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>

      {/* Subtle Mouse-following Glow Effect for Contact */}
      <div 
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
        }}
      />

      {/* Subtle Floating Dots for Contact */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={`contact-dot-${i}`}
            className="absolute w-3 h-3 bg-yellow-400/30 rounded-full animate-ping blur-[1px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: 0.3,
              zIndex: 1,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Let's start a conversation</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              I'm always interested in new opportunities, whether it's a full-time role, 
              freelance project, or just a chat about technology and design.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Email</h4>
                  <p className="text-slate-400">lihini0511@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Phone</h4>
                  <p className="text-slate-400">+94 71 387 3172</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Location</h4>
                  <p className="text-slate-400">Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-slate-300 font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-slate-300 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-slate-300 font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                  placeholder="What's this about?"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-slate-300 font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200 resize-none"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Contact-specific CSS Animations */}
      <style>{`
        @keyframes contactFloatCode {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.15;
          }
          25% {
            opacity: 0.35;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.25;
          }
          75% {
            opacity: 0.35;
          }
          100% {
            transform: translateY(0px) rotate(360deg);
            opacity: 0.15;
          }
        }

        @keyframes contactFloatSymbol {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translateY(-25px) scale(1.2);
            opacity: 0.25;
          }
        }

        @keyframes contactParticleFloat {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-15px) translateX(10px);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-20px) translateX(-5px);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-10px) translateX(15px);
            opacity: 0.4;
          }
        }

        @keyframes contactGridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(100px, 100px);
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;