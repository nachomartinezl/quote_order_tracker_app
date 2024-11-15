<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    const GET_PURCHASERS_QUERY = `
      query GetPurchasers {
        getUsersByRole(role: "purchaser") {
          id
          name
          email
          role
        }
      }
    `;
  
    const columns = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role' }
    ];
  
    let purchasers = [];
    let loading = true;
    let error = null;
  
    // Function to fetch purchasers data from the backend
    async function fetchPurchasers() {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: GET_PURCHASERS_QUERY })
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        purchasers = result.data.getUsersByRole;
      } catch (err) {
        error = err.message;
        console.error('Error fetching purchasers:', err);
      } finally {
        loading = false;
      }
    }
  
    // Fetch data on component mount
    onMount(() => {
      fetchPurchasers();
    });
  </script>
  
  {#if loading}
    <p>Loading Purchasers...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={purchasers} />
  {/if}
  