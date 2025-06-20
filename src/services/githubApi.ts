import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_USERNAME = 'LihiniAthukorala';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  languages_url: string;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  topics: string[];
  owner: {
    login: string;
  };
}

export interface GitHubLanguages {
  [key: string]: number;
}

// Fallback data based on your actual repositories
const fallbackRepos: GitHubRepo[] = [
  {
    id: 1,
    name: 'LihiniAthukorala',
    description: 'Personal portfolio and profile repository',
    html_url: 'https://github.com/LihiniAthukorala/LihiniAthukorala',
    homepage: null,
    language: 'Markdown',
    languages_url: '',
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2025-01-26T00:00:00Z',
    topics: ['portfolio', 'profile'],
    owner: { login: 'LihiniAthukorala' }
  },
  {
    id: 2,
    name: 'Online_Shopping_System_Payment',
    description: 'Online shopping system with payment integration',
    html_url: 'https://github.com/LihiniAthukorala/Online_Shopping_System_Payment',
    homepage: null,
    language: 'Java',
    languages_url: '',
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2025-01-26T00:00:00Z',
    topics: ['java', 'shopping', 'payment', 'ecommerce'],
    owner: { login: 'LihiniAthukorala' }
  },
  {
    id: 3,
    name: 'Personal-Financial-Tracker',
    description: 'Personal finance tracking and management application',
    html_url: 'https://github.com/LihiniAthukorala/Personal-Financial-Tracker',
    homepage: null,
    language: 'Kotlin',
    languages_url: '',
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2025-05-27T00:00:00Z',
    topics: ['kotlin', 'finance', 'tracking', 'android'],
    owner: { login: 'LihiniAthukorala' }
  },
  {
    id: 4,
    name: 'Planty-Life',
    description: 'Plant care and gardening management app',
    html_url: 'https://github.com/LihiniAthukorala/Planty-Life',
    homepage: null,
    language: 'Kotlin',
    languages_url: '',
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2025-05-27T00:00:00Z',
    topics: ['kotlin', 'plants', 'gardening', 'android'],
    owner: { login: 'LihiniAthukorala' }
  },
  {
    id: 5,
    name: 'TravelEase',
    description: 'Travel planning and management application',
    html_url: 'https://github.com/LihiniAthukorala/TravelEase',
    homepage: null,
    language: 'JavaScript',
    languages_url: '',
    stargazers_count: 0,
    forks_count: 0,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2025-04-30T00:00:00Z',
    topics: ['javascript', 'travel', 'planning', 'web'],
    owner: { login: 'LihiniAthukorala' }
  }
];

export const fetchGitHubRepos = async (): Promise<GitHubRepo[]> => {
  try {
    console.log('Fetching repositories for user:', GITHUB_USERNAME);
    
    const response = await axios.get(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos`, {
      params: {
        sort: 'updated',
        per_page: 100,
        type: 'all',
      },
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'LihiniAthukorala-Portfolio',
        'Authorization': `token ${import.meta.env.VITE_GITHUB_TOKEN || ''}`,
      },
      timeout: 10000, // 10 second timeout
    });
    
    console.log('GitHub API Response:', response.data);
    console.log('Number of repositories found:', response.data.length);
    
    if (response.data && Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    } else {
      console.log('No repositories found via API, using fallback data');
      return fallbackRepos;
    }
  } catch (error: any) {
    console.error('Error fetching GitHub repositories:', error);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
      
      // If it's a rate limit error, use fallback data
      if (error.response.status === 403 && error.response.data.message?.includes('rate limit')) {
        console.log('Rate limit exceeded, using fallback data');
        return fallbackRepos;
      }
    }
    
    // For any other error, return fallback data
    console.log('Using fallback repository data due to API error');
    return fallbackRepos;
  }
};

export const fetchRepoLanguages = async (languagesUrl: string): Promise<GitHubLanguages> => {
  try {
    const response = await axios.get(languagesUrl);
    return response.data;
  } catch (error) {
    console.error('Error fetching repository languages:', error);
    return {};
  }
};

export const aggregateLanguages = (reposLanguages: GitHubLanguages[]): { [key: string]: number } => {
  const aggregated: { [key: string]: number } = {};
  
  reposLanguages.forEach(languages => {
    Object.entries(languages).forEach(([language, bytes]) => {
      aggregated[language] = (aggregated[language] || 0) + bytes;
    });
  });
  
  return aggregated;
};

export const getTopLanguages = (aggregatedLanguages: { [key: string]: number }, limit: number = 8) => {
  const total = Object.values(aggregatedLanguages).reduce((sum, bytes) => sum + bytes, 0);
  
  return Object.entries(aggregatedLanguages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([language, bytes]) => ({
      name: language,
      percentage: Math.round((bytes / total) * 100),
    }));
};