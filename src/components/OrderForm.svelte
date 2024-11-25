<script lang="ts">
  import { onMount } from 'svelte';
  import { createEventDispatcher } from 'svelte';

  interface Client {
    id: string;
    companyName: string;
  }

  export let isOpen: boolean = false;
  export let userId: string;
  export let role: string;

  const CREATE_ORDER_MUTATION = `
    mutation CreateOrder($clientId: ID!, $description: String, $deliveryDate: String) {
      createOrder(clientId: $clientId, description: $description, deliveryDate: $deliveryDate) {
        id
        status
      }
    }
  `;

  const GET_CLIENTS_QUERY = `
    query GetClients($userId: ID, $role: String!) {
      getClients(userId: $userId, role: $role) {
        id
        companyName
      }
    }
  `;

  const dispatch = createEventDispatcher();
  let clients: Client[] = [];
  let selectedClientId: string | null = null;
  let description: string = '';
  let deliveryDate: string = '';
  let error: string | null = null;

  // Fetch clients
  async function fetchClients(): Promise<void> {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: GET_CLIENTS_QUERY, variables: { userId, role } })
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      clients = result.data.getClients || [];
    } catch {
      error = 'Error fetching clients';
    }
  }

  // Create a new order
  async function createOrder(): Promise<void> {
    if (!selectedClientId) {
      error = 'Please select a client.';
      return;
    }
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: CREATE_ORDER_MUTATION,
          variables: {
            clientId: selectedClientId,
            description,
            deliveryDate
          }
        })
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      dispatch('close'); // Close modal after successful creation
    } catch (err) {
      error = err.message;
    }
  }

  function closeModal(): void {
    dispatch('close');
  }

  onMount(fetchClients);
</script>

{#if isOpen}
  <div class="modal-overlay" role="dialog" on:click={closeModal}>
    <div class="modal-content" on:click|stopPropagation>
      <h2 class="text-xl font-semibold mb-4">Create New Order</h2>
      {#if error}
        <p class="text-red-500">{error}</p>
      {/if}

      <!-- Client Selection -->
      <label for="clientSelect" class="block font-medium mb-2">Client:</label>
      <select id="clientSelect" bind:value={selectedClientId} class="w-full p-2 mb-4 border rounded">
        <option value="" disabled>Select a client</option>
        {#each clients as client}
          <option value={client.id}>{client.companyName}</option>
        {/each}
      </select>

      <!-- Description -->
      <label for="description" class="block font-medium mb-2">Description:</label>
      <textarea
        id="description"
        bind:value={description}
        placeholder="Enter order description"
        class="w-full p-2 mb-4 border rounded"
      ></textarea>

      <!-- Delivery Date -->
      <label for="deliveryDate" class="block font-medium mb-2">Delivery Date:</label>
      <input
        type="date"
        id="deliveryDate"
        bind:value={deliveryDate}
        class="w-full p-2 mb-4 border rounded"
      />

      <!-- Submit Buttons -->
      <div class="flex justify-end gap-4">
        <button on:click={createOrder} class="bg-green-500 text-white px-4 py-2 rounded">
          Create Order
        </button>
        <button on:click={closeModal} class="bg-gray-500 text-white px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
  }
  .modal-content {
    background: white;
    padding: 20px;
    border-radius: 8px;
    width: 500px;
    max-height: 80vh;
    overflow-y: auto;
  }
</style>
