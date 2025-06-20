import React, { useEffect, useState } from 'react';

const AnimatedBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Web development code snippets and symbols
  const codeElements = [
    '<div>', '</div>', '{ }', '()', '=>', 'const', 'let', 'function', 'import', 'export',
    'React', 'useState', 'useEffect', 'className', 'onClick', 'href', 'src', 'alt',
    'flex', 'grid', 'bg-', 'text-', 'hover:', 'transition', 'animation', 'transform'
  ];

  const techSymbols = ['⚛️', '⚡', '🚀', '💻', '🌐', '🔧', '⚙️', '🎨', '📱', '🖥️'];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      
      {/* Animated Grid Pattern - More Visible */}
      <div className="absolute inset-0 opacity-30">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.6) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridMove 20s linear infinite'
        }}></div>
      </div>

      {/* Floating Code Snippets - More Visible */}
      <div className="absolute inset-0">
        {codeElements.map((code, i) => (
          <div
            key={i}
            className="absolute text-sm font-mono text-blue-300 select-none pointer-events-none font-bold"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatCode ${8 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${12 + Math.random() * 10}px`,
              opacity: 0.4 + Math.random() * 0.4,
              textShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
            }}
          >
            {code}
          </div>
        ))}
      </div>

      {/* Floating Tech Symbols - More Visible */}
      <div className="absolute inset-0">
        {techSymbols.map((symbol, i) => (
          <div
            key={i}
            className="absolute text-3xl select-none pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatSymbol ${12 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: 0.3 + Math.random() * 0.4,
              filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.6))',
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      {/* Interactive Particle System - More Visible */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particleFloat ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 6}s`,
              opacity: 0.3 + Math.random() * 0.5,
              filter: 'blur(0.5px)',
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.6)',
            }}
          />
        ))}
      </div>

      {/* Floating Orbs with Tech Colors - More Visible */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-green-500/40 to-blue-500/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-br from-yellow-500/40 to-orange-500/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2.5s' }}></div>

      {/* Mouse-following Glow Effect - More Visible */}
      <div 
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl pointer-events-none transition-transform duration-100 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Animated Circuit Lines - More Visible */}
      <div className="absolute inset-0 opacity-40">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            d="M10,20 Q30,10 50,20 T90,20 M20,40 Q40,30 60,40 T90,40 M10,60 Q30,50 50,60 T90,60 M20,80 Q40,70 60,80 T90,80"
            stroke="url(#circuitGradient)"
            strokeWidth="0.2"
            fill="none"
            className="animate-pulse"
            style={{ animationDuration: '4s' }}
          />
        </svg>
      </div>

      {/* Additional Visible Elements */}
      <div className="absolute inset-0">
        {/* Floating Dots */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`dot-${i}`}
            className="absolute w-3 h-3 bg-yellow-400 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.6,
            }}
          />
        ))}
        
        {/* Moving Lines */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${50 + Math.random() * 100}px`,
              animation: `moveLine ${8 + Math.random() * 6}s linear infinite`,
              animationDelay: `${Math.random() * 4}s`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes floatCode {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.4;
          }
          25% {
            opacity: 0.8;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.6;
          }
          75% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(0px) rotate(360deg);
            opacity: 0.4;
          }
        }

        @keyframes floatSymbol {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) scale(1.2);
            opacity: 0.7;
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-15px) translateX(10px);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-25px) translateX(-5px);
            opacity: 0.5;
          }
          75% {
            transform: translateY(-10px) translateX(15px);
            opacity: 0.7;
          }
        }

        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }

        @keyframes moveLine {
          0% {
            transform: translateX(-100px);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateX(100vw);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;