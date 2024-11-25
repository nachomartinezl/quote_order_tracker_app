<script lang="ts">
    import Navbar from '../../components/Navbar.svelte';
    import Sidebar from '../../components/Sidebar.svelte';
    import Orders from '../../components/Orders.svelte';
    import OrderDetailsModal from '../../components/OrderDetailsModal.svelte';
  
    interface User {
      name: string;
      role: 'admin' | 'sales' | 'purchases';
    }
  
    interface Client {
      companyName: string;
    }
  
    interface AssignedPerson {
      name: string;
    }
  
    interface Order {
      id: string;
      client: Client;
      assignedPurchaser?: AssignedPerson;
      status: string;
      deliveryDate?: string;
      trackingNumber?: string;
      totalAmount: number;
    }
  
    const user: User = { name: "Admin", role: "admin", id: '67437ea3e8b76b86de771c8d' };
  
    let isOrderModalOpen = false;
    let selectedOrder: Order | null = null; // Allow null for safety
    let loadingDetails = false;
  
    async function fetchOrderDetails(id: string): Promise<void> {
      const query = `
        query GetOrder($id: ID!) {
          getOrder(id: $id) {
            id
            client { companyName }
            assignedPurchaser { name }
            status
            deliveryDate
            trackingNumber
            totalAmount
          }
        }
      `;
  
      loadingDetails = true;
      try {
        const response = await fetch('http://localhost:4000/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, variables: { id } }),
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        selectedOrder = result.data.getOrder as Order;
      } catch (err) {
        console.error("Error fetching order details:", err);
      } finally {
        loadingDetails = false;
      }
    }
  
    function openOrderModal(order: Order): void {
      fetchOrderDetails(order.id).then(() => {
        isOrderModalOpen = true;
      });
    }
  
    function closeOrderModal(): void {
      isOrderModalOpen = false;
      selectedOrder = null;
    }
  </script>
  
  <Navbar {user} />
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <Sidebar {user} />
  
    <!-- Main Content -->
    <main class="flex-1 ml-64 p-6 bg-gray-100">
      <h1 class="text-2xl font-bold mb-6">Orders</h1>
  
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">All Orders</h2>
        <Orders userId={user.id} role={user.role} on:openDetails={(e) => openOrderModal(e.detail as Order)} />
      </div>
    </main>
  </div>
  
  <!-- Order Details Modal -->
  {#if isOrderModalOpen && selectedOrder}
  <OrderDetailsModal 
    details={selectedOrder} 
    loading={loadingDetails} 
    user={user} 
    status={selectedOrder.status} 
    workflow="orders" 
    on:close={closeOrderModal} 
  />
  {/if}
  