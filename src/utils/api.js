const API_URL = import.meta.env.VITE_API_URL || '';

export async function fetchPortfolioFromDB() {
  if (!API_URL) return null;
  const res = await fetch(`${API_URL}/api/portfolio`);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.profile ? data : null;
}

export async function savePortfolioToDB(data, pin) {
  if (!API_URL) return { saved: false, reason: 'no-api' };
  const res = await fetch(`${API_URL}/api/portfolio`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-pin': pin,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error('Failed to save to MongoDB');
  }
  return res.json();
}

export async function sendContactMessage(payload) {
  if (!API_URL) return { saved: false, reason: 'no-api' };
  const res = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Failed to send message');
  }
  return res.json();
}
