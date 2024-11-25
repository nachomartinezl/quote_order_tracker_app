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

  const CREATE_QUOTE_MUTATION = `
    mutation CreateQuote($clientId: ID!, $description: String, $totalAmount: Float, $deliveryEstimate: String) {
      createQuote(clientId: $clientId, description: $description, totalAmount: $totalAmount, deliveryEstimate: $deliveryEstimate) {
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
  let selectedClientId: string | undefined = '';
  let description: string = '';
  let deliveryEstimate: string = '';
  let error: string | null = null;

  async function fetchClients() {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: GET_CLIENTS_QUERY, variables: { userId, role } })
      });
      const result = await response.json();
      clients = result.data.getClients || [];
    } catch {
      error = 'Error fetching clients';
    }
  }

  async function createQuote() {
    if (!selectedClientId) {
      error = 'Please select a client.';
      return;
    }
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: CREATE_QUOTE_MUTATION,
          variables: {
            clientId: selectedClientId,
            description,
            totalAmount: 0,
            deliveryEstimate
          }
        })
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);
      dispatch('close');
    } catch (err) {
      error = err.message;
    }
  }

  function closeModal() {
    dispatch('close');
  }

  onMount(fetchClients);
</script>

{#if isOpen}
  <div class="modal-overlay" role="dialog" on:click={closeModal}>
    <div class="modal-content" on:click|stopPropagation>
      <h2 class="text-xl font-semibold mb-4">Create New Quote</h2>
      {#if error}
        <p class="text-red-500">{error}</p>
      {/if}

      <label for="clientSelect">Client:</label>
      <select id="clientSelect" bind:value={selectedClientId} class="w-full p-2 mb-4">
        <option value="" disabled>Select a client</option>
        {#each clients as client}
          <option value={client.id}>{client.companyName}</option>
        {/each}
      </select>

      <label for="description">Description:</label>
      <textarea
        id="description"
        bind:value={description}
        placeholder="Enter quote description"
        class="w-full p-2 mb-4"
      ></textarea>

      <label for="deliveryEstimate">Delivery Date:</label>
      <input
        type="date"
        id="deliveryEstimate"
        bind:value={deliveryEstimate}
        class="w-full p-2 mb-4"
      />

      <div class="modal-footer">
        <button on:click={createQuote} class="bg-green-500 px-4 py-2 rounded text-white">Create Quote</button>
        <button on:click={closeModal} class="bg-gray-500 px-4 py-2 rounded text-white ml-2">Cancel</button>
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
