<script lang="ts">
  import { TrendingUp, FileText } from 'lucide-svelte';
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Quotes from '../../components/Quotes.svelte';
  import QuoteDetailsModal from '../../components/QuoteDetailsModal.svelte';

  interface User { name: string; role: 'admin' | 'sales' | 'purchases'; id: string; }
  interface Client { companyName: string; }
  interface AssignedPerson { name: string; }

  interface Quote {
    id: string;
    client: Client;
    assignedSalesRep?: AssignedPerson;
    assignedPurchaser?: AssignedPerson;
    status: string;
    totalAmount: number;
    deliveryEstimate?: string;
  }

  // MOCK USER: Sales Rep
  const user: User = { 
    name: "Sales Rep", 
    role: "sales", 
    id: "67ce2068c8fd7add785cc4f6" 
  };

  let isQuoteModalOpen = false;
  let selectedQuote: Quote | null = null;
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
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables: { id } }),
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      selectedQuote = result.data.getQuote as Quote;
    } catch (err) { console.error(err); } 
    finally { loadingDetails = false; }
  }

  function openQuoteModal(quote: Quote): void {
    fetchQuoteDetails(quote.id).then(() => { isQuoteModalOpen = true; });
  }

  function closeQuoteModal(): void {
    isQuoteModalOpen = false;
    setTimeout(() => { selectedQuote = null; }, 300);
  }
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  <Navbar {user} />

  <div class="flex flex-1 overflow-hidden">
    <!-- SIDEBAR -->
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar {user} />
    </aside>

    <!-- MAIN -->
    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex items-center gap-4 mb-8 relative z-10">
        <div class="p-3 bg-blue-600/10 rounded-xl text-blue-500 border border-blue-500/20">
          <TrendingUp class="w-6 h-6" />
        </div>
        <div>
          <h1 class="text-2xl font-semibold tracking-tight">Sales Dashboard</h1>
          <p class="text-gray-400 text-sm mt-0.5">Manage client negotiations and active quotes.</p>
        </div>
      </div>

      <!-- QUOTES CARD -->
      <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl overflow-hidden relative z-10 min-h-[500px]">
        <div class="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 class="text-lg font-medium text-white flex items-center gap-2">
            <FileText class="w-4 h-4 text-gray-400" />
            My Active Quotes
          </h2>
        </div>
        
        <div class="p-2">
          <Quotes 
            userId={user.id} 
            role={user.role}
            on:openDetails={(e) => openQuoteModal(e.detail as Quote)} 
          />
        </div>
      </div>
    </main>
  </div>
</div>

{#if isQuoteModalOpen && selectedQuote}
  <QuoteDetailsModal details={selectedQuote} loading={loadingDetails} user={user} workflow="quotes" on:close={closeQuoteModal} />
{/if}