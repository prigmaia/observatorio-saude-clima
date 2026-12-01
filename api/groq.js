export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.status(400).json({ error: 'GROQ_API_KEY not configured' });
  try {
    const { model = 'openai/gpt-oss-120b', systemPrompt, userPrompt } = req.body || {};
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 1200,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      })
    });
    if (!groqRes.ok) {
      const errText = await groqRes.text();
      return res.status(groqRes.status).json({ error: 'Groq API error', detail: errText });
    }
    const data = await groqRes.json();
    return res.status(200).json({ answer: data.choices?.[0]?.message?.content || '' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
