import axios from 'axios';

export const getContributions = async (username) => {
  const token = sessionStorage.getItem('gh_token') || import.meta.env.VITE_GITHUB_TOKEN;
  
  if (!token) {
    throw new Error('GitHub token is required for contribution data');
  }

  const query = `
    query {
      user(login: "${username}") {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
  `;

  const res = await axios.post(
    'https://api.github.com/graphql',
    { query },
    {
      headers: {
        Authorization: `bearer ${token}`,
      },
    }
  );

  return res.data.data.user.contributionsCollection.contributionCalendar;
};
