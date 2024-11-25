<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import { statusColors } from "../utils/statusColors";

  export let details: { [key: string]: any } | null = null; // Declare type explicitly
  export let loading: boolean = false;
  export let user: { role: string } | null = null; // Declare user type explicitly
  export let workflow: "quotes" | "orders" | null = null; // Workflow as a union type

  const dispatch = createEventDispatcher();
  let actions: string[] = [];
  let fetchingActions = false;

  async function fetchAvailableActions(): Promise<void> {
    if (!workflow || !details?.status || !user?.role) return;

    fetchingActions = true;
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            query GetAvailableActions($workflow: String!, $status: String!, $role: String!) {
              getAvailableActions(workflow: $workflow, status: $status, role: $role)
            }
          `,
          variables: { workflow, status: details.status, role: user.role },
        }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      actions = result.data.getAvailableActions || [];
    } catch (err) {
      console.error("Error fetching actions:", err);
    } finally {
      fetchingActions = false;
    }
  }

  function handleAction(action: string): void {
    console.log(`Executing action: ${action} for`, details);
    // Add mutation logic for the action here
  }

  function closeModal(): void {
    dispatch("close");
  }

  onMount(fetchAvailableActions);
</script>
<div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
  <div class="bg-white p-6 rounded shadow-lg w-2/3 relative">
    <button on:click={closeModal} class="absolute top-4 right-4 text-gray-500 hover:text-black">✕</button>

    {#if loading}
      <p class="text-gray-700">Loading details...</p>
    {:else if details}
      <h2 class="text-2xl font-bold mb-4">Order Details</h2>

      <!-- Details Table -->
      <div class="border border-gray-300 rounded-lg overflow-hidden">
        {#each Object.entries(details) as [key, value]}
          <div class="flex items-center border-b border-gray-300">
            <!-- Field Name -->
            <div class="w-1/3 p-4 bg-gray-50 font-semibold capitalize border-r border-gray-300">
              {key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ")}
            </div>
            <!-- Field Value -->
            <div class="flex-1 p-4">
              {#if typeof value === "object" && value !== null}
                {#if value.companyName || value.name}
                  {value.companyName || value.name}
                {:else}
                  <span class="italic text-gray-500">Details unavailable</span>
                {/if}
              {:else}
                {#if key === "status"}
                  <span class={`px-2 py-1 rounded text-sm font-medium ${statusColors[value] || "bg-gray-300 text-black"}`}>
                    {value.replace(/_/g, " ")}
                  </span>
                {:else if key === "totalAmount"}
                  ${value.toFixed(2)}
                {:else if key === "deliveryDate"}
                  {new Date(value).toLocaleDateString()}
                {:else if key === "trackingNumber"}
                  <span class="text-blue-500 font-mono">{value}</span>
                {:else}
                  {value}
                {/if}
              {/if}
            </div>
          </div>
        {/each}
      </div>

      <!-- Actions -->
      <div class="mt-6">
        <h3 class="text-xl font-semibold mb-4">Actions</h3>
        <div class="flex gap-4 flex-wrap">
          {#if fetchingActions}
            <p class="text-gray-700">Loading actions...</p>
          {:else if actions.length > 0}
            {#each actions as action}
              <button
                on:click={() => handleAction(action)}
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
              >
                {action.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase())}
              </button>
            {/each}
          {:else}
            <p class="text-gray-500">No available actions.</p>
          {/if}
        </div>
      </div>
    {:else}
      <p class="text-gray-500">No details available</p>
    {/if}
  </div>
</div>
