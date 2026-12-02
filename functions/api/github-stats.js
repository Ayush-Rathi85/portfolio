// Cloudflare Pages Function: /api/github-stats
export async function onRequestGet(context) {
  const username = 'Ayush-Rathi85';
  const headers = {
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'ayush-rathi-cloudflare-pages'
  };
  if (context.env && context.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${context.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers })
    ]);

    if (!userRes.ok) {
      return new Response(JSON.stringify({ error: 'GitHub API unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    const originalRepos = Array.isArray(repos) ? repos.filter(r => !r.fork) : [];
    const totalStars = originalRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    return new Response(JSON.stringify({
      login: user.login,
      public_repos: user.public_repos,
      original_repos: originalRepos.length,
      total_stars: totalStars,
      latest_push: originalRepos[0]?.updated_at || null,
      cached_at: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to sync GitHub stats' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
