<script>
    import { onMount } from 'svelte';
    import Table from './Table.svelte';
  
    const GET_ORDERS_QUERY = `
      query GetOrders {
        getOrders {
          id
          quote {
            id
            totalAmount
          }
          client {
            companyName
          }
          salesRep {
            name
          }
          status
          paymentStatus
          deliveryDate
          trackingNumber
        }
      }
    `;
  
    const columns = [
      { key: 'id', label: 'ID' },
      { key: 'client', label: 'Client' },
      { key: 'salesRep', label: 'Sales Rep' },
      { key: 'status', label: 'Status' },
      { key: 'paymentStatus', label: 'Payment Status' },
      { key: 'deliveryDate', label: 'Delivery Date' },
      { key: 'trackingNumber', label: 'Tracking Number' }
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
          salesRep: order.salesRep?.name || 'N/A',
          status: order.status,
          paymentStatus: order.paymentStatus,
          deliveryDate: order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'N/A',
          trackingNumber: order.trackingNumber || 'N/A'
        }));
      } catch (err) {
        error = err.message;
        console.error('Error fetching orders:', err);
      } finally {
        loading = false;
      }
    }
  
    onMount(() => {
      fetchOrders();
    });
  </script>
  
  {#if loading}
    <p>Loading Orders...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table {columns} data={orders} />
  {/if}
  