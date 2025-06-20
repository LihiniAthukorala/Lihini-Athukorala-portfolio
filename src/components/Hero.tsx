import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Code, Sparkles, Zap } from 'lucide-react';
import TypingAnimation from './TypingAnimation';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Web development code snippets and symbols for Hero
  const heroCodeElements = [
    'React', 'TypeScript', 'Node.js', 'Python', 'Java', 'Kotlin', 'MongoDB', 'Firebase',
    'useState', 'useEffect', 'async', 'await', 'const', 'function', 'return', 'export'
  ];

  const heroTechSymbols = ['⚛️', '⚡', '🚀', '💻', '🌐', '🔧', '⚙️', '🎨'];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced Background with Animations */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          animation: 'heroGridMove 30s linear infinite'
        }}></div>
      </div>

      {/* Floating Code Snippets for Hero */}
      <div className="absolute inset-0">
        {heroCodeElements.map((code, i) => (
          <div
            key={i}
            className="absolute text-xs font-mono text-blue-300 select-none pointer-events-none font-bold blur-[1px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `heroFloatCode ${15 + Math.random() * 20}s linear infinite`,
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

      {/* Floating Tech Symbols for Hero */}
      <div className="absolute inset-0">
        {heroTechSymbols.map((symbol, i) => (
          <div
            key={i}
            className="absolute text-2xl select-none pointer-events-none blur-[1.5px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `heroFloatSymbol ${20 + Math.random() * 15}s ease-in-out infinite`,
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

      {/* Hero-specific Particle System */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-r from-blue-400/40 via-purple-500/40 to-pink-500/40 rounded-full blur-[1.5px]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `heroParticleFloat ${12 + Math.random() * 15}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.2 + Math.random() * 0.2,
              filter: 'blur(1.5px)',
              boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)',
              zIndex: 1,
            }}
          />
        ))}
      </div>

      {/* Hero-specific Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-green-500/15 to-blue-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>

      {/* Mouse-following Glow Effect for Hero */}
      <div 
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none transition-transform duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
        }}
      />

      {/* Hero-specific Floating Dots */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={`hero-dot-${i}`}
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
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <br></br>
              <br></br>
              <span className="block text-white mb-2">Hi, I'm</span>
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                <TypingAnimation 
                  text="Lihini Athukorala" 
                  speed={150}
                  className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                />
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
              <TypingAnimation 
                text="Full-Stack Developer & UI/UX Designer" 
                speed={80}
                className="text-slate-300"
              />
            </p>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              I create innovative, scalable, and user-centered digital solutions. 
              Passionate about clean code, modern technologies, and building impactful applications.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a
              href="#projects"
              className="group px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Code className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>View My Work</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a
              href="#contact"
              className="group px-8 py-3 border-2 border-slate-600 text-slate-300 rounded-full font-medium hover:border-slate-400 hover:text-white transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span>Get In Touch</span>
              </span>
            </a>
          </div>

          <div className="flex items-center justify-center space-x-6 mb-12">
            <a
              href="https://github.com/LihiniAthukorala"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/lihini-athukorala-759803347"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:lihini0511@gmail.com"
              className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/25"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="animate-bounce">
            <a href="#about" className="group">
              <div className="relative">
                <ArrowDown size={32} className="text-slate-400 group-hover:text-white transition-colors duration-300" />
                <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Hero-specific CSS Animations */}
      <style>{`
        @keyframes heroFloatCode {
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

        @keyframes heroFloatSymbol {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translateY(-25px) scale(1.2);
            opacity: 0.25;
          }
        }

        @keyframes heroParticleFloat {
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

        @keyframes heroGridMove {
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

export default Hero;