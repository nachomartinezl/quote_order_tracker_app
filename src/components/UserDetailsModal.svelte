<script lang="ts">
  import { createEventDispatcher } from "svelte";

  export let details: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;

  export let loading: boolean = false;

  const dispatch = createEventDispatcher();

  function closeModal() {
    dispatch("close");
  }
</script>

<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
  <div class="bg-white p-6 rounded shadow-lg w-1/2 relative">
    <button on:click={closeModal} class="absolute top-4 right-4 text-gray-500">✕</button>

    {#if loading}
      <p>Loading user details...</p>
    {:else if details}
      <h2 class="text-2xl font-bold mb-4">User Details</h2>
      <ul>
        <li><strong>Name:</strong> {details.name}</li>
        <li><strong>Email:</strong> {details.email}</li>
        <li><strong>Role:</strong> {details.role}</li>
      </ul>
    {:else}
      <p>No user details available.</p>
    {/if}
  </div>
</div>
