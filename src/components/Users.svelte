<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import { Users, Mail, Shield, Loader2, UserCog } from "lucide-svelte";
  import { fade } from "svelte/transition";
  import Table from "./Table.svelte";
  import { gql } from "$lib/api";
  import RoleBadge from "./RoleBadge.svelte";
  import Loader from "./Loader.svelte";
  import ErrorMessage from "./ErrorMessage.svelte";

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
    loading = true;
    error = null;
    try {
      const data = await gql(GET_USERS_QUERY);
      users = data.getUsers;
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
      <Loader text="Loading user directory..." />
    {:else if error}
      <ErrorMessage message={error} onRetry={fetchUsers} />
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