import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.github.com',
});

// Interceptor to attach token conditionally
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem('gh_token') || import.meta.env.VITE_GITHUB_TOKEN;
  if (token) {
    config.headers.Authorization = `token ${token}`;
  }
  return config;
});

export const getUser = async (username) => {
  const res = await api.get(`/users/${username}`);
  return res.data;
};

export const getRepos = async (username) => {
  const res = await api.get(`/users/${username}/repos?per_page=100&sort=updated`);
  return res.data;
};

export const getLanguages = async (owner, repo) => {
  const res = await api.get(`/repos/${owner}/${repo}/languages`);
  return res.data;
};

export const getEvents = async (username) => {
  const res = await api.get(`/users/${username}/events?per_page=100`);
  return res.data;
};

export const getRateLimit = async () => {
  const res = await api.get('/rate_limit');
  return res.data;
};
