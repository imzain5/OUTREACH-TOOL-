// api/notion-push.js
// Creates a new page (row) in your Notion database for a lead

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const { token, dbId, lead, dm, status = 'New' } = req.body;
  if (!token || !dbId || !lead) return res.status(400).json({ error: 'Missing fields' });

  // Notion DB must have these properties set up:
  // Name (title), Handle (rich_text), Followers (number), Industry (select),
  // Score (number), DM Open (checkbox), Status (select), Tweet (rich_text), DM Draft (rich_text)

  const payload = {
    parent: { database_id: dbId },
    properties: {
      Name: {
        title: [{ text: { content: lead.name || 'Unknown' } }]
      },
      Handle: {
        rich_text: [{ text: { content: '@' + (lead.handle || '') } }]
      },
      Followers: {
        number: lead.followers || 0
      },
      Industry: {
        select: { name: lead.industry || 'Unknown' }
      },
      Score: {
        number: lead.painScore || 0
      },
      'DM Open': {
        checkbox: !!lead.dmOpen
      },
      Status: {
        select: { name: status }
      },
      Tweet: {
        rich_text: [{ text: { content: (lead.tweet || '').slice(0, 2000) } }]
      },
      'DM Draft': {
        rich_text: [{ text: { content: (dm || lead.dmDraft || '').slice(0, 2000) } }]
      },
      Tags: {
        multi_select: (lead.tags || []).map(t => ({ name: t }))
      },
      'Twitter URL': {
        url: `https://twitter.com/${lead.handle}`
      }
    }
  };

  try {
    const notionRes = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28'
      },
      body: JSON.stringify(payload)
    });

    const data = await notionRes.json();

    if (!notionRes.ok) {
      console.error('Notion error:', data);
      return res.status(notionRes.status).json({ message: data.message || 'Notion API error', code: data.code });
    }

    return res.status(200).json({ pageId: data.id, url: data.url });
  } catch (err) {
    console.error('notion-push error:', err);
    return res.status(500).json({ error: err.message });
  }
}
