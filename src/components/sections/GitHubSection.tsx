'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { GitHubCalendar } from 'react-github-calendar';
import {
  BookOpen,
  Users,
  UserPlus,
  Star,
  Code2,
} from 'lucide-react';

interface GitHubUserData {
  public_repos: number;
  followers: number;
  following: number;
}

interface RepoData {
  name: string;
  stargazers_count: number;
  fork: boolean;
  language: string | null;
}

interface LanguageAggregate {
  name: string;
  bytes: number;
  color: string;
  percentage: number;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Dart: '#00B4AB',
  Java: '#B07219',
  Jupyter: '#DA5B0B',
  Shell: '#89E051',
  C: '#555555',
  'C++': '#F34B7D',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
};

const GITHUB_USERNAME = 'pradyumnashukla08';

export default function GitHubSection() {
  const [userData, setUserData] = useState<GitHubUserData | null>(null);
  const [totalStars, setTotalStars] = useState(0);
  const [languages, setLanguages] = useState<LanguageAggregate[]>([]);
  const [loading, setLoading] = useState(true);
  const [barsVisible, setBarsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    async function fetchGitHubData() {
      try {
        // Fetch user data and repos in parallel
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=30&sort=updated`
          ),
        ]);

        if (userRes.ok) {
          const user: GitHubUserData = await userRes.json();
          setUserData(user);
        }

        if (reposRes.ok) {
          const repos: RepoData[] = await reposRes.json();
          const nonForkRepos = repos.filter((r) => !r.fork);

          // Calculate total stars
          const stars = nonForkRepos.reduce(
            (sum, repo) => sum + repo.stargazers_count,
            0
          );
          setTotalStars(stars);

          // Fetch languages from top repos (limit to 10 to avoid rate limits)
          const topRepos = nonForkRepos.slice(0, 10);
          const langPromises = topRepos.map((repo) =>
            fetch(
              `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/languages`
            ).then((res) => (res.ok ? res.json() : {}))
          );

          const langResults: Record<string, number>[] =
            await Promise.all(langPromises);

          // Aggregate language bytes
          const aggregated: Record<string, number> = {};
          langResults.forEach((langMap) => {
            Object.entries(langMap).forEach(([lang, bytes]) => {
              aggregated[lang] = (aggregated[lang] || 0) + bytes;
            });
          });

          const totalBytes = Object.values(aggregated).reduce(
            (sum, b) => sum + b,
            0
          );

          const sorted: LanguageAggregate[] = Object.entries(aggregated)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 8)
            .map(([name, bytes]) => ({
              name,
              bytes,
              color: LANGUAGE_COLORS[name] || '#6B7280',
              percentage: totalBytes > 0 ? (bytes / totalBytes) * 100 : 0,
            }));

          setLanguages(sorted);
        }
      } catch (error) {
        console.error('Error fetching GitHub data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
  }, []);

  const stats = [
    {
      label: 'Repositories',
      value: userData?.public_repos ?? '12+',
      icon: BookOpen,
    },
    {
      label: 'Followers',
      value: userData?.followers ?? '—',
      icon: Users,
    },
    {
      label: 'Following',
      value: userData?.following ?? '—',
      icon: UserPlus,
    },
    {
      label: 'Total Stars',
      value: totalStars || '—',
      icon: Star,
    },
  ];

  return (
    <section id="github" className="section-padding relative">
      {/* Background orb */}
      <div className="gradient-orb gradient-orb-accent absolute bottom-1/4 -left-40 w-[500px] h-[500px]" />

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
            <span className="gradient-text">GitHub Command Center</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Live data from my GitHub profile — contributions, repositories, and
            the technologies I work with.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon size={20} className="text-primary" />
                  </div>
                </div>
                {loading ? (
                  <div className="h-9 w-16 mx-auto rounded bg-white/[0.06] animate-pulse mb-1" />
                ) : (
                  <p className="text-3xl font-bold font-heading gradient-text mb-1">
                    {stat.value}
                  </p>
                )}
                <p className="text-text-secondary text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contribution Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-80px' }}
          className="glass-card p-6 md:p-8 mb-12 overflow-x-auto"
        >
          <h3 className="font-heading text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Code2 size={20} className="text-primary" />
            Contribution Activity
          </h3>
          <div className="flex justify-center min-h-[150px]">
            {mounted && (
              <GitHubCalendar
                username="pradyumnashukla08"
                colorScheme="dark"
                blockSize={14}
                blockMargin={4}
                fontSize={14}
                style={{
                  color: '#94A3B8',
                }}
              />
            )}
          </div>
        </motion.div>

        {/* Languages section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-80px' }}
          onViewportEnter={() => setBarsVisible(true)}
          className="glass-card p-6 md:p-8"
        >
          <h3 className="font-heading text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Code2 size={20} className="text-secondary" />
            Languages &amp; Technologies
          </h3>

          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 w-24 rounded bg-white/[0.06] animate-pulse" />
                  <div className="h-2 w-full rounded bg-white/[0.06] animate-pulse" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full inline-block"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-sm font-medium text-white">
                        {lang.name}
                      </span>
                    </div>
                    <span className="text-sm text-text-secondary">
                      {lang.percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: barsVisible
                          ? `${lang.percentage}%`
                          : '0%',
                        background: `linear-gradient(90deg, ${lang.color}, ${lang.color}CC)`,
                        transition:
                          'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
