import React from 'react';
import { Code, Palette, Zap, Github } from 'lucide-react';

const About = () => {
  const githubUsername = 'LihiniAthukorala';
  const githubProfileImage = `https://github.com/${githubUsername}.png?size=400`;

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Passionate developer with a keen eye for design and a love for creating exceptional user experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-8">
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                As a passionate Full-Stack Developer and Software Engineer, I specialize in creating modern, 
                scalable applications that solve real-world problems. I love working with cutting-edge 
                technologies and am always eager to learn and implement the latest industry best practices.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, and continuously expanding my knowledge in software development.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors duration-300">
                <Code className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <h3 className="text-white font-medium mb-2">Clean Code</h3>
                <p className="text-slate-400 text-sm">Writing maintainable, scalable code</p>
              </div>
              <div className="text-center p-6 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors duration-300">
                <Palette className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h3 className="text-white font-medium mb-2">Design</h3>
                <p className="text-slate-400 text-sm">Creating beautiful user interfaces</p>
              </div>
              <div className="text-center p-6 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors duration-300">
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="text-white font-medium mb-2">Performance</h3>
                <p className="text-slate-400 text-sm">Optimizing for speed and efficiency</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src={githubProfileImage}
                alt="Lihini Athukorala - GitHub Profile"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl border-4 border-slate-700/50"
                onError={(e) => {
                  // Fallback to a gradient background with initials if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `
                    <div class="w-full max-w-md mx-auto h-96 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl border-4 border-slate-700/50 flex items-center justify-center">
                      <div class="text-center text-white">
                        <div class="text-6xl mb-4 font-bold">LA</div>
                        <div class="text-xl opacity-80">Lihini Athukorala</div>
                        <div class="mt-4">
                          <a href="https://github.com/${githubUsername}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-200">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span>View Profile</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  `;
                }}
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-xl"></div>
              
              {/* GitHub Profile Link */}
              <div className="text-center mt-4">
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <Github size={20} />
                  <span className="text-sm">View GitHub Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;