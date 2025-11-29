const GRAPHQL_URL = 'http://localhost:4000/graphql';

export async function serverGql(query: string, variables: any = {}, token: string | undefined) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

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

    if (result.errors) {
      throw new Error(result.errors[0].message);
    }

    return result.data;
  } catch (err: any) {
    console.error('Server GQL Error:', err);
    throw err;
  }
}
