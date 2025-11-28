<script lang="ts">
  import { auth } from '$lib/stores/auth';
  import { gql } from '$lib/api';
  import { routeGuard } from '$lib/utils/redirects';
  import { ShoppingBag, FileText, Package } from 'lucide-svelte';
  
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Quotes from '../../components/Quotes.svelte';
  import Orders from '../../components/Orders.svelte';
  import QuoteDetailsModal from '../../components/QuoteDetailsModal.svelte';
  import OrderDetailsModal from '../../components/OrderDetailsModal.svelte';

  // Reactive User
  $: user = $auth.user;

  $: routeGuard(user, 'purchases');

  let isModalOpen = false;
  let selectedItem: any = null;
  let modalType: 'quote' | 'order' | null = null;
  let loadingDetails = false;

  async function fetchDetails(id: string, type: 'quote' | 'order'): Promise<void> {
    const query = type === 'quote' 
      ? `query GetQuote($id: ID!) { getQuote(id: $id) { id client { companyName } assignedSalesRep { name } assignedPurchaser { name } status totalAmount deliveryEstimate } }`
      : `query GetOrder($id: ID!) { getOrder(id: $id) { id client { companyName } assignedPurchaser { name } status deliveryDate trackingNumber totalAmount } }`;

    loadingDetails = true;
    try {
      const data = await gql(query, { id });
      selectedItem = type === 'quote' ? data.getQuote : data.getOrder;
    } catch (err) { console.error(err); } 
    finally { loadingDetails = false; }
  }

  function openModal(item: any, type: 'quote' | 'order'): void {
    fetchDetails(item.id, type).then(() => {
      modalType = type;
      isModalOpen = true;
    });
  }

  function closeModal(): void {
    isModalOpen = false;
    setTimeout(() => { selectedItem = null; modalType = null; }, 300);
  }
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  <Navbar />

  <div class="flex flex-1 overflow-hidden">
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex items-center gap-4 mb-8 relative z-10">
        <div class="p-3 bg-green-600/10 rounded-xl text-green-500 border border-green-500/20">
          <ShoppingBag class="w-6 h-6" />
        </div>
        <div>
          <h1 class="text-2xl font-semibold tracking-tight">Purchasing Dashboard</h1>
          <p class="text-gray-400 text-sm mt-0.5">Supply chain management and procurement.</p>
        </div>
      </div>

      <!-- CONTENT GRID -->
      {#if user}
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-6 relative z-10">

          <!-- ORDERS (Priority for Purchaser) -->
          <section class="flex flex-col h-full">
            <div class="flex items-center justify-between mb-4 px-1">
              <h2 class="text-lg font-medium flex items-center gap-2 text-white">
                <Package class="w-4 h-4 text-green-400" /> My Active Orders
              </h2>
            </div>
            <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
              <Orders userId={user.id} role={user.role} on:openDetails={(e) => openModal(e.detail, "order")} />
            </div>
          </section>

          <!-- QUOTES -->
          <section class="flex flex-col h-full">
            <div class="flex items-center justify-between mb-4 px-1">
              <h2 class="text-lg font-medium flex items-center gap-2 text-white">
                <FileText class="w-4 h-4 text-blue-400" /> Pending Quotes
              </h2>
            </div>
            <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
              <Quotes userId={user.id} role={user.role} on:openDetails={(e) => openModal(e.detail, "quote")} />
            </div>
          </section>

        </div>
      {/if}
    </main>
  </div>
</div>

<!-- MODALS -->
{#if isModalOpen && selectedItem && modalType && user}
  {#if modalType === 'quote'}
    <QuoteDetailsModal details={selectedItem} loading={loadingDetails} user={user} workflow="quotes" on:close={closeModal} />
  {:else}
    <OrderDetailsModal details={selectedItem} loading={loadingDetails} user={user} workflow="orders" on:close={closeModal} />
  {/if}
{/if}