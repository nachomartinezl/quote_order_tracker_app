<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    const GET_CLIENTS_QUERY = `
      query GetClients {
        getClients {
          id
          companyName
          contactPerson
          email
          phone
          assignedRepId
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
  
    let clients = [];
    let loading = true;
    let error = null;
  
    async function fetchClients() {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: GET_CLIENTS_QUERY })
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        clients = result.data.getClients;
      } catch (err) {
        error = err.message;
        console.error('Error fetching clients:', err);
      } finally {
        loading = false;
      }
    }
  
    onMount(() => {
      fetchClients();
    });
  </script>
  
  {#if loading}
    <p>Loading Clients...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={clients} />
  {/if}
  