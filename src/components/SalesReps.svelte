<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    const GET_SALES_REPS_QUERY = `
      query GetSalesReps {
        getUsersByRole(role: "sales") {
          name
          role
        }
      }
    `;
  
    const columns = [
      { key: 'name', label: 'Name' },
    ];
  
    let salesReps = [];
    let loading = true;
    let error = null;
  
    // Function to fetch sales reps data from the backend
    async function fetchSalesReps() {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: GET_SALES_REPS_QUERY })
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        salesReps = result.data.getUsersByRole;
      } catch (err) {
        error = err.message;
        console.error('Error fetching sales reps:', err);
      } finally {
        loading = false;
      }
    }
  
    // Fetch data on component mount
    onMount(() => {
      fetchSalesReps();
    });
  </script>
  
  {#if loading}
    <p>Loading Sales Representatives...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={salesReps} />
  {/if}
  