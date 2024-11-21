<script lang="ts">
  import { onMount } from 'svelte';
  import Table from './Table.svelte';

  // Updated GraphQL query to get clients associated with the sales rep
  const GET_CLIENTS_QUERY = `
    query GetClientsByUser($userId: ID!) {
      getClientsByUser(userId: $userId) {
        id
        companyName
        contactPerson
        email
        phone
      }
    }
  `;

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'companyName', label: 'Company Name' },
    { key: 'contactPerson', label: 'Contact Person' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' }
  ];

  let clients: any[] = [];
  let loading = true;
  let error: string | null = null;

  async function fetchClients(userId: string): Promise<void> {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: GET_CLIENTS_QUERY,
          variables: { userId }
        })
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      clients = result.data.getClientsByUser;
    } catch (err) {
      if (err instanceof Error) {
        error = err.message;
      } else {
        error = 'An unknown error occurred';
      }
      console.error('Error fetching clients:', err);
    } finally {
      loading = false;
    }
  }

  // Replace `userId` with the actual user ID of the sales rep
  const userId = '673a368cc4c104f06623268d'; // Example user ID for testing

  onMount(() => {
    fetchClients(userId);
  });
</script>

<!-- Display loading, error, or the table with data -->
{#if loading}
  <p>Loading Clients...</p>
{:else if error}
  <p>Error: {error}</p>
{:else}
  <Table {columns} data={clients} />
{/if}
