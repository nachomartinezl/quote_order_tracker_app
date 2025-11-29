<script lang="ts">
  import { onMount, createEventDispatcher } from "svelte";
  import { gql } from "$lib/api"; // <-- IMPORT
  import Table from "./Table.svelte";
  import StatusChip from "./StatusChip.svelte";

  export let userId: string;
  export let role: string;
  export let clientId: string | null = null;

  const GET_ORDERS = `
    query GetOrders($userId: ID!, $role: String!, $clientId: ID) {
      getOrders(userId: $userId, role: $role, clientId: $clientId) {
        id
        client { companyName }
        assignedPurchaser { name }
        status
        totalAmount
        deliveryDate
        trackingNumber
      }
    }
  `;

  const columns = [
    { key: "clientName", label: "Client" },
    { key: "totalAmount", label: "Value" },
    { key: "purchaser", label: "Purchaser" },
    { key: "tracking", label: "Tracking" },
    { key: "status", label: "Status" },
  ];

  const renderers = { status: StatusChip };
  const dispatch = createEventDispatcher();

  let orders: any[] = [];
  let loading = true;
  let error: string | null = null;

  async function fetchOrders() {
    loading = true;
    try {
      const data = await gql(GET_ORDERS, { userId, role, clientId });
      
      orders = data.getOrders.map((o: any) => ({
        ...o,
        clientName: o.client?.companyName || "N/A",
        purchaser: o.assignedPurchaser?.name || "Unassigned",
        tracking: o.trackingNumber || "-",
        totalAmount: `$${o.totalAmount?.toFixed(2) || "0.00"}`
      }));
    } catch (err: any) {
      error = err.message;
    } finally {
      loading = false;
    }
  }

  onMount(fetchOrders);
</script>

<div class="h-full flex flex-col">
  {#if loading}
    <div class="p-8 text-center text-gray-500 animate-pulse">Loading orders...</div>
  {:else if error}
    <div class="p-8 text-center text-red-400">Error: {error}</div>
  {:else}
    <Table 
      {columns} 
      data={orders} 
      {renderers} 
      rowClickHandler={(row) => dispatch("openDetails", row)} 
    />
  {/if}
</div>