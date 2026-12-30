export default async function enquiry(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const finish = status => {
    res.statusCode = status;
    res.end();
  };
  if (req.method !== 'POST') return finish(405);
  if (!req.headers['content-type']?.startsWith('application/json')) return finish(415);
  let body = req.body;
  if (!body) {
    try {
      let raw = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 12000) return finish(413);
      }
      body = JSON.parse(raw);
    } catch {
      return finish(400);
    }
  }
  const {name, company, email, product, application, consent, botcheck} = body ?? {};
  if (body.adult !== 'on' || consent !== 'on' || botcheck ||
      ![name, company, email, application].every(v => typeof v === 'string' && v.trim()) ||
      typeof product !== 'string' || !/^[^\s@]+@[^\s@]+$/.test(email) ||
      [name, company, email, product].some(v => v.length > 254) || application.length > 3000) return finish(400);
  const access_key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!access_key) return finish(503);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        access_key, subject: 'New Avighna website enquiry', from_name: 'Avighna Website',
        name, company, email, product: product || 'General enquiry', message: application,
      }),
    });
    return finish(response.ok && (await response.json()).success === true ? 204 : 502);
  } catch {
    return finish(502);
  }
}
