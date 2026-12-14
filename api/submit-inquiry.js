// Vercel Serverless Function: /api/submit-inquiry
// Forwards inquiry submissions securely to Google Sheets using a server-side environment variable.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Missing GOOGLE_SHEETS_WEBHOOK_URL environment variable.');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const {
      fullName = '',
      workEmail = '',
      companyWebsite = '',
      packageTier = '',
      currency = 'USD',
      projectBrief = ''
    } = req.body || {};

    if (!fullName.trim() || !workEmail.trim() || !projectBrief.trim()) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: fullName.trim(),
        workEmail: workEmail.trim(),
        companyWebsite: companyWebsite.trim(),
        packageTier,
        currency,
        projectBrief: projectBrief.trim()
      })
    });

    if (!upstreamRes.ok) {
      throw new Error(`Upstream status: ${upstreamRes.status}`);
    }

    return res.status(200).json({ status: 'ok' });
  } catch (err) {
    console.error('Inquiry forwarding error:', err);
    return res.status(502).json({ error: 'Failed to record inquiry' });
  }
}
