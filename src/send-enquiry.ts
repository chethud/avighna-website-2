export async function sendEnquiry(data: FormData) {
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify(Object.fromEntries(data)),
  });
  if (response.status !== 204) throw new Error('Enquiry submission failed');
}
