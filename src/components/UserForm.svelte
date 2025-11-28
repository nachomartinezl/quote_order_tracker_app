<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import { X, UserPlus, User, Mail, Shield, Loader2, Save } from 'lucide-svelte';
  import { fade, fly } from 'svelte/transition';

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
  let role = 'sales'; // Default to sales
  let error: string | null = null;
  let isSubmitting = false;

  async function createUser() {
    error = null;
    if (!name || !email) {
      error = "All fields are required.";
      return;
    }

    isSubmitting = true;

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
      
      // Success
      dispatch('close');
      // Reset form
      name = '';
      email = '';
      role = 'sales';
    } catch (err: any) {
      error = err.message || "Failed to create user.";
    } finally {
      isSubmitting = false;
    }
  }
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div
    transition:fade={{ duration: 200 }}
    class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    on:click={() => dispatch('close')}
  >
    <!-- Modal Container -->
    <div
      transition:fly={{ y: 20, duration: 300 }}
      class="w-full max-w-md bg-[#111112] text-white rounded-2xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
      on:click|stopPropagation
    >
      
      <!-- HEADER -->
      <div class="flex items-center justify-between p-6 border-b border-white/5">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-purple-500/10 rounded-lg text-purple-400">
            <UserPlus class="w-5 h-5" />
          </div>
          <div>
            <h2 class="text-xl font-semibold tracking-tight">Add Team Member</h2>
            <p class="text-xs text-gray-500 mt-0.5">Create account credentials.</p>
          </div>
        </div>
        <button 
          on:click={() => dispatch('close')}
          class="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- BODY -->
      <div class="p-6 space-y-5">

        {#if error}
          <div class="p-3 bg-red-500/10 border border-red-500/20 text-red-200 rounded-lg text-sm flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            {error}
          </div>
        {/if}

        <!-- NAME INPUT -->
        <div class="space-y-1.5">
          <label for="name" class="text-xs font-medium text-gray-400 uppercase tracking-wide">Full Name</label>
          <div class="relative group">
            <User class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
            <input
              id="name"
              type="text"
              placeholder="e.g. Jane Doe"
              bind:value={name}
              class="w-full bg-[#1A1A1C] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
            />
          </div>
        </div>

        <!-- EMAIL INPUT -->
        <div class="space-y-1.5">
          <label for="email" class="text-xs font-medium text-gray-400 uppercase tracking-wide">Email Address</label>
          <div class="relative group">
            <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
            <input
              id="email"
              type="email"
              placeholder="jane@company.com"
              bind:value={email}
              class="w-full bg-[#1A1A1C] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
            />
          </div>
        </div>

        <!-- ROLE SELECT -->
        <div class="space-y-1.5">
          <label for="role" class="text-xs font-medium text-gray-400 uppercase tracking-wide">Access Role</label>
          <div class="relative group">
            <Shield class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
            <select
              id="role"
              bind:value={role}
              class="w-full bg-[#1A1A1C] border border-white/10 rounded-lg pl-10 pr-8 py-2.5 text-white appearance-none focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all cursor-pointer"
            >
              <option value="sales">Sales Representative</option>
              <option value="purchases">Purchasing Agent</option>
              <option value="admin">Administrator</option>
              <option value="client">Client Portal Access</option>
            </select>
            <!-- Custom Arrow -->
            <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

      </div>

      <!-- FOOTER -->
      <div class="p-6 border-t border-white/5 bg-[#1A1A1C]/50 flex justify-end gap-3">
        <button
          type="button"
          on:click={() => dispatch('close')}
          disabled={isSubmitting}
          class="px-4 py-2 bg-transparent hover:bg-white/5 text-gray-300 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          on:click={createUser}
          disabled={isSubmitting}
          class="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-purple-900/20 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {#if isSubmitting}
            <Loader2 class="w-4 h-4 animate-spin" /> Creating...
          {:else}
            <Save class="w-4 h-4" /> Create Account
          {/if}
        </button>
      </div>

    </div>
  </div>
{/if}

<style>
  /* Fix for Dark Mode Dropdowns */
  select option {
    background-color: #1A1A1C;
    color: white;
    padding: 10px;
  }
</style>