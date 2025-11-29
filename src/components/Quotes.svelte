<script lang="ts">
  import { onMount, createEventDispatcher } from "svelte";
  import { gql } from "$lib/api"; // <-- IMPORT THE NEW HELPER
  import Table from "./Table.svelte";
  import StatusChip from "./StatusChip.svelte";

  export let userId: string;
  export let role: string;
  export let clientId: string | null = null; // Optional filter

  const GET_QUOTES = `
    query GetQuotes($userId: ID!, $role: String!, $clientId: ID) {
      getQuotes(userId: $userId, role: $role, clientId: $clientId) {
        id
        client { companyName }
        assignedSalesRep { name }
        assignedPurchaser { name }
        status
        totalAmount
        createdAt
      }
    }
  `;

  // ... columns config ...
  const columns = [
    { key: "clientName", label: "Client" },
    { key: "totalAmount", label: "Total" },
    { key: "salesRep", label: "Sales Rep" },
    { key: "status", label: "Status" },
    { key: "date", label: "Date" },
  ];
  
  const renderers = { status: StatusChip };
  const dispatch = createEventDispatcher();

  let quotes: any[] = [];
  let loading = true;
  let error: string | null = null;

  async function fetchQuotes() {
    loading = true;
    try {
      // CLEANER CALL: No fetch, no headers, just query + vars
      const data = await gql(GET_QUOTES, { userId, role, clientId });
      
      quotes = data.getQuotes.map((q: any) => ({
        ...q,
        clientName: q.client?.companyName || "Unknown",
        salesRep: q.assignedSalesRep?.name || "-",
        totalAmount: `$${q.totalAmount?.toFixed(2) || "0.00"}`,
        date: new Date(Number(q.createdAt)).toLocaleDateString()
      }));
    } catch (err: any) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  onMount(fetchQuotes);
</script>

<div class="h-full flex flex-col">
  {#if loading}
    <div class="p-8 text-center text-gray-500 animate-pulse">Loading quotes...</div>
  {:else if error}
    <div class="p-8 text-center text-red-400">Error: {error}</div>
  {:else}
    <Table 
      {columns} 
      data={quotes} 
      {renderers} 
      rowClickHandler={(row) => dispatch("openDetails", row)} 
    />
  {/if}
</div>