<script lang="ts">
  import { getContext } from 'svelte';
  import Navbar from '../../../components/Navbar.svelte';
  import Sidebar from '../../../components/Sidebar.svelte';

  const user = getContext('user') as import('$lib/stores/auth').User;
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  <Navbar />

  <div class="flex flex-1 overflow-hidden">
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <h1 class="text-2xl font-bold mb-6">Accountant Dashboard</h1>
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white p-4 rounded shadow">Orders Table</div>
        <div class="bg-white p-4 rounded shadow">Monthly Orders Graph</div>
        <div class="bg-white p-4 rounded shadow">Sales Reps Table</div>
        <div class="bg-white p-4 rounded shadow">Purchasers Table</div>
        <button class="bg-green-500 px-4 py-2 rounded mt-4">Generate Invoice</button>
      </div>
    </main>
  </div>
</div>
