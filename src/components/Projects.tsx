import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Star, GitFork, Loader2, Calendar, Eye } from 'lucide-react';
import { fetchGitHubRepos, GitHubRepo } from '../services/githubApi';

const Projects = () => {
  const [projects, setProjects] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        console.log('Fetching projects...');
        const repos = await fetchGitHubRepos();
        console.log('Repositories received:', repos);
        console.log('Number of repos:', repos.length);
        
        // Sort repositories based on selected criteria
        const sortedRepos = repos.sort((a, b) => {
          switch (sortBy) {
            case 'stars':
              return b.stargazers_count - a.stargazers_count;
            case 'name':
              return a.name.localeCompare(b.name);
            case 'updated':
            default:
              return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          }
        });
        
        console.log('Sorted repositories:', sortedRepos);
        setProjects(sortedRepos);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [sortBy]);

  const getLanguageColor = (language: string | null) => {
    const colors: { [key: string]: string } = {
      JavaScript: 'bg-yellow-500',
      TypeScript: 'bg-blue-500',
      Python: 'bg-green-500',
      Java: 'bg-red-500',
      'C++': 'bg-purple-500',
      CSS: 'bg-pink-500',
      HTML: 'bg-orange-500',
      React: 'bg-cyan-500',
      Vue: 'bg-emerald-500',
      PHP: 'bg-indigo-500',
      Kotlin: 'bg-purple-600',
      C: 'bg-blue-600',
      R: 'bg-blue-700',
      'C#': 'bg-purple-500',
    };
    return colors[language || ''] || 'bg-gray-500';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatRepoName = (name: string) => {
    return name
      .replace(/-/g, ' ')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Loading all repositories from GitHub...
            </p>
          </div>
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
            <span className="ml-4 text-slate-400 text-xl">Fetching repositories...</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-slate-800/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            All my repositories and projects from GitHub
          </p>
        </div>

        {/* Sorting Controls */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 bg-slate-900/50 rounded-full p-1 border border-slate-700/50">
            <button
              onClick={() => setSortBy('updated')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                sortBy === 'updated'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Recently Updated
            </button>
            <button
              onClick={() => setSortBy('stars')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                sortBy === 'stars'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Most Starred
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                sortBy === 'name'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Alphabetical
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/80 backdrop-blur-sm rounded-2xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 group border border-slate-700/50"
            >
              {/* Repository Image */}
              <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden">
                <img
                  src={`https://opengraph.githubassets.com/1/LihiniAthukorala/${project.name}`}
                  alt={`${project.name} repository preview`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    // Fallback to a gradient background if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.className = 'relative h-48 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center';
                    target.parentElement!.innerHTML = `
                      <div class="text-center text-white">
                        <div class="text-4xl mb-2">${project.name.charAt(0).toUpperCase()}</div>
                        <div class="text-sm opacity-80">${project.language || 'Code'}</div>
                      </div>
                    `;
                  }}
                />
                {/* Language Badge Overlay */}
                {project.language && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-black/70 text-white text-xs rounded-full backdrop-blur-sm">
                      {project.language}
                    </span>
                  </div>
                )}
                {/* GitHub Link Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 text-black px-4 py-2 rounded-lg font-medium hover:bg-white transition-all duration-200 flex items-center space-x-2"
                  >
                    <Github size={16} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-200">
                    {formatRepoName(project.name)}
                  </h3>
                  <div className="flex items-center space-x-2 text-slate-400 text-sm">
                    {project.language && (
                      <div className="flex items-center space-x-1">
                        <div className={`w-3 h-3 rounded-full ${getLanguageColor(project.language)}`}></div>
                        <span>{project.language}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-400 mb-4 leading-relaxed line-clamp-3">
                  {project.description || 'No description available'}
                </p>
                
                {project.topics && project.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.topics.slice(0, 4).map((topic, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700"
                      >
                        {topic}
                      </span>
                    ))}
                    {project.topics.length > 4 && (
                      <span className="px-2 py-1 bg-slate-700 text-slate-400 text-xs rounded-full">
                        +{project.topics.length - 4} more
                      </span>
                    )}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-slate-400 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star size={16} />
                      <span>{project.stargazers_count}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GitFork size={16} />
                      <span>{project.forks_count}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{formatDate(project.updated_at)}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <a
                      href={project.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors duration-200"
                      title="View on GitHub"
                    >
                      <Github size={20} />
                    </a>
                    {project.homepage && (
                      <a
                        href={project.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors duration-200"
                        title="Live Demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="mb-4">
            <p className="text-slate-400 text-lg">
              Showing <span className="text-white font-semibold">{projects.length}</span> repositories from GitHub
            </p>
            <p className="text-slate-500 text-sm mt-2">
              Sorted by: {sortBy === 'updated' ? 'Recently Updated' : sortBy === 'stars' ? 'Most Starred' : 'Alphabetical'}
            </p>
          </div>
          <a
            href="https://github.com/LihiniAthukorala?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-full text-slate-400 hover:text-white transition-all duration-300 border border-slate-700/50 hover:border-slate-600"
          >
            <Github size={20} />
            <span>View all repositories on GitHub</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;