<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import { X, Trash2, Plus, Loader2, Save, Calendar, User, Building2, Package } from "lucide-svelte";
  import { fade, fly } from "svelte/transition";

  // --- INTERFACES ---
  interface Client { id: string; companyName: string; }
  interface User { id: string; name: string; }
  interface Product { name: string; unitPrice: number; quantity: number; }

  export let isOpen = false;
  export let userId: string;
  export let role: string;

  const dispatch = createEventDispatcher();

  // --- GRAPHQL STRINGS ---
  const CREATE_QUOTE_MUTATION = `
    mutation CreateQuote(
      $clientId: ID!,
      $description: String,
      $deliveryEstimate: String,
      $products: [QuoteProductInput]!, 
      $assignedSalesRep: ID,
      $assignedPurchaser: ID
    ) {
      createQuote(
        clientId: $clientId,
        description: $description,
        deliveryEstimate: $deliveryEstimate,
        products: $products,
        assignedSalesRep: $assignedSalesRep,
        assignedPurchaser: $assignedPurchaser
      ) {
        id
        status
      }
    }
  `;

  const GET_DATA_QUERY = `
    query GetFormData($role: String!) {
      getClients(role: $role) {
        id
        companyName
      }
      salesReps: getUsersByRole(role: "sales") {
        id
        name
      }
      purchasers: getUsersByRole(role: "purchaser") {
        id
        name
      }
    }
  `;

  // --- STATE ---
  let clients: Client[] = [];
  let salesReps: User[] = [];
  let purchasers: User[] = [];
  
  let products: Product[] = [];
  let newProduct = { name: '', unitPrice: 0, quantity: 1 };

  let selectedClientId: string = "";
  let selectedSalesRepId: string = "";
  let selectedPurchaserId: string = "";
  let description = "";
  let deliveryEstimate = "";
  
  let error: string | null = null;
  let isSubmitting = false;
  let isLoadingData = true;

  // --- LOGIC ---
  onMount(async () => {
    try {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: GET_DATA_QUERY,
          variables: { role }
        })
      });
      const { data } = await res.json();
      
      clients = data?.getClients || [];
      salesReps = data?.salesReps || [];
      purchasers = data?.purchasers || [];
    } catch (e) {
      error = "Failed to load clients and users.";
    } finally {
      isLoadingData = false;
    }
  });

  function addProduct() {
    if (newProduct.name && newProduct.unitPrice > 0 && newProduct.quantity > 0) {
      products = [...products, { ...newProduct }];
      newProduct = { name: "", unitPrice: 0, quantity: 1 };
    }
  }

  function removeProduct(index: number) {
    products = products.filter((_, i) => i !== index);
  }

  async function createQuote() {
    error = null;
    if (!selectedClientId) return (error = "Please select a client.");
    if (products.length === 0) return (error = "Please add at least one product.");

    isSubmitting = true;

    try {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: CREATE_QUOTE_MUTATION,
          variables: {
            clientId: selectedClientId,
            description,
            deliveryEstimate,
            products,
            assignedSalesRep: role === "admin" ? selectedSalesRepId : userId,
            assignedPurchaser: selectedPurchaserId
          }
        })
      });

      const result = await res.json();
      if (result.errors) throw new Error(result.errors[0].message);

      dispatch("close");
    } catch (err: any) {
      error = err.message || "An unknown error occurred.";
    } finally {
      isSubmitting = false;
    }
  }

  $: formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div 
    transition:fade={{ duration: 200 }}
    class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
  >
    <!-- Modal Container -->
    <div 
      transition:fly={{ y: 20, duration: 300 }}
      class="bg-[#111112] border border-white/10 w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
    >
      
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-white/5">
        <div>
          <h2 class="text-xl font-semibold text-white">Create New Quote</h2>
          <p class="text-sm text-gray-400 mt-1">Fill in the details below to generate a quote.</p>
        </div>
        <button 
          on:click={() => dispatch("close")}
          class="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Scrollable Body -->
      <div class="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        
        {#if error}
          <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-lg text-sm flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            {error}
          </div>
        {/if}

        <!-- Section 1: Client & Dates -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Client -->
          <div class="space-y-2">
            <label class="text-xs font-medium text-gray-400 uppercase tracking-wide flex items-center gap-2">
              <Building2 class="w-3.5 h-3.5" /> Client
            </label>
            <div class="relative">
              <select 
                bind:value={selectedClientId}
                class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all cursor-pointer"
              >
                <option value="" disabled selected>Select a client...</option>
                {#each clients as c}
                  <option value={c.id}>{c.companyName}</option>
                {/each}
              </select>
              <!-- Arrow Icon -->
              <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <!-- Date -->
          <div class="space-y-2">
            <label class="text-xs font-medium text-gray-400 uppercase tracking-wide flex items-center gap-2">
              <Calendar class="w-3.5 h-3.5" /> Est. Delivery
            </label>
            <input 
              type="date" 
              bind:value={deliveryEstimate}
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all [color-scheme:dark]"
            />
          </div>
        </div>

        <!-- Description -->
        <div class="space-y-2">
          <label class="text-xs font-medium text-gray-400 uppercase tracking-wide">Description / Notes</label>
          <textarea 
            bind:value={description}
            rows="2"
            placeholder="Add any internal notes or project details..."
            class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 resize-none"
          ></textarea>
        </div>

        <!-- Section 2: Products -->
        <div class="space-y-4">
          <label class="text-xs font-medium text-gray-400 uppercase tracking-wide flex items-center gap-2">
            <Package class="w-3.5 h-3.5" /> Products
          </label>
          
          <div class="flex gap-2 items-start">
            <input 
              type="text" 
              placeholder="Product Name" 
              bind:value={newProduct.name}
              class="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600"
            />
            <div class="relative w-32">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input 
                type="number" 
                placeholder="0.00" 
                bind:value={newProduct.unitPrice}
                class="w-full bg-white/5 border border-white/10 rounded-lg pl-7 pr-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600"
              />
            </div>
            <input 
              type="number" 
              placeholder="Qty" 
              min="1"
              bind:value={newProduct.quantity}
              class="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600"
            />
            <button 
              on:click={addProduct}
              class="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg transition-colors flex items-center justify-center"
            >
              <Plus class="w-5 h-5" />
            </button>
          </div>

          <div class="rounded-lg border border-white/5 overflow-hidden">
            {#if products.length === 0}
              <div class="p-8 text-center bg-white/[0.02]">
                <p class="text-gray-500 text-sm">No products added yet.</p>
              </div>
            {:else}
              <table class="w-full text-sm text-left">
                <thead class="bg-white/5 text-gray-400 font-medium">
                  <tr>
                    <th class="px-4 py-3">Item</th>
                    <th class="px-4 py-3 text-right">Cost</th>
                    <th class="px-4 py-3 text-center">Qty</th>
                    <th class="px-4 py-3 text-right">Total</th>
                    <th class="w-10"></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/5">
                  {#each products as p, i}
                    <tr class="hover:bg-white/[0.02] transition-colors group">
                      <td class="px-4 py-3 text-white font-medium">{p.name}</td>
                      <td class="px-4 py-3 text-gray-300 text-right">{formatCurrency(p.unitPrice)}</td>
                      <td class="px-4 py-3 text-gray-300 text-center">{p.quantity}</td>
                      <td class="px-4 py-3 text-blue-300 font-medium text-right">{formatCurrency(p.unitPrice * p.quantity)}</td>
                      <td class="px-4 py-3 text-right">
                        <button 
                          on:click={() => removeProduct(i)}
                          class="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 class="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  {/each}
                </tbody>
                <tfoot class="bg-white/[0.02] border-t border-white/5">
                  <tr>
                    <td colspan="3" class="px-4 py-3 text-right text-gray-400 font-medium">Total Estimate</td>
                    <td class="px-4 py-3 text-right text-white font-bold text-lg">
                      {formatCurrency(products.reduce((acc, curr) => acc + (curr.unitPrice * curr.quantity), 0))}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            {/if}
          </div>
        </div>

        <!-- Section 3: Assignments -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
          {#if role === "admin"}
            <div class="space-y-2">
              <label class="text-xs font-medium text-gray-400 uppercase tracking-wide flex items-center gap-2">
                <User class="w-3.5 h-3.5" /> Sales Rep
              </label>
              <div class="relative">
                <select bind:value={selectedSalesRepId} class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer">
                  <option value="">Unassigned</option>
                  {#each salesReps as s}<option value={s.id}>{s.name}</option>{/each}
                </select>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          {/if}

          {#if role === "admin" || role === "sales"}
            <div class="space-y-2">
              <label class="text-xs font-medium text-gray-400 uppercase tracking-wide flex items-center gap-2">
                <User class="w-3.5 h-3.5" /> Purchaser
              </label>
              <div class="relative">
                <select bind:value={selectedPurchaserId} class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer">
                  <option value="">Unassigned</option>
                  {#each purchasers as p}<option value={p.id}>{p.name}</option>{/each}
                </select>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          {/if}
        </div>

      </div>

      <!-- Footer Actions -->
      <div class="p-6 border-t border-white/5 flex justify-end gap-3 bg-[#111112]">
        <button 
          on:click={() => dispatch("close")}
          disabled={isSubmitting}
          class="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button 
          on:click={createQuote} 
          disabled={isSubmitting}
          class="px-6 py-2.5 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50 flex items-center gap-2"
        >
          {#if isSubmitting}
            <Loader2 class="w-4 h-4 animate-spin" /> Creating...
          {:else}
            <Save class="w-4 h-4" /> Create Quote
          {/if}
        </button>
      </div>

    </div>
  </div>
{/if}

<style>
  /* Custom Scrollbar */
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  /* 
   * CRITICAL FIX for Dark Mode Dropdowns 
   * Forces the option menu background to be dark grey 
   * so it doesn't appear white on Windows/Chrome.
   */
  select option {
    background-color: #1A1A1C; /* Matches input bg */
    color: white;
  }
</style>