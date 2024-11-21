<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";

  export let details: { [key: string]: any } | null = null; // Quote details object
  export let loading: boolean = false; // Loading state
  export let user: { role: string } | null = null; // User details (e.g., role)
  export let workflow: "quotes" | "orders" | null = null; // Workflow type

  const dispatch = createEventDispatcher();
  let actions: string[] = [];
  let fetchingActions = false;

  // Fetch available actions based on role, status, and workflow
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

  // Fetch actions on component mount
  onMount(fetchAvailableActions);
</script>

<div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
  <div class="bg-white p-6 rounded shadow-lg w-1/2 relative">
    <button on:click={closeModal} class="absolute top-4 right-4 text-gray-500">✕</button>

    {#if loading}
      <p>Loading details...</p>
    {:else if details}
      <h2 class="text-2xl font-bold mb-4">Quote Details</h2>
      <ul>
        {#each Object.entries(details) as [key, value]}
          <li><strong>{key}:</strong> {value}</li>
        {/each}
      </ul>

      <!-- Actions -->
      <div class="mt-4 flex gap-4">
        {#if fetchingActions}
          <p>Loading actions...</p>
        {:else if actions.length > 0}
          {#each actions as action}
            <button on:click={() => handleAction(action)} class="bg-blue-500 text-white px-4 py-2 rounded">
              {action.replace("_", " ")}
            </button>
          {/each}
        {:else}
          <p>No available actions.</p>
        {/if}
      </div>
    {:else}
      <p>No details available</p>
    {/if}
  </div>
</div>
