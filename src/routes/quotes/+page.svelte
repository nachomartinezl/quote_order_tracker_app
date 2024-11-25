<script lang="ts">
    import Navbar from '../../components/Navbar.svelte';
    import Sidebar from '../../components/Sidebar.svelte';
    import Quotes from '../../components/Quotes.svelte';
    import QuoteDetailsModal from '../../components/QuoteDetailsModal.svelte';
  
    interface User {
      name: string;
      role: 'admin' | 'sales' | 'purchases';
      id: string;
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
  
    const user: User = { name: "Admin", role: "admin", id: '67437ea3e8b76b86de771c8d' };
  
    let isQuoteModalOpen = false;
    let selectedQuote: Quote | null = null; // Allow null for safety
    let loadingDetails = false;
  
    async function fetchQuoteDetails(id: string): Promise<void> {
      const query = `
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
  
        selectedQuote = result.data.getQuote as Quote;
      } catch (err) {
        console.error("Error fetching quote details:", err);
      } finally {
        loadingDetails = false;
      }
    }
  
    function openQuoteModal(quote: Quote): void {
      fetchQuoteDetails(quote.id).then(() => {
        isQuoteModalOpen = true;
      });
    }
  
    function closeQuoteModal(): void {
      isQuoteModalOpen = false;
      selectedQuote = null;
    }
  </script>
  
  <Navbar {user} />
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <Sidebar {user} />
  
    <!-- Main Content -->
    <main class="flex-1 ml-64 p-6 bg-gray-100">
      <h1 class="text-2xl font-bold mb-6">Quotes</h1>
  
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">All Quotes</h2>
        <Quotes userId={user.id} role={user.role} on:openDetails={(e) => openQuoteModal(e.detail as Quote)} />
      </div>
    </main>
  </div>
  
  <!-- Quote Details Modal -->
  {#if isQuoteModalOpen && selectedQuote}
  <QuoteDetailsModal 
    details={selectedQuote} 
    loading={loadingDetails} 
    user={user} 
    status={selectedQuote.status} 
    workflow="quotes" 
    on:close={closeQuoteModal} 
  />
  {/if}
  