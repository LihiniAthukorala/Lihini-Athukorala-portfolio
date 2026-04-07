import { Code, Wrench, BookOpen, Database } from 'lucide-react';

const Skills = () => {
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
    <section id="skills" className="py-20 bg-slate-900/50 backdrop-blur-sm relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills & Technologies</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="relative">
              <div className="flex items-center justify-center mb-8 gap-3">
                {category.icon}
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex overflow-hidden group">
                <div className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-8 py-4">
                  {category.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center gap-2 group/skill px-8"
                    >
                      <span className="text-4xl transform transition-transform duration-300 group-hover/skill:scale-110">
                        {skill.icon}
                      </span>
                      <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
                <div aria-hidden="true" className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-8 py-4">
                  {category.skills.map((skill, index) => (
                    <div
                      key={`clone-${index}`}
                      className="flex flex-col items-center justify-center gap-2 group/skill px-8"
                    >
                      <span className="text-4xl transform transition-transform duration-300 group-hover/skill:scale-110">
                        {skill.icon}
                      </span>
                      <span className="text-slate-300 font-medium text-sm whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;