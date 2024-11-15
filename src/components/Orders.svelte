<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    // GraphQL query to fetch orders
    const GET_ORDERS_QUERY = `
      query GetOrders {
        getOrders {
          id
          client {
            companyName
          }
          status
          totalAmount
          deliveryDate
        }
      }
    `;
  
    // Define columns for the table
    const columns = [
      { key: 'id', label: 'Order ID' },
      { key: 'client', label: 'Client Name' },
      { key: 'status', label: 'Status' },
      { key: 'totalAmount', label: 'Total Amount' },
      { key: 'deliveryDate', label: 'Delivery Date' }
    ];
  
    let orders = [];
    let loading = true;
    let error = null;
  
    async function fetchOrders() {
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: GET_ORDERS_QUERY })
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        orders = result.data.getOrders.map(order => ({
          id: order.id,
          client: order.client?.companyName || 'N/A',
          status: order.status,
          totalAmount: order.totalAmount ? `$${order.totalAmount.toFixed(2)}` : 'N/A',
          deliveryDate: order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'N/A'
        }));
      } catch (err) {
        error = err.message;
        console.error('Error fetching orders:', error);
      } finally {
        loading = false;
      }
    }
  
    onMount(() => {
      fetchOrders();
    });
  </script>
  
  {#if loading}
    <p>Loading orders...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={orders} />
  {/if}
  