import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection && currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const navItems = [
    { name: 'Home', href: '#home', icon: '🏠', id: 'home' },
    { name: 'About', href: '#about', icon: '👋', id: 'about' },
    { name: 'Skills', href: '#skills', icon: '⚡', id: 'skills' },
    { name: 'Projects', href: '#projects', icon: '🚀', id: 'projects' },
    { name: 'Contact', href: '#contact', icon: '📧', id: 'contact' },
  ];

  const handleNavigation = (href: string, sectionId: string) => {
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = (element as HTMLElement).offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(sectionId);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl shadow-black/20' 
        : 'bg-transparent'
    }`}>
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
      
      <nav className="container mx-auto px-6 py-4 relative">
        <div className="flex items-center justify-between">
          {/* Enhanced Logo */}
          <a 
            href="#home" 
            className="flex items-center space-x-3 group transition-all duration-300 hover:scale-105"
            onClick={() => handleNavigation('#home', 'home')}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl opacity-20 blur group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Lihini
              </span>
              <span className="text-sm text-slate-400 font-medium">Developer</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 text-slate-300 hover:text-white transition-all duration-300 group ${
                  activeSection === item.id ? 'text-white' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={(e) => { e.preventDefault(); handleNavigation(item.href, item.id); }}
              >
                <span className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-100' 
                    : 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100'
                }`}></span>
                <span className="relative flex items-center space-x-2">
                  <span className={`text-sm transition-all duration-300 ${
                    activeSection === item.id ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'
                  }`}>
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </span>
                <span className={`absolute -bottom-1 left-1/2 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'w-3/4 left-1/4' 
                    : 'w-0 group-hover:w-3/4 group-hover:left-1/4'
                }`}></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA and Theme Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />
            <a
              href="#contact"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2 group"
              onClick={(e) => { e.preventDefault(); handleNavigation('#contact', 'contact'); }}
            >
              <Sparkles size={16} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden relative p-2 text-slate-300 hover:text-white transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className={`w-6 h-6 flex flex-col justify-center items-center transition-all duration-300 ${
              isMenuOpen ? 'rotate-180' : ''
            }`}>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
              }`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'
              }`}></span>
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl py-4">
            {/* Mobile Theme Toggle */}
            <div className="px-6 py-3 border-b border-slate-700/50 flex items-center justify-between">
              <span className="text-slate-300 text-sm font-medium">Theme</span>
              <ThemeToggle />
            </div>
            
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-6 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all duration-200 group ${
                  activeSection === item.id ? 'text-white bg-slate-800/50' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation(item.href, item.id);
                }}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className={`text-lg transition-all duration-200 ${
                  activeSection === item.id ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'
                }`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
                <div className={`ml-auto w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-200 ${
                  activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}></div>
              </a>
            ))}
            
            {/* Mobile CTA */}
            <div className="px-6 pt-4 border-t border-slate-700/50">
              <a
                href="#contact"
                className="block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation('#contact', 'contact');
                }}
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;