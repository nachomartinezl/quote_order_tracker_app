<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import { X, Package, Truck, Loader2, ArrowRight } from "lucide-svelte";
  import { fade, fly } from "svelte/transition";
  import StatusChip from "./StatusChip.svelte"; // Reusing your component

  export let details: Record<string, any> | null = null;
  export let loading = false;
  export let user: { role: string } | null = null;
  
  const dispatch = createEventDispatcher();
  let actions: string[] = [];
  let fetchingActions = false;

  async function fetchAvailableActions() {
    if (!details?.status || !user?.role) return;

    fetchingActions = true;
    try {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query GetAvailableActions($workflow: String!, $status: String!, $role: String!) {
              getAvailableActions(workflow: $workflow, status: $status, role: $role)
            }
          `,
          variables: { workflow: "orders", status: details.status, role: user.role }
        })
      });

      const result = await res.json();
      actions = result.data?.getAvailableActions || [];
    } catch (err) {
      console.error(err);
    } finally {
      fetchingActions = false;
    }
  }

  function handleAction(action: string) {
    console.log("EXECUTE ORDER ACTION →", action);
  }

  function formatLabel(key: string): string {
    return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").trim();
  }

  onMount(fetchAvailableActions);

  const isHiddenKey = (key: string) => ['id', 'products', '__typename', 'client', 'createdBy', 'assignedPurchaser', 'status', 'deliveryDate', 'trackingNumber'].includes(key);
</script>

{#if details}
<div class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" transition:fade>
  <div 
    class="w-full max-w-2xl bg-[#111112] border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
    transition:fly={{ y: 20 }}
  >

    <!-- HEADER -->
    <div class="flex items-center justify-between p-6 border-b border-white/5">
      <div class="flex items-center gap-3">
        <div class="p-2 bg-green-500/10 rounded-lg text-green-400">
          <Package class="w-5 h-5" />
        </div>
        <div>
          <h2 class="text-xl font-semibold text-white">Order Details</h2>
          <p class="text-xs text-gray-500 font-mono mt-0.5">#{details.id.slice(-8)}</p>
        </div>
      </div>
      <button on:click={() => dispatch("close")} class="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition">
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- BODY -->
    <div class="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
      
      {#if loading}
        <div class="flex justify-center py-10"><Loader2 class="w-8 h-8 animate-spin text-green-500" /></div>
      {:else}
      
        <!-- 1. STATUS & TRACKING -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Status (Updated) -->
          <div class="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
            <span class="text-xs font-bold text-gray-500 uppercase mb-2">Status</span>
            <div class="flex">
               <!-- Using your StatusChip here -->
               <StatusChip status={details.status} />
            </div>
          </div>

          <!-- Tracking -->
          <div class="bg-[#1A1A1C] p-4 rounded-xl border border-white/5 flex flex-col justify-between">
            <div class="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase mb-1">
              <Truck class="w-3.5 h-3.5" /> Tracking Number
            </div>
            <div class="font-mono text-lg text-blue-400 truncate">
              {details.trackingNumber || "Pending"}
            </div>
          </div>
        </div>

        <!-- 2. INFO GRID -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div class="col-span-2 md:col-span-1 p-3 border-l-2 border-green-500/30 pl-4 bg-white/[0.02]">
            <div class="text-xs text-gray-500 uppercase mb-1">Client</div>
            <div class="text-white font-medium">{details.client?.companyName || "N/A"}</div>
          </div>

          <div class="p-3 border-l-2 border-green-500/30 pl-4 bg-white/[0.02]">
            <div class="text-xs text-gray-500 uppercase mb-1">Delivery</div>
            <div class="text-white font-medium">
               {details.deliveryDate ? new Date(details.deliveryDate).toLocaleDateString() : "-"}
            </div>
          </div>

          <div class="p-3 border-l-2 border-green-500/30 pl-4 bg-white/[0.02]">
            <div class="text-xs text-gray-500 uppercase mb-1">Purchaser</div>
            <div class="text-white font-medium">{details.assignedPurchaser?.name || "Unassigned"}</div>
          </div>
        </div>

        <!-- 3. ADDITIONAL INFO -->
        <div class="space-y-3 pt-4 border-t border-white/5">
          <h3 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Order Meta</h3>
          <div class="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            {#each Object.entries(details) as [key, value]}
              {#if !isHiddenKey(key) && value !== null}
                <div class="flex flex-col">
                  <span class="text-gray-600 text-[10px] uppercase mb-0.5">{formatLabel(key)}</span>
                  <span class="text-gray-300">{value}</span>
                </div>
              {/if}
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <!-- FOOTER ACTIONS -->
    <div class="p-6 border-t border-white/5 bg-[#1A1A1C]/50 rounded-b-2xl">
      {#if fetchingActions}
        <div class="flex items-center gap-2 text-sm text-gray-400">
          <Loader2 class="w-4 h-4 animate-spin" /> Retrieving options...
        </div>
      {:else if actions.length > 0}
        <div class="flex flex-wrap gap-3 justify-end">
          {#each actions as action}
            <button
              on:click={() => handleAction(action)}
              class="group flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-lg transition-all shadow-lg shadow-green-900/20"
            >
              {action.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase())}
              <ArrowRight class="w-3.5 h-3.5 opacity-50 group-hover:translate-x-0.5 transition-transform" />
            </button>
          {/each}
        </div>
      {:else}
        <p class="text-sm text-gray-500 text-right">No pending actions.</p>
      {/if}
    </div>

  </div>
</div>
{/if}

<style>
  .custom-scrollbar::-webkit-scrollbar { width: 6px; }
  .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
  .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
</style>