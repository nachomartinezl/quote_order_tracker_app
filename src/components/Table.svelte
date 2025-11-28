<script lang="ts">
  import { Search, Inbox } from "lucide-svelte";
  import { fade } from "svelte/transition";

  export let columns = [];
  export let data = [];
  export let renderers: Record<string, any> = {};
  export let rowClickHandler: (row: any) => void;

  let searchQuery = "";
  let filteredData = data;

  // Reactive Search Logic
  $: {
    if (searchQuery) {
      filteredData = data.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      filteredData = data;
    }
  }
</script>

<!-- CONTROL BAR -->
<div class="mb-4 relative group max-w-md">
  <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
  <input
    type="text"
    placeholder="Search records..."
    bind:value={searchQuery}
    class="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A1A1C] text-white border border-white/10 
           focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 focus:outline-none 
           text-sm placeholder:text-gray-500 transition-all shadow-sm"
  />
</div>

<!-- TABLE WRAPPER -->
<div class="rounded-xl border border-white/10 bg-[#111112] overflow-hidden flex flex-col h-full max-h-[800px]"> <!-- Set max-h as needed -->
  
  <div class="overflow-x-auto overflow-y-auto custom-scrollbar">
    <table class="w-full text-sm text-left">
      
      <!-- STICKY HEADER -->
      <thead class="bg-[#1A1A1C] text-gray-400 text-xs uppercase tracking-wider sticky top-0 z-10 shadow-sm">
        <tr>
          {#each columns as col}
            <th class="px-6 py-4 font-semibold whitespace-nowrap bg-[#1A1A1C]"> <!-- bg needed for sticky -->
              {col.label}
            </th>
          {/each}
        </tr>
      </thead>

      <!-- BODY -->
      <tbody class="divide-y divide-white/5">
        {#if filteredData.length > 0}
          {#each filteredData as row}
            <tr
              class="hover:bg-white/[0.02] transition-colors cursor-pointer group"
              on:click={() => rowClickHandler(row)}
            >
              {#each columns as col}
                <td class="px-6 py-4 whitespace-nowrap text-gray-300 group-hover:text-gray-100 transition-colors">
                  {#if renderers[col.key]}
                    <!-- Dynamic Component Rendering -->
                    <svelte:component
                      this={renderers[col.key]}
                      status={row[col.key]}
                    />
                  {:else}
                    {row[col.key]}
                  {/if}
                </td>
              {/each}
            </tr>
          {/each}
        {:else}
          <!-- EMPTY STATE -->
          <tr>
            <td colspan={columns.length} class="py-12 text-center">
              <div class="flex flex-col items-center justify-center text-gray-500" in:fade>
                <Inbox class="w-10 h-10 mb-3 opacity-20" />
                <p class="text-sm">No results found matching "{searchQuery}"</p>
              </div>
            </td>
          </tr>
        {/if}
      </tbody>
    </table>
  </div>
</div>

<style>
  /* 
   * DARK SCROLLBARS 
   * This removes the "white stuff" (default scrollbar) 
   * and replaces it with a slim, dark theme scrollbar.
   */
  .custom-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #111112; /* Matches container bg */
  }

  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #333;
    border-radius: 4px;
    border: 2px solid #111112; /* Padding effect */
  }

  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #4b4b4b;
  }

  /* For Firefox */
  .custom-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: #333 #111112;
  }
</style>