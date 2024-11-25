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

  export let userId: string; // Required for user-based filtering
  export let role: "admin" | "sales" | "purchaser"; // User role
  export let clientId: string | null = null; // Optional client-based filtering

  const GET_QUOTES_QUERY = `
    query GetQuotes($userId: ID!, $role: String!, $clientId: ID) {
      getQuotes(userId: $userId, role: $role, clientId: $clientId) {
        id
        client {
          companyName
        }
        assignedSalesRep {
          name
        }
        assignedPurchaser {
          name
        }
        status
        totalAmount
      }
    }
  `;

  const columns = [
    { key: "client", label: "Client" },
    { key: "assignedSalesRep", label: "Sales Rep" },
    { key: "assignedPurchaser", label: "Purchaser" },
    { key: "totalAmount", label: "Total" },
    { key: "status", label: "Status" },
  ];

  const renderers = {
    status: StatusChip,
  };

  let quotes: Quote[] = [];
  let loading: boolean = true;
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

      quotes = result.data.getQuotes.map((quote: any) => ({
        ...quote,
        client: quote.client?.companyName || "N/A",
        assignedSalesRep: quote.assignedSalesRep?.name || "Unassigned",
        assignedPurchaser: quote.assignedPurchaser?.name || "Unassigned",
        totalAmount: `$${quote.totalAmount.toFixed(2)}`,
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

{#if loading}
  <p>Loading quotes...</p>
{:else if error}
  <p>Error: {error}</p>
{:else}
  <Table
    {columns}
    data={quotes}
    renderers={renderers}
    rowClickHandler={openDetails}
  />
{/if}
