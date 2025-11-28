<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import Table from "./Table.svelte";
  import StatusChip from "./StatusChip.svelte";

  type Quote = {
    id: string;
    client: { companyName: string };
    assignedSalesRep?: { name: string };
    assignedPurchaser?: { name: string };
    status: string;
    totalAmount: number;
  };

  export let userId: string;
  export let role: "admin" | "sales" | "purchaser";
  export let clientId: string | null = null;

  const GET_QUOTES_QUERY = `
    query GetQuotes($userId: ID!, $role: String!, $clientId: ID) {
      getQuotes(userId: $userId, role: $role, clientId: $clientId) {
        id
        client { companyName }
        assignedSalesRep { name }
        assignedPurchaser { name }
        status
        totalAmount
      }
    }
  `;

  const columns = [
    { key: "client", label: "Cliente" },
    { key: "assignedSalesRep", label: "Vendedor" },
    { key: "assignedPurchaser", label: "Comprador" },
    { key: "totalAmount", label: "Total" },
    { key: "status", label: "Status" },
  ];

  const renderers = { status: StatusChip };

  let quotes: Quote[] = [];
  let loading = true;
  let error: string | null = null;

  const dispatch = createEventDispatcher();

  async function fetchQuotes(): Promise<void> {
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: GET_QUOTES_QUERY,
          variables: { userId, role, clientId },
        }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      quotes = result.data.getQuotes.map((q: any) => ({
        ...q,
        client: q.client?.companyName || "N/A",
        assignedSalesRep: q.assignedSalesRep?.name || "Unassigned",
        assignedPurchaser: q.assignedPurchaser?.name || "Unassigned",
        totalAmount: `$${q.totalAmount.toFixed(2)}`,
      }));
    } catch (err) {
      error = err instanceof Error ? err.message : "Unknown error";
    } finally {
      loading = false;
    }
  }

  function openDetails(quote: Quote): void {
    dispatch("openDetails", quote);
  }

  onMount(fetchQuotes);
</script>

<!-- WRAPPER -->
<div class="text-gray-300 text-sm">

  {#if loading}
    <div class="py-10 text-center text-gray-400 animate-pulse">Cargando cotizaciones…</div>

  {:else if error}
    <div class="py-10 text-center text-red-400">{error}</div>

  {:else}
    <div class="rounded-lg overflow-hidden">
      <Table
        {columns}
        data={quotes}
        renderers={renderers}
        rowClickHandler={openDetails}
      />
    </div>
  {/if}

</div>
