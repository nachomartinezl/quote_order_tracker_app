<script lang="ts">
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Quotes from '../../components/Quotes.svelte';
  import Orders from '../../components/Orders.svelte';
  import QuoteDetailsModal from '../../components/QuoteDetailsModal.svelte';
  import OrderDetailsModal from '../../components/OrderDetailsModal.svelte';
  import Manufacturers from '../../components/Manufacturers.svelte';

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

  interface Quote {
    id: string;
    client: Client;
    assignedSalesRep?: AssignedPerson;
    assignedPurchaser?: AssignedPerson;
    status: string;
    totalAmount: number;
    deliveryEstimate?: string;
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

  type WorkflowType = 'quote' | 'order';

  const user: User = { name: "Purchaser", role: "purchases" };

  const links: { href: string; label: string }[] = [
    { href: "/purchaser", label: "Dashboard" },
    { href: "/orders", label: "Orders" },
    { href: "/quotes", label: "Quotes" },
    { href: "/manufacturers", label: "Manufacturers" }
  ];

  let isModalOpen = false;
  let selectedItem: Quote | Order | null = null;
  let modalType: WorkflowType | null = null;
  let loadingDetails = false;

  async function fetchDetails(id: string, type: WorkflowType): Promise<void> {
    const query = type === 'quote' ? `
      query GetQuote($id: ID!) {
        getQuote(id: $id) {
          id
          client { companyName }
          assignedSalesRep { name }
          assignedPurchaser { name }
          status
          totalAmount
          deliveryEstimate
        }
      }
    ` : `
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

      selectedItem = type === 'quote' ? (result.data.getQuote as Quote) : (result.data.getOrder as Order);
    } catch (err) {
      console.error(`Error fetching ${type} details:`, err);
    } finally {
      loadingDetails = false;
    }
  }

  function openModal(item: Quote | Order, type: WorkflowType): void {
    fetchDetails(item.id, type).then(() => {
      modalType = type;
      isModalOpen = true;
    });
  }

  function closeModal(): void {
    isModalOpen = false;
    selectedItem = null;
    modalType = null;
  }
</script>

<Navbar {user} />
<div class="flex min-h-screen">
  <!-- Sidebar -->
  <Sidebar {links} class="w-64 bg-gray-900 text-white fixed" />

  <!-- Main Content -->
  <main class="flex-1 ml-64 p-6 bg-gray-100">
    <h1 class="text-2xl font-bold mb-6">Purchaser Dashboard</h1>

    <!-- Orders Section -->
    <section class="bg-white p-4 rounded shadow mb-4">
      <h2 class="text-lg font-semibold mb-4">My Orders Table</h2>
      <Orders on:openDetails={(e) => openModal(e.detail as Order, 'order')} />
    </section>

    <!-- Quotes Section -->
    <section class="bg-white p-4 rounded shadow mb-4">
      <h2 class="text-lg font-semibold mb-4">My Quotes Table</h2>
      <Quotes on:openDetails={(e) => openModal(e.detail as Quote, 'quote')} />
    </section>

    <!-- Additional Sections -->
    <div class="grid grid-cols-2 gap-4">
      <!-- Monthly Orders Graph -->
      <section class="bg-white p-4 rounded shadow">
        <h2 class="text-lg font-semibold mb-4">My Monthly Orders Graph</h2>
        <!-- Placeholder for Graph -->
      </section>

      <!-- Manufacturers Table -->
      <section class="bg-white p-4 rounded shadow">
        <h2 class="text-lg font-semibold mb-4">Manufacturers Table</h2>
        <Manufacturers />
      </section>
    </div>
  </main>
</div>


<!-- Modals -->
{#if isModalOpen && selectedItem}
  {#if modalType === 'quote'}
    <QuoteDetailsModal 
      details={selectedItem as Quote} 
      loading={loadingDetails} 
      user={user} 
      status={(selectedItem as Quote).status} 
      workflow="quotes" 
      on:close={closeModal} 
    />
  {/if}
  {#if modalType === 'order'}
    <OrderDetailsModal 
      details={selectedItem as Order} 
      loading={loadingDetails} 
      user={user} 
      status={(selectedItem as Order).status} 
      workflow="orders" 
      on:close={closeModal} 
    />
  {/if}
{/if}
