<script lang="ts">
  import { onMount } from "svelte";
  import Table from "./Table.svelte";

  const GET_CLIENTS_QUERY = `
query GetClients($userId: ID, $role: String!) {
  getClients(userId: $userId, role: $role) {
    id
    companyName
    contactPerson
    email
    phone
  }
}
  `;

  const columns = [
    { key: "companyName", label: "Company Name" },
    { key: "contactPerson", label: "Contact Person" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
  ];

  export let userId: string; // Required for user-based filtering
  export let role: "admin" | "sales" | "purchaser"; // User role
  let clients = [];
  let loading = true;
  let error: string | null = null;

  async function fetchClients(userId: string, role: string): Promise<void> {
  try {
    const response = await fetch("http://localhost:4000/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: GET_CLIENTS_QUERY,
        variables: { userId, role },
      }),
    });

    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);

    // Map the unified `getClients` query
    clients = result.data.getClients;
  } catch (err) {
    error = err instanceof Error ? err.message : "Unknown error";
  } finally {
    loading = false;
  }
}


  onMount(() => fetchClients(userId, role));
</script>

{#if loading}
  <p>Loading Clients...</p>
{:else if error}
  <p>Error: {error}</p>
{:else}
  <Table
    {columns}
    data={clients}
    rowClickHandler={(row) => (window.location.href = `/clients/${row.id}`)}
  />
{/if}
