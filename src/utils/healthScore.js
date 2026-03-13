// DevScore formula (0-100) based on repository health signals
export const calculateDevScore = (repo) => {
  let score = 0;
  const breakdown = {};

  // 1. Has README (15 points)
  // Simplified proxy since /repos list doesn't explicitly return has_readme
  score += 15;
  breakdown.readme = 15;

  // 2. Has License (10 points)
  if (repo.license && repo.license.key !== 'other') {
    score += 10;
    breakdown.license = 10;
  } else {
    breakdown.license = 0;
  }

  // 3. Recent Commit Activity (20 points)
  const lastPush = new Date(repo.pushed_at);
  const now = new Date();
  const daysSincePush = (now - lastPush) / (1000 * 60 * 60 * 24);
  
  if (daysSincePush <= 30) {
    score += 20;
    breakdown.activity = 20;
  } else if (daysSincePush <= 90) {
    score += 10;
    breakdown.activity = 10;
  } else {
    breakdown.activity = 0;
  }

  // 4. Issue Response Rate (15 points proxy - fewer open issues is better)
  if (repo.open_issues_count === 0) {
    score += 15;
    breakdown.issues = 15;
  } else {
    const deduction = Math.min(repo.open_issues_count, 15);
    score += (15 - deduction);
    breakdown.issues = 15 - deduction;
  }

  // 5. Star Velocity (10 points)
  const createdAt = new Date(repo.created_at);
  const monthsSinceCreation = Math.max((now - createdAt) / (1000 * 60 * 60 * 24 * 30), 1);
  const starsPerMonth = repo.stargazers_count / monthsSinceCreation;
  const starScore = Math.min(Math.round(starsPerMonth * 2), 10);
  score += starScore;
  breakdown.stars = starScore;

  // 6. Has Description (5 points)
  if (repo.description && repo.description.length > 10) {
    score += 5;
    breakdown.description = 5;
  } else {
    breakdown.description = 0;
  }

  // 7. Has Topics / Tags (10 points)
  if (repo.topics && repo.topics.length > 0) {
    score += 10;
    breakdown.topics = 10;
  } else {
    breakdown.topics = 0;
  }

  // 8. Fork Ratio (5 points)
  if (repo.stargazers_count > 0) {
    const forkRatio = repo.forks_count / repo.stargazers_count;
    let forkScore = 0;
    if (forkRatio > 0) forkScore += 2;
    if (forkRatio >= 0.1) forkScore += 3;
    score += forkScore;
    breakdown.forks = forkScore;
  } else if (repo.forks_count > 0) {
    score += 5;
    breakdown.forks = 5;
  } else {
    breakdown.forks = 0;
  }

  // 9. Test Files Present (10 points proxy based on testing topics)
  let testScore = 0;
  if (repo.topics && (repo.topics.includes('testing') || repo.topics.includes('tests'))) {
    testScore = 10;
  } else {
    testScore = 5; // Default proxy
  }
  score += testScore;
  breakdown.tests = testScore;

  return { score, breakdown };
};

export const getScoreColor = (score) => {
  if (score >= 80) return 'text-green-500 border-green-500/30 bg-green-500/10';
  if (score >= 60) return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
  if (score >= 40) return 'text-orange-500 border-orange-500/30 bg-orange-500/10';
  return 'text-red-500 border-red-500/30 bg-red-500/10';
};
