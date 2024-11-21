<script lang="ts">
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    // GraphQL query to get manufacturers assigned to a specific sales rep
    const GET_MANUFACTURERS_QUERY = `
      query GetManufacturersByUser($userId: ID!) {
        getManufacturersByUser(userId: $userId) {
          id
          name
          contactPerson
          email
          phone
        }
      }
    `;
  
    const columns = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'contactPerson', label: 'Contact Person' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' }
    ];
  
    let manufacturers: any[] = [];
    let loading = true;
    let error: string | null = null;
  
    // Fetch manufacturers data
    async function fetchManufacturers(userId: string): Promise<void> {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: GET_MANUFACTURERS_QUERY,
            variables: { userId }
          })
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        manufacturers = result.data.getManufacturersByUser;
      } catch (err) {
        if (err instanceof Error) {
          error = err.message;
        } else {
          error = 'An unknown error occurred';
        }
        console.error('Error fetching manufacturers:', err);
      } finally {
        loading = false;
      }
    }
  
    // Replace `userId` with the actual ID of the user making the request
    const userId = '673a368cc4c104f06623268d'; // Example user ID for testing
  
    onMount(() => {
      fetchManufacturers(userId);
    });
  </script>
  
  <!-- Display loading, error, or the table with data -->
  {#if loading}
    <p>Loading Manufacturers...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={manufacturers} />
  {/if}
  