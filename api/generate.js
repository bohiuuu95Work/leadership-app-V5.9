// api/generate.js
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { prompt, systemInstruction } = req.body;
  const apiKey = process.env.GEMINI_API_KEY; // Read from Vercel Secret

  if (!apiKey) return res.status(500).json({ error: 'API Key missing on server' });

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: systemInstruction || "" }] }
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API Error');
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response.";
    res.status(200).json({ text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}