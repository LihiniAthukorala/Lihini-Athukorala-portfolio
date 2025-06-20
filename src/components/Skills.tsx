import React, { useState, useEffect, useRef } from 'react';
import { fetchGitHubRepos, fetchRepoLanguages, aggregateLanguages, getTopLanguages } from '../services/githubApi';
import { Loader2, Code, Wrench, BookOpen, Database } from 'lucide-react';

const Skills = () => {
  const [languages, setLanguages] = useState<{ name: string; percentage: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [animateBars, setAnimateBars] = useState(false);
  const skillsRef = useRef<HTMLElement>(null);

  // Programming Languages
  const programmingLanguages = [
    { name: 'Python', level: 90, icon: '🐍' },
    { name: 'Java', level: 85, icon: '☕' },
    { name: 'C', level: 80, icon: '🔷' },
    { name: 'R', level: 75, icon: '📊' },
    { name: 'Kotlin', level: 80, icon: '🟦' },
    { name: 'C#', level: 85, icon: '#' },
    { name: 'C++', level: 75, icon: '➕' },
    { name: 'JavaScript', level: 95, icon: '⚡' },
    { name: 'HTML', level: 90, icon: '🌐' },
    { name: 'CSS', level: 85, icon: '⚙️' },
    { name: 'PHP', level: 80, icon: '⚡' },
  ];

  // Tools & IDEs
  const toolsAndIDEs = [
    { name: 'GitHub', level: 95, icon: '🐙' },
    { name: 'VS Code', level: 95, icon: '💻' },
    { name: 'Eclipse', level: 80, icon: '🌐' },
    { name: 'Android Studio', level: 85, icon: '🤖' },
    { name: 'Visual Studio', level: 80, icon: '🪟' },
    { name: 'Figma', level: 85, icon: '🎨' },
    { name: 'IntelliJ IDEA', level: 80, icon: '🧠' },
    { name: 'IDLE Python', level: 75, icon: '🐍' },
  ];

  // Web Development Frameworks & Libraries
  const frameworksAndLibraries = [
    { name: 'React.js', level: 90, icon: '⚛️' },
    { name: 'Node.js', level: 85, icon: '🟢' },
    { name: 'Spring Boot', level: 80, icon: '🍃' },
    { name: 'Bootstrap', level: 85, icon: '🎨' },
    { name: 'Firebase', level: 80, icon: '🔥' },
    { name: 'WordPress', level: 75, icon: '📝' },
  ];

  // Databases
  const databases = [
    { name: 'XAMPP', level: 80, icon: '🐘' },
    { name: 'MySQL Workbench', level: 85, icon: '🗄️' },
    { name: 'MongoDB', level: 80, icon: '🍃' },
    { name: 'SQL Server', level: 75, icon: '🗄️' },
  ];

  useEffect(() => {
    const fetchLanguagesData = async () => {
      try {
        setLoading(true);
        const repos = await fetchGitHubRepos();
        
        const languagesPromises = repos.map(repo => fetchRepoLanguages(repo.languages_url));
        const reposLanguages = await Promise.all(languagesPromises);
        
        const aggregated = aggregateLanguages(reposLanguages);
        const topLanguages = getTopLanguages(aggregated, 8);
        
        setLanguages(topLanguages);
      } catch (error) {
        console.error('Error fetching languages:', error);
        // Fallback data
        setLanguages([
          { name: 'JavaScript', percentage: 35 },
          { name: 'TypeScript', percentage: 25 },
          { name: 'Python', percentage: 20 },
          { name: 'Java', percentage: 15 },
          { name: 'CSS', percentage: 5 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchLanguagesData();
  }, []);

  // Intersection Observer for progress bar animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimateBars(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="w-8 h-8 text-blue-400" />,
      skills: programmingLanguages,
      isLoading: false,
    },
    {
      title: 'Tools & IDEs',
      icon: <Wrench className="w-8 h-8 text-green-400" />,
      skills: toolsAndIDEs,
      isLoading: false,
    },
    {
      title: 'Web Development Frameworks & Libraries',
      icon: <BookOpen className="w-8 h-8 text-orange-400" />,
      skills: frameworksAndLibraries,
      isLoading: false,
    },
    {
      title: 'Databases',
      icon: <Database className="w-8 h-8 text-purple-400" />,
      skills: databases,
      isLoading: false,
    },
  ];

  return (
    <section id="skills" ref={skillsRef} className="py-20 bg-slate-900/50 backdrop-blur-sm relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Technologies</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I work with, dynamically updated from my GitHub repositories
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 hover:bg-slate-700/80 transition-all duration-300 border border-slate-700/50"
            >
              <div className="flex items-center justify-center mb-6">
                {category.icon}
                <h3 className="text-2xl font-bold text-white ml-3">{category.title}</h3>
              </div>
              
              {category.isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                  <span className="ml-2 text-slate-400">Loading from GitHub...</span>
                </div>
              ) : (
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{skill.icon}</span>
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                        </div>
                        <span className="text-slate-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div
                          className={`bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out ${
                            animateBars ? 'w-full' : 'w-0'
                          }`}
                          style={{ 
                            width: animateBars ? `${skill.level}%` : '0%',
                            transitionDelay: `${skillIndex * 100}ms`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;