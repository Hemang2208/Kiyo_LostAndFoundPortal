import { mockItems } from '../data/mockItems';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, options = {}) {
  if (!API_BASE_URL) {
    return mockResponse(path, options);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: options.body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json();
}

function mockResponse(path, options) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      if (path.startsWith('/items/') && options.method !== 'POST') {
        const id = path.split('/').pop();
        resolve(mockItems.find((item) => item.id === id));
        return;
      }

      if (path === '/items' && options.method === 'POST') {
        resolve({ id: `KIYO-${Math.floor(Math.random() * 9000 + 1000)}`, status: 'open' });
        return;
      }

      if (path.includes('/claims')) {
        resolve({ claimId: `CLAIM-${Date.now()}`, status: 'in-progress' });
        return;
      }

      resolve(mockItems);
    }, 350);
  });
}

export const api = {
  getItems: () => request('/items'),
  getItem: (id) => request(`/items/${id}`),
  createItem: (payload) => request('/items', { method: 'POST', body: payload }),
  createClaim: (itemId, payload) =>
    request(`/items/${itemId}/claims`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
