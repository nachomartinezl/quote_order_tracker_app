<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import { Users, Mail, Shield, Loader2, UserCog } from "lucide-svelte";
  import { fade } from "svelte/transition";
  import Table from "./Table.svelte";
  import RoleBadge from "./RoleBadge.svelte"; // Import the new badge

  interface User {
    id: string;
    name: string;
    email: string;
    role: string;
  }

  const GET_USERS_QUERY = `
    query GetUsers {
      getUsers {
        id
        name
        email
        role
      }
    }
  `;

  export let rowClickHandler: (user: User) => void;

  let users: User[] = [];
  let loading = true;
  let error: string | null = null;

  const dispatch = createEventDispatcher();

  // Define columns with icons for headers (optional polish if Table supports it, otherwise text)
  const columns = [
    { key: "name", label: "User Name" },
    { key: "email", label: "Email Address" },
    { key: "role", label: "Access Level" }
  ];

  // Map the 'role' column to our RoleBadge component
  const renderers = {
    role: RoleBadge
  };

  async function fetchUsers(): Promise<void> {
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: GET_USERS_QUERY }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      users = result.data.getUsers;
    } catch (err: any) {
      error = err.message || "Unknown error";
    } finally {
      loading = false;
    }
  }

  onMount(fetchUsers);
</script>

<div class="h-full flex flex-col space-y-6" in:fade>
  
  <!-- HEADER -->
  <div class="flex items-end justify-between px-1">
    <div>
      <h1 class="text-2xl font-semibold text-white tracking-tight flex items-center gap-3">
        <Users class="w-6 h-6 text-blue-500" />
        Team Members
      </h1>
      <p class="text-gray-400 text-sm mt-1">Manage system access and user roles.</p>
    </div>
    
    <!-- Quick Stat -->
    {#if !loading && !error}
      <div class="px-4 py-2 bg-[#1A1A1C] border border-white/10 rounded-lg text-sm text-gray-300">
        <span class="text-white font-bold">{users.length}</span> Active Users
      </div>
    {/if}
  </div>

  <!-- CONTENT -->
  <div class="flex-1 min-h-[400px] relative">
    
    {#if loading}
      <!-- Loading State -->
      <div class="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
        <Loader2 class="w-8 h-8 animate-spin mb-3 text-blue-500" />
        <p class="text-sm font-medium">Loading user directory...</p>
      </div>

    {:else if error}
      <!-- Error State -->
      <div class="absolute inset-0 flex items-center justify-center p-6">
        <div class="bg-red-500/10 border border-red-500/20 rounded-xl p-6 max-w-md text-center">
          <Shield class="w-10 h-10 text-red-400 mx-auto mb-3" />
          <h3 class="text-white font-medium mb-1">Access Error</h3>
          <p class="text-red-300 text-sm">{error}</p>
          <button 
            on:click={fetchUsers}
            class="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg text-sm transition"
          >
            Retry
          </button>
        </div>
      </div>

    {:else}
      <!-- Table -->
      <Table
        {columns}
        data={users}
        {renderers}
        rowClickHandler={(user) => dispatch("openDetails", user)}
      />
    {/if}

  </div>
</div>