<script lang="ts">
  import Navbar from '../../../components/Navbar.svelte';
  import Sidebar from '../../../components/Sidebar.svelte';
  import Quotes from '../../../components/Quotes.svelte';
  import Orders from '../../../components/Orders.svelte';
  import QuoteDetailsModal from '../../../components/QuoteDetailsModal.svelte';
  import OrderDetailsModal from '../../../components/OrderDetailsModal.svelte';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';

  interface Client {
    id: string;
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
  }

  interface Quote {
    id: string;
    client: { companyName: string };
    status: string;
    totalAmount: number;
  }

  interface Order {
    id: string;
    client: { companyName: string };
    status: string;
    totalAmount: number;
  }

  type WorkflowType = 'quote' | 'order';

  const user = { name: "Admin", role: "admin", id: '67437ea3e8b76b86de771c8a' };
  let client: Client | null = null;
  let clientId: string;
  let loading = true;
  let error: string | null = null;
  let isQuoteModalOpen = false;
  let isOrderModalOpen = false;
  let selectedItem: Quote | Order | null = null;
  let modalType: WorkflowType | null = null;
  let loadingDetails = false;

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

  async function fetchClientDetails(id: string): Promise<void> {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: GET_CLIENT_QUERY, variables: { id } }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      client = result.data.getClientById;
      clientId = client.id; // Set clientId for filtering in Quotes/Orders components
    } catch (err) {
      error = err instanceof Error ? err.message : 'Unknown error';
    } finally {
      loading = false;
    }
  }

  async function fetchDetails(id: string, type: WorkflowType): Promise<void> {
    const query = type === 'quote'
      ? `
        query GetQuote($id: ID!) {
          getQuote(id: $id) {
            id
            client { companyName }
            status
            totalAmount
          }
        }
      `
      : `
        query GetOrder($id: ID!) {
          getOrder(id: $id) {
            id
            client { companyName }
            status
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
    fetchDetails(item.id, type).then(() => {
      modalType = type;
      if (type === 'quote') isQuoteModalOpen = true;
      if (type === 'order') isOrderModalOpen = true;
    });
  }

  function closeModal(): void {
    isQuoteModalOpen = false;
    isOrderModalOpen = false;
    selectedItem = null;
    modalType = null;
  }

  onMount(() => {
    const id = $page.params.id;
    fetchClientDetails(id);
  });
</script>

<Navbar {user} />
<div class="flex min-h-screen bg-gray-100">
  <!-- Sidebar -->
  <Sidebar {user} />

  <!-- Main Content -->
  <main class="flex-1 ml-64 p-6">
    {#if loading}
      <p>Loading client details...</p>
    {:else if error}
      <p class="text-red-500">Error: {error}</p>
    {:else if client}
    <section class="bg-white p-6 rounded shadow mb-6 flex items-center gap-6">
      <!-- Client Details -->
      <div class="flex-1">
        <h1 class="text-3xl font-bold">{client.companyName}</h1>
        <p class="mt-2"><strong>Contact Person:</strong> {client.contactPerson}</p>
        <p><strong>Email:</strong> {client.email}</p>
        <p><strong>Phone:</strong> {client.phone}</p>
      </div>

      <!-- Image Placeholder -->
      <div class="w-24 h-24 bg-gray-200 flex items-center justify-center rounded-full">
        <span class="text-gray-500 text-sm">Image</span>
      </div>
    </section>

      <div class="grid grid-cols-1 gap-6">
        <section class="bg-white p-4 rounded shadow">
          <h2 class="text-2xl font-semibold mb-4">Quotes</h2>
          <Quotes 
            userId={user.id} 
            role={user.role} 
            clientId={clientId} 
            on:openDetails={(e) => openModal(e.detail as Quote, 'quote')} 
          />
        </section>

        <section class="bg-white p-4 rounded shadow">
          <h2 class="text-2xl font-semibold mb-4">Orders</h2>
          <Orders 
            userId={user.id} 
            role={user.role} 
            clientId={clientId} 
            on:openDetails={(e) => openModal(e.detail as Order, 'order')} 
          />
        </section>
      </div>
    {:else}
      <p>No client data available.</p>
    {/if}
  </main>
</div>

<!-- Modals -->
{#if isQuoteModalOpen && selectedItem && modalType === 'quote'}
<QuoteDetailsModal 
  details={selectedItem as Quote} 
  loading={loadingDetails} 
  user={user} 
  status={(selectedItem as Quote).status} 
  workflow="quotes" 
  on:close={closeModal} 
/>
{/if}

{#if isOrderModalOpen && selectedItem && modalType === 'order'}
<OrderDetailsModal 
  details={selectedItem as Order} 
  loading={loadingDetails} 
  user={user} 
  status={(selectedItem as Order).status} 
  workflow="orders" 
  on:close={closeModal} 
/>
{/if}
