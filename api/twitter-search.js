// api/twitter-search.js
// Vercel serverless function — proxies Twitter API to avoid CORS

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'x-bearer');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const bearer = req.headers['x-bearer'];
  if (!bearer) return res.status(401).json({ error: 'No bearer token' });

  const { q, max = '25' } = req.query;
  if (!q) return res.status(400).json({ error: 'No query' });

  const maxResults = Math.min(parseInt(max), 100);

  try {
    const url = new URL('https://api.twitter.com/2/tweets/search/recent');
    url.searchParams.set('query', q);
    url.searchParams.set('max_results', maxResults);
    url.searchParams.set('expansions', 'author_id');
    url.searchParams.set('user.fields', 'public_metrics,description,username,name');
    url.searchParams.set('tweet.fields', 'text,created_at,public_metrics');

    const twitterRes = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${bearer}` }
    });

    if (!twitterRes.ok) {
      const err = await twitterRes.json();
      return res.status(twitterRes.status).json({ error: err });
    }

    const data = await twitterRes.json();
    const users = {};
    (data.includes?.users || []).forEach(u => { users[u.id] = u; });

    const COLORS = ['blue','purple','green','amber','red'];
    const leads = (data.data || []).map((tweet, i) => {
      const user = users[tweet.author_id] || {};
      const initials = (user.name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
      return {
        id: i + 1,
        name: user.name || 'Unknown',
        handle: user.username || 'user',
        followers: user.public_metrics?.followers_count || 0,
        bio: user.description || '',
        tweet: tweet.text,
        painScore: 50,
        dmOpen: true,
        tags: [],
        industry: '',
        dmDraft: ''
      };
    });

    return res.status(200).json(leads);
  } catch (err) {
    console.error('Twitter search error:', err);
    return res.status(500).json({ error: 'Internal error', details: err.message });
  }
}
