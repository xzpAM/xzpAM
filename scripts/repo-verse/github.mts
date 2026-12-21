// RepoVerse caf4ab1 — data types and mood classifier only.
export type Mood = "happy" | "focused" | "calm" | "stressed" | "energetic";

export interface UserProfile {
  username: string;
  avatarUrl: string;
  name: string;
  bio: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  size: number;
  updated_at: string;
  html_url: string;
  topics: string[];
}

export interface PlanetData extends Repository {
  radius: number;
  color: string;
  rotationSpeed: number;
  orbitSpeed: number;
  orbitRadius: number;
  texture: "cracked" | "smooth" | "ringed" | "gaseous";
  mood: Mood;
}

// Mood Analysis
export function analyzeMood(repo: Repository): Mood {
  const daysSinceUpdate = (Date.now() - new Date(repo.updated_at).getTime()) / (1000 * 60 * 60 * 24);

  if (repo.stargazers_count > 50 && daysSinceUpdate < 7) return "happy";
  if (repo.size > 5000 && daysSinceUpdate > 30) return "stressed";
  if (["TypeScript", "Rust", "C++", "C"].includes(repo.language || "")) return "focused";
  if (["Go", "Python", "JavaScript", "Lua"].includes(repo.language || "")) return "calm";

  return "energetic";
}
