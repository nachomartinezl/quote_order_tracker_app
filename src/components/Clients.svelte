<script lang="ts">
  import { onMount } from "svelte";
  import Table from "./Table.svelte";
  import { gql } from "$lib/api";
  import Loader from "./Loader.svelte";
  import ErrorMessage from "./ErrorMessage.svelte";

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
    loading = true;
    error = null;
    try {
      const data = await gql(GET_CLIENTS_QUERY, { userId, role });
      clients = data.getClients;
    } catch (err) {
      error = err instanceof Error ? err.message : "Unknown error";
    } finally {
      loading = false;
    }
  }


  onMount(() => fetchClients(userId, role));
</script>

{#if loading}
  <Loader text="Loading clients..." />
{:else if error}
  <ErrorMessage message={error} onRetry={() => fetchClients(userId, role)} />
{:else}
  <Table
    {columns}
    data={clients}
    rowClickHandler={(row) => (window.location.href = `/clients/${row.id}`)}
  />
{/if}
