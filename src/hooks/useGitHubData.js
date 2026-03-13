import { useState, useCallback } from 'react';
import { getUser, getRepos, getLanguages, getEvents } from '../api/github';
import { getContributions } from '../api/graphql';

export const useGitHubData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (username, forceRefresh = false) => {
    if (!username) return;
    
    setLoading(true);
    setError(null);

    try {
      const cacheKey = `gh_cache_${username}`;
      if (!forceRefresh) {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            setData(parsed.data);
            setLoading(false);
            return;
          }
        }
      }

      // Fetch user & repos in parallel
      const [user, repos] = await Promise.all([
        getUser(username),
        getRepos(username)
      ]);

      // Fetch languages for top 10 repos to save rate limit
      const topRepos = repos.slice(0, 10);
      const languagePromises = topRepos.map(repo => getLanguages(username, repo.name));
      const languagesDataList = await Promise.all(languagePromises);
      
      const languages = {};
      languagesDataList.forEach(repoLangs => {
        Object.keys(repoLangs).forEach(lang => {
          languages[lang] = (languages[lang] || 0) + repoLangs[lang];
        });
      });

      // Events
      const events = await getEvents(username);

      // Contributions (GraphQL)
      let contribs = null;
      try {
        contribs = await getContributions(username);
      } catch (err) {
        console.warn('Could not fetch contributions:', err.message);
      }

      const resultData = { user, repos, languages, events, contribs };
      
      sessionStorage.setItem(cacheKey, JSON.stringify({
        timestamp: Date.now(),
        data: resultData
      }));
      
      setData(resultData);
    } catch (err) {
      console.error(err);
      let errorMessage = 'Failed to fetch GitHub data. Please check your network connection.';
      if (err.response) {
        if (err.response.status === 404) {
          errorMessage = 'User not found. Please check the username and try again.';
        } else if (err.response.status === 403 || err.response.status === 429) {
          errorMessage = 'GitHub API rate limit exceeded. Please configure a Personal Access Token below, or try again later.';
        } else {
          errorMessage = `GitHub API Error (${err.response.status}): ${err.response.data?.message || err.message}`;
        }
      }
      setError(errorMessage);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchData };
};
