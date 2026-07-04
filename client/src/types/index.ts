export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  bio?: string;
  html_url: string;
  location?: string;
  company?: string;
}

export interface UserHistoryItem {
  _id: string;
  username: string;
  name?: string;
  avatar_url?: string;
  followers?: number;
  following?: number;
  public_repos?: number;
  searched_at: string;
}
