<script lang="ts">
  import { Package, Truck } from 'lucide-svelte';
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Orders from '../../components/Orders.svelte';
  import OrderDetailsModal from '../../components/OrderDetailsModal.svelte';

  interface User { name: string; role: 'admin' | 'sales' | 'purchases'; id: string; }
  interface Client { companyName: string; }
  interface AssignedPerson { name: string; }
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
  let selectedOrder: Order | null = null;
  let loadingDetails = false;

  async function fetchOrderDetails(id: string): Promise<void> {
    const query = `query GetOrder($id: ID!) { getOrder(id: $id) { id client { companyName } assignedPurchaser { name } status deliveryDate trackingNumber totalAmount } }`;
    loadingDetails = true;
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables: { id } }),
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      selectedOrder = result.data.getOrder as Order;
    } catch (err) { console.error(err); } 
    finally { loadingDetails = false; }
  }

  function openOrderModal(order: Order): void {
    fetchOrderDetails(order.id).then(() => { isOrderModalOpen = true; });
  }

  function closeOrderModal(): void {
    isOrderModalOpen = false;
    setTimeout(() => { selectedOrder = null; }, 300);
  }
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  <Navbar {user} />

  <div class="flex flex-1 overflow-hidden">
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar {user} />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex items-center justify-between mb-8 relative z-10">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-green-600/10 rounded-xl text-green-500 border border-green-500/20">
            <Package class="w-6 h-6" />
          </div>
          <div>
            <h1 class="text-2xl font-semibold tracking-tight">Orders Registry</h1>
            <p class="text-gray-400 text-sm mt-0.5">Tracking and logistics overview.</p>
          </div>
        </div>
      </div>

      <!-- CONTENT -->
      <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden relative z-10 min-h-[600px]">
        <Orders 
          userId={user.id} 
          role={user.role}
          on:openDetails={(e) => openOrderModal(e.detail as Order)} 
        />
      </div>

    </main>
  </div>
</div>

{#if isOrderModalOpen && selectedOrder}
  <OrderDetailsModal details={selectedOrder} loading={loadingDetails} user={user} workflow="orders" on:close={closeOrderModal} />
{/if}