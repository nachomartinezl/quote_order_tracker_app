<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    // Updated GraphQL query to include client details
    const GET_QUOTES_QUERY = `
      query GetQuotes {
        getQuotes {
          id
          client {
            id
            companyName
          }
          status
          totalAmount
          deliveryEstimate
        }
      }
    `;
  
    // Define columns for the table with "Client Name" instead of "Client ID"
    const columns = [
      { key: 'id', label: 'ID' },
      { key: 'client', label: 'Client Name' },
      { key: 'status', label: 'Status' },
      { key: 'totalAmount', label: 'Total Amount' },
      { key: 'deliveryEstimate', label: 'Delivery Estimate' }
    ];
  
    // Variables to store data
    let quotes = [];
    let loading = true;
    let error = null;
  
    // Fetch quotes data using Fetch API
    async function fetchQuotes() {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query: GET_QUOTES_QUERY }),
        });
  
        const result = await response.json();
        if (result.errors) {
          throw new Error(result.errors[0].message);
        }
  
        // Map the response to format the data for the table
        quotes = result.data.getQuotes.map(quote => ({
          id: quote.id,
          client: quote.client?.companyName || 'N/A', // Safely access client.companyName
          status: quote.status,
          totalAmount: quote.totalAmount ? `$${quote.totalAmount.toFixed(2)}` : 'N/A',
          deliveryEstimate: quote.deliveryEstimate 
            ? new Date(quote.deliveryEstimate).toLocaleDateString()
            : 'N/A'
        }));
      } catch (err) {
        error = err.message;
        console.error('Error fetching quotes:', err);
      } finally {
        loading = false;
      }
    }
  
    // Fetch data on component mount
    onMount(() => {
      fetchQuotes();
    });
  </script>
  
  <!-- Display loading, error, or the table with data -->
  {#if loading}
    <p>Loading quotes...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={quotes} />
  {/if}
  