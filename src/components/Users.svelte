<script lang="ts">
    import Table from "./Table.svelte";
    import { createEventDispatcher, onMount } from "svelte";
  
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
      } catch (err) {
        error = err instanceof Error ? err.message : "Unknown error";
      } finally {
        loading = false;
      }
    }
  
    onMount(fetchUsers);
  </script>
  
  {#if loading}
    <p>Loading users...</p>
  {:else if error}
    <p>Error: {error}</p>
  {:else}
    <Table
      columns={[
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" }
      ]}
      data={users}
      rowClickHandler={(user) => dispatch("openDetails", user)}
    />
  {/if}
  