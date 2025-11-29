<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { gql } from '$lib/api';
  import { 
    Building2, Mail, Phone, User as UserIcon, 
    FileText, Package, Loader2 
  } from 'lucide-svelte';

  import Navbar from '../../../../components/Navbar.svelte';
  import Sidebar from '../../../../components/Sidebar.svelte';
  import Quotes from '../../../../components/Quotes.svelte';
  import Orders from '../../../../components/Orders.svelte';
  import QuoteDetailsModal from '../../../../components/QuoteDetailsModal.svelte';
  import OrderDetailsModal from '../../../../components/OrderDetailsModal.svelte';

  // --- INTERFACES ---
  interface Client {
    id: string;
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
  }

  // Define minimal types needed for the modal state
  interface WorkflowItem {
    id: string;
    status: string;
    [key: string]: any;
  }

  import { getUser } from '$lib/contexts/user';
  type WorkflowType = 'quote' | 'order';

  const user = getUser();

  let client: Client | null = null;
  let clientId: string;
  let loading = true;
  let error: string | null = null;

  // Modal State
  let isQuoteModalOpen = false;
  let isOrderModalOpen = false;
  let selectedItem: WorkflowItem | null = null;
  let modalType: WorkflowType | null = null;
  let loadingDetails = false;

  // --- QUERIES ---
  const GET_CLIENT_QUERY = `
    query GetClientById($id: ID!) {
      getClientById(id: $id) {
        id
        companyName
        contactPerson
        email
        phone
      }
    }
  `;

  // --- LOGIC ---
  async function fetchClientDetails(id: string): Promise<void> {
    try {
      const data = await gql(GET_CLIENT_QUERY, { id });
      client = data.getClientById;
      clientId = client!.id;
    } catch (err: any) {
      error = err.message || 'Unknown error';
    } finally {
      loading = false;
    }
  }

  async function fetchDetails(id: string, type: WorkflowType): Promise<void> {
    const query = type === 'quote'
      ? `query GetQuote($id: ID!) { getQuote(id: $id) { id client { companyName } status totalAmount deliveryEstimate assignedSalesRep { name } } }`
      : `query GetOrder($id: ID!) { getOrder(id: $id) { id client { companyName } status totalAmount deliveryDate trackingNumber assignedPurchaser { name } } }`;

    loadingDetails = true;

    try {
      const data = await gql(query, { id });
      selectedItem = type === 'quote' ? data.getQuote : data.getOrder;
    } catch (err) {
      console.error(`Error fetching ${type} details:`, err);
    } finally {
      loadingDetails = false;
    }
  }

  function openModal(item: any, type: WorkflowType): void {
    // Optimistic open
    selectedItem = item;
    modalType = type;
    if (type === 'quote') isQuoteModalOpen = true;
    if (type === 'order') isOrderModalOpen = true;

    // Fetch full data
    fetchDetails(item.id, type);
  }

  function closeModal(): void {
    isQuoteModalOpen = false;
    isOrderModalOpen = false;
    setTimeout(() => {
      selectedItem = null;
      modalType = null;
    }, 300);
  }

  // Generate initials for avatar
  $: initials = client?.companyName 
    ? client.companyName.substring(0, 2).toUpperCase() 
    : 'CO';

  onMount(() => {
    const id = $page.params.id;
    if (id) {
      fetchClientDetails(id);
    }
  });
</script>

<!-- LAYOUT -->
<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  
  <Navbar />

  <div class="flex flex-1 overflow-hidden">
    
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      <!-- Grid Texture -->
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      {#if loading}
        <div class="flex flex-col items-center justify-center h-full text-gray-400">
          <Loader2 class="w-10 h-10 animate-spin text-blue-500 mb-4" />
          <p>Loading client profile...</p>
        </div>

      {:else if error}
        <div class="p-6 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl">
          Error: {error}
        </div>

      {:else if client}
        
        <!-- CLIENT CRM HEADER -->
        <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl p-8 mb-8 relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          
          <!-- Avatar -->
          <div class="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-2xl font-bold text-white shadow-lg shrink-0">
            {initials}
          </div>

          <!-- Info -->
          <div class="flex-1">
            <h1 class="text-3xl font-bold tracking-tight text-white">{client.companyName}</h1>
            <div class="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">
              
              <div class="flex items-center gap-2 bg-[#1A1A1C] px-3 py-1.5 rounded-lg border border-white/5">
                <UserIcon class="w-4 h-4 text-blue-400" />
                <span>{client.contactPerson}</span>
              </div>
              
              <div class="flex items-center gap-2 bg-[#1A1A1C] px-3 py-1.5 rounded-lg border border-white/5">
                <Mail class="w-4 h-4 text-green-400" />
                <span>{client.email}</span>
              </div>
              
              <div class="flex items-center gap-2 bg-[#1A1A1C] px-3 py-1.5 rounded-lg border border-white/5">
                <Phone class="w-4 h-4 text-purple-400" />
                <span>{client.phone}</span>
              </div>

            </div>
          </div>
          
          <!-- Quick Action -->
          <button class="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 transition">
            Edit Profile
          </button>
        </div>

        <!-- TWO COLUMN LAYOUT -->
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-8 relative z-10">
          
          <!-- QUOTES -->
          <section class="flex flex-col h-full">
            <div class="flex items-center justify-between mb-4 px-1">
              <h2 class="text-lg font-medium flex items-center gap-2 text-white">
                <FileText class="w-4 h-4 text-blue-400" />
                Quotes History
              </h2>
            </div>
            <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
              {#if user}
                <Quotes
                  userId={user.id}
                  role={user.role}
                  clientId={clientId}
                  on:openDetails={(e) => openModal(e.detail, 'quote')}
                />
              {/if}
            </div>
          </section>

          <!-- ORDERS -->
          <section class="flex flex-col h-full">
            <div class="flex items-center justify-between mb-4 px-1">
              <h2 class="text-lg font-medium flex items-center gap-2 text-white">
                <Package class="w-4 h-4 text-green-400" />
                Orders History
              </h2>
            </div>
            <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex-1 min-h-[400px]">
              {#if user}
                <Orders
                  userId={user.id}
                  role={user.role === 'purchases' ? 'purchaser' : user.role}
                  clientId={clientId}
                  on:openDetails={(e) => openModal(e.detail, 'order')}
                />
              {/if}
            </div>
          </section>

        </div>

      {:else}
        <p class="text-gray-400">Client not found.</p>
      {/if}

    </main>
  </div>
</div>

<!-- MODALS -->
{#if isQuoteModalOpen && selectedItem && modalType === 'quote'}
  <QuoteDetailsModal 
    details={selectedItem}
    loading={loadingDetails}
    user={user}
    workflow="quotes"
    on:close={closeModal}
  />
{/if}

{#if isOrderModalOpen && selectedItem && modalType === 'order'}
  <OrderDetailsModal
    details={selectedItem}
    loading={loadingDetails}
    user={user}
    on:close={closeModal}
  />
{/if}