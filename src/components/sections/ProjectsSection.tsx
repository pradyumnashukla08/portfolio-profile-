'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Star, GitFork } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

interface FeaturedProject {
  name: string;
  repo: string;
  description: string;
  tech: string[];
  color: string;
  url?: string;
  demo?: string;
}

interface GitHubRepoData {
  name: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  description: string | null;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'AvasPlot',
    repo: 'AvasPlot',
    description:
      'Real estate technology platform for discovering verified land and plot opportunities',
    tech: ['React Native', 'Appwrite', 'Next.js', 'Python'],
    color: '#7C3AED',
    url: 'https://avasplot.in',
  },
  {
    name: 'AI Money Mentor',
    repo: 'AI-Money-Mentor-',
    description:
      'AI-powered personal finance platform for money management guidance',
    tech: ['Python', 'AI/ML'],
    color: '#3B82F6',
  },
  {
    name: 'Stock Analysis BSE',
    repo: 'Stock-Analysis-BSE',
    description:
      'Stock market prediction and analytics system for BSE',
    tech: ['Python', 'Data Analytics'],
    color: '#22C55E',
  },
  {
    name: 'FactoryFlow',
    repo: 'FactoryFlow',
    description:
      'Industrial workflow management and optimization platform',
    tech: ['JavaScript', 'Full Stack'],
    color: '#F59E0B',
    demo: 'https://drive.google.com/file/d/1j38iAUCUYdilZihU0G6T9HFJhsLCwtCz/view',
  },
  {
    name: 'Jarvis',
    repo: 'Jarvis',
    description: 'Voice-controlled AI virtual assistant',
    tech: ['Python', 'AI'],
    color: '#EF4444',
  },
  {
    name: 'Interior Buddy',
    repo: 'Interior-Buddy',
    description: 'AI-powered interior design marketplace',
    tech: ['JavaScript', 'AI'],
    color: '#EC4899',
  },
  {
    name: 'Digital Gym',
    repo: 'Digital-Gym',
    description: 'Fitness tracking and management platform',
    tech: ['JavaScript'],
    color: '#14B8A6',
  },
  {
    name: 'Food Recommander',
    repo: 'Food-Recommander',
    description: 'AI-powered food recommendation system',
    tech: ['Python', 'AI/ML'],
    color: '#F97316',
  },
  {
    name: 'DevResume Intelligence',
    repo: 'resume',
    description: 'Intelligent resume analysis tool for ATS optimization',
    tech: ['JavaScript'],
    color: '#8B5CF6',
  },
  {
    name: 'Kochi Rail Metro',
    repo: 'Kochi-Rail-Metro',
    description: 'Railway assistance and metro navigation solution',
    tech: ['JavaScript'],
    color: '#06B6D4',
  },
];

export default function ProjectsSection() {
  const [repoData, setRepoData] = useState<Record<string, GitHubRepoData>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const response = await fetch(
          'https://api.github.com/users/pradyumnashukla08/repos?per_page=30&sort=updated'
        );
        if (!response.ok) {
          console.warn('GitHub API rate limit reached or failed to fetch. Showing offline mode.');
          return;
        }
        const repos: GitHubRepoData[] = await response.json();

        const repoMap: Record<string, GitHubRepoData> = {};
        repos.forEach((repo) => {
          repoMap[repo.name] = repo;
        });
        setRepoData(repoMap);
      } catch (error) {
        console.error('Error fetching GitHub repos:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  return (
    <section id="projects" className="section-padding relative">
      {/* Background orb */}
      <div className="gradient-orb gradient-orb-secondary absolute top-1/4 -right-40 w-[500px] h-[500px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A selection of projects that showcase my passion for building impactful
            technology solutions.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project, index) => {
            const ghData = repoData[project.repo];
            const isLoading = loading;

            return (
              <motion.div
                key={project.repo}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true, margin: '-50px' }}
              >
                <div className="glass-card-hover h-full flex flex-col overflow-hidden">
                  {/* Colored accent bar */}
                  <div
                    className="h-1 w-full"
                    style={{ backgroundColor: project.color }}
                  />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Project name */}
                    <h3 className="font-heading text-xl font-semibold text-white mb-2">
                      {project.name}
                    </h3>

                    {/* Description */}
                    <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Tech stack pills */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Bottom row: links + stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                      {/* Links */}
                      <div className="flex items-center gap-3">
                        <a
                          href={
                            ghData?.html_url ??
                            `https://github.com/pradyumnashukla08/${project.repo}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-secondary hover:text-white transition-colors duration-300"
                          aria-label={`View ${project.name} on GitHub`}
                        >
                          <FaGithub size={18} />
                        </a>

                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-secondary hover:text-primary transition-colors duration-300"
                            aria-label={`Visit ${project.name} live site`}
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-secondary hover:text-primary transition-colors duration-300"
                            aria-label={`Watch ${project.name} demo`}
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-3 text-text-secondary text-sm">
                        {isLoading ? (
                          <div className="flex gap-3">
                            <span className="w-8 h-4 rounded bg-white/[0.06] animate-pulse" />
                            <span className="w-8 h-4 rounded bg-white/[0.06] animate-pulse" />
                          </div>
                        ) : ghData ? (
                          <>
                            <span className="flex items-center gap-1">
                              <Star size={14} />
                              {ghData.stargazers_count}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork size={14} />
                              {ghData.forks_count}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
