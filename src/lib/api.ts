import { get } from 'svelte/store';
import { auth } from '$lib/stores/auth';

const GRAPHQL_URL = 'http://localhost:4000/graphql';

export async function gql(query: string, variables: any = {}) {
  // 1. Get the current token
  const token = get(auth).token;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // 2. Inject it if it exists
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(GRAPHQL_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables }),
    });

    const result = await response.json();

    // 3. Central Error Handling
    if (result.errors) {
      const msg = result.errors[0].message;
      // Optional: Auto-logout on 401
      if (msg.includes('Unauthorized') || msg.includes('jwt expired')) {
        // You could trigger a logout here if you wanted
        // auth.set({ user: null, token: null, isAuthenticated: false });
      }
      throw new Error(msg);
    }

    return result.data;
  } catch (err: any) {
    console.error('API Error:', err);
    throw err;
  }
}