export async function sendEnquiry(data: FormData) {
  const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  if (!key || data.get('adult') !== 'on' || data.get('consent') !== 'on' || data.get('botcheck')) {
    throw new Error('Enquiry unavailable');
  }
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      access_key: key,
      subject: 'New Avighna website enquiry',
      from_name: 'Avighna Website',
      name: data.get('name'),
      company: data.get('company'),
      email: data.get('email'),
      product: data.get('product') || 'General enquiry',
      message: data.get('application'),
    }),
  });
  if (!response.ok || (await response.json()).success !== true) {
    throw new Error('Enquiry submission failed');
  }
}
