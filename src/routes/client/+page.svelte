<script lang="ts">
  import { onMount } from 'svelte';
  import { FileText, Package, LayoutDashboard, ArrowRight } from "lucide-svelte";
  import { fade } from 'svelte/transition';

  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Quotes from '../../components/Quotes.svelte';
  import Orders from '../../components/Orders.svelte';
  import QuoteDetailsModal from '../../components/QuoteDetailsModal.svelte';
  import OrderDetailsModal from '../../components/OrderDetailsModal.svelte';

  // --- INTERFACES ---
  interface User {
    name: string;
    role: 'client';
    id: string;
  }

  interface Quote {
    id: string;
    client: { companyName: string };
    status: string;
    totalAmount: number;
    deliveryEstimate?: string;
  }

  interface Order {
    id: string;
    client: { companyName: string };
    status: string;
    deliveryDate?: string;
    totalAmount: number;
  }

  type WorkflowType = 'quote' | 'order';

  // Mock User (Replace with store/auth)
  const user: User = { name: "Cliente", role: "client", id: '67ce2068c8fd7add785cc4fc' };

  let isModalOpen = false;
  let selectedItem: Quote | Order | null = null;
  let modalType: WorkflowType | null = null;
  let loadingDetails = false;

  // --- LOGIC ---
  async function fetchDetails(id: string, type: WorkflowType): Promise<void> {
    const query = type === 'quote'
      ? `
        query GetQuote($id: ID!, $clientId: ID!) {
          getQuote(id: $id, clientId: $clientId) {
            id
            client { companyName }
            status
            totalAmount
            deliveryEstimate
            assignedSalesRep { name }
            products { name quantity unitPrice }
          }
        }
      `
      : `
        query GetOrder($id: ID!, $clientId: ID!) {
          getOrder(id: $id, clientId: $clientId) {
            id
            client { companyName }
            status
            deliveryDate
            totalAmount
            trackingNumber
            products { name quantity price }
          }
        }
      `;

    loadingDetails = true;
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { id, clientId: user.id } }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      selectedItem = type === 'quote'
        ? (result.data.getQuote as Quote)
        : (result.data.getOrder as Order);
    } catch (err) {
      console.error(`Error fetching ${type} details:`, err);
    } finally {
      loadingDetails = false;
    }
  }

  function openModal(item: Quote | Order, type: WorkflowType): void {
    // Optimistic open
    selectedItem = item;
    modalType = type;
    isModalOpen = true;

    // Fetch full details
    fetchDetails(item.id, type);
  }

  function closeModal(): void {
    isModalOpen = false;
    setTimeout(() => {
      selectedItem = null;
      modalType = null;
    }, 300);
  }
</script>

<!-- APP WRAPPER -->
<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans selection:bg-blue-500/30">
  
  <Navbar {user} />

  <div class="flex flex-1 overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar {user} />
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      
      <!-- Background Texture -->
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex items-center gap-4 mb-8 relative z-10">
        <div class="p-3 bg-blue-600/10 rounded-xl text-blue-500 border border-blue-500/20">
          <LayoutDashboard class="w-6 h-6" />
        </div>
        <div>
          <h1 class="text-2xl font-semibold tracking-tight">Client Portal</h1>
          <p class="text-gray-400 text-sm mt-0.5">Track your requests and shipments in real-time.</p>
        </div>
      </div>

      <!-- CONTENT GRID -->
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-8 relative z-10">

        <!-- QUOTES SECTION -->
        <section class="flex flex-col h-full">
          <div class="flex items-center justify-between mb-4 px-1">
            <h2 class="text-lg font-medium flex items-center gap-2 text-white">
              <FileText class="w-4 h-4 text-blue-400" />
              Active Quotes
            </h2>
            <span class="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-full border border-white/5">Negotiations</span>
          </div>

          <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
            <!-- Passing props to your Quotes component -->
            <Quotes 
              userId={user.id} 
              role={user.role} 
              clientId={user.id} 
              on:openDetails={(e) => openModal(e.detail, 'quote')} 
            />
          </div>
        </section>

        <!-- ORDERS SECTION -->
        <section class="flex flex-col h-full">
          <div class="flex items-center justify-between mb-4 px-1">
            <h2 class="text-lg font-medium flex items-center gap-2 text-white">
              <Package class="w-4 h-4 text-green-400" />
              Your Orders
            </h2>
            <span class="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-full border border-white/5">Shipments</span>
          </div>

          <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
            <!-- Passing props to your Orders component -->
            <Orders 
              userId={user.id} 
              role={user.role} 
              clientId={user.id} 
              on:openDetails={(e) => openModal(e.detail, 'order')} 
            />
          </div>
        </section>

      </div>
    </main>
  </div>
</div>

<!-- MODALS -->
{#if isModalOpen && selectedItem}
  {#if modalType === 'quote'}
    <QuoteDetailsModal 
      details={selectedItem} 
      loading={loadingDetails} 
      user={user} 
      workflow="quotes" 
      on:close={closeModal} 
    />
  {/if}

  {#if modalType === 'order'}
    <OrderDetailsModal 
      details={selectedItem} 
      loading={loadingDetails} 
      user={user} 
      workflow="orders" 
      on:close={closeModal} 
    />
  {/if}
{/if}