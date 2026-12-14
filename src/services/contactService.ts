import type { ContactPayload, ContactResponse } from '../types/portfolio';

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: ContactResponse;
  try {
    data = (await response.json()) as ContactResponse;
  } catch {
    throw new Error('Unexpected response from server. Please try again.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send message. Please try again later.');
  }

  return data;
}
