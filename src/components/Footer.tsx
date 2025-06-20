import React from 'react';
import { Heart, Github, Linkedin, Mail, Code, Coffee, Sparkles } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/90 backdrop-blur-sm border-t border-slate-800/50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-3">
              Lihini Athukorala
            </h3>
            <p className="text-slate-400 mb-4 leading-relaxed">
              Full-Stack Developer & Software Engineer passionate about creating innovative digital solutions
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-2 text-slate-500">
              <Code size={16} />
              <span className="text-sm">Building the future, one line at a time</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-white font-semibold mb-4 flex items-center justify-center space-x-2">
              <Sparkles size={18} className="text-blue-400" />
              <span>Quick Links</span>
            </h4>
            <div className="space-y-2">
              <a href="#home" className="block text-slate-400 hover:text-white transition-colors duration-200">Home</a>
              <a href="#about" className="block text-slate-400 hover:text-white transition-colors duration-200">About</a>
              <a href="#skills" className="block text-slate-400 hover:text-white transition-colors duration-200">Skills</a>
              <a href="#projects" className="block text-slate-400 hover:text-white transition-colors duration-200">Projects</a>
              <a href="#contact" className="block text-slate-400 hover:text-white transition-colors duration-200">Contact</a>
            </div>
          </div>

          {/* Connect Section */}
          <div className="text-center md:text-right">
            <h4 className="text-white font-semibold mb-4 flex items-center justify-center md:justify-end space-x-2">
              <Coffee size={18} className="text-purple-400" />
              <span>Let's Connect</span>
            </h4>
            <div className="flex items-center justify-center md:justify-end space-x-4 mb-4">
              <a
                href="https://github.com/LihiniAthukorala"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Github size={20} className="text-slate-400 group-hover:text-white" />
              </a>
              <a
                href="https://www.linkedin.com/in/lihini-athukorala-759803347"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={20} className="text-slate-400 group-hover:text-white" />
              </a>
              <a
                href="mailto:lihini0511@gmail.com"
                className="group p-3 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110"
              >
                <Mail size={20} className="text-slate-400 group-hover:text-white" />
              </a>
            </div>
            <p className="text-slate-500 text-sm">
              Available for freelance work<br />
              <span className="text-slate-400">lihini0511@gmail.com</span>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-slate-400">
              <span>© {currentYear} Lihini Athukorala.</span>
              <span>All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-2 text-slate-400">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 fill-current animate-pulse" />
              <span>and lots of</span>
              <Coffee size={16} className="text-amber-500" />
            </div>
          </div>
          
          {/* Tech Stack */}
          <div className="mt-4 text-center">
            <p className="text-slate-500 text-sm">
              Built with React, TypeScript, Tailwind CSS & GitHub API
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;