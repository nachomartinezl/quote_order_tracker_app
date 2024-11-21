<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const CREATE_USER_MUTATION = `
    mutation CreateUser($name: String!, $email: String!, $role: String!) {
      createUser(name: $name, email: $email, role: $role) {
        id
        name
        role
      }
    }
  `;

  export let isOpen = false;

  const dispatch = createEventDispatcher();
  let name = '';
  let email = '';
  let role = 'admin';
  let error = null;

  async function createUser() {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: CREATE_USER_MUTATION,
          variables: { name, email, role }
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
</script>

{#if isOpen}
  <div class="modal-overlay" role="dialog" on:click={closeModal}>
    <div class="modal-content" on:click|stopPropagation>
      <h2 class="text-xl font-semibold mb-4">Create New User</h2>
      {#if error}
        <p class="text-red-500">{error}</p>
      {/if}

      <input
        type="text"
        placeholder="Name"
        bind:value={name}
        class="w-full p-2 mb-4"
      />
      <input
        type="email"
        placeholder="Email"
        bind:value={email}
        class="w-full p-2 mb-4"
      />
      <select bind:value={role} class="w-full p-2 mb-4">
        <option value="admin">Admin</option>
        <option value="sales">Sales</option>
        <option value="purchases">Purchaser</option>
      </select>

      <div class="modal-footer">
        <button on:click={createUser} class="bg-blue-500 px-4 py-2 rounded text-white">Create User</button>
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
