<script lang="ts">
    import { onMount } from 'svelte';
    import { gql } from '$lib/api';
    import Table from './Table.svelte';
    import Loader from './Loader.svelte';
    import ErrorMessage from './ErrorMessage.svelte';
  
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
      loading = true;
      error = null;
      try {
        const data = await gql(GET_MANUFACTURERS_QUERY, { userId });
        manufacturers = data.getManufacturersByUser;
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
    <Loader text="Loading manufacturers..." />
  {:else if error}
    <ErrorMessage message={error} onRetry={() => fetchManufacturers(userId)} />
  {:else}
    <Table {columns} data={manufacturers} />
  {/if}
  