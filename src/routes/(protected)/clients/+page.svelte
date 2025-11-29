<script lang="ts">
  import { Building2, Plus, Search } from "lucide-svelte";
  import Navbar from "../../../components/Navbar.svelte";
  import Sidebar from "../../../components/Sidebar.svelte";
  import ClientsTable from "../../../components/Clients.svelte";
  import { getUser } from "$lib/contexts/user";

  // --- INTERFACES ---
  interface Client {
    id: string;
    companyName: string;
    email: string;
    phone: string;
    address: string;
  }

  const user = getUser();

  let isClientModalOpen = false;

  function openClientModal(client: Client): void {
    // Logic to open detail modal if needed, or navigate to [id]
    // For this example, we might just let the table handle navigation 
    // or log the action.
    console.log("Open client:", client);
  }
</script>

<!-- LAYOUT -->
<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  
  <Navbar />

  <div class="flex flex-1 overflow-hidden">
    
    <!-- SIDEBAR -->
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar />
    </aside>

    <!-- MAIN -->
    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      
      <!-- Texture -->
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-blue-600/10 rounded-xl text-blue-500 border border-blue-500/20">
            <Building2 class="w-6 h-6" />
          </div>
          <div>
            <h1 class="text-2xl font-semibold tracking-tight">Client Directory</h1>
            <p class="text-gray-400 text-sm mt-0.5">Manage relationships and company accounts.</p>
          </div>
        </div>

        <button class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-blue-900/20">
          <Plus class="w-4 h-4" />
          <span>Add Company</span>
        </button>
      </div>

      <!-- CONTENT CARD -->
      <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl p-1 relative z-10 overflow-hidden min-h-[500px]">
        {#if user}
          <ClientsTable
            userId={user.id}
            role={user.role}
            on:openDetails={(e) => openClientModal(e.detail)}
          />
        {/if}
      </div>

    </main>
  </div>
</div>