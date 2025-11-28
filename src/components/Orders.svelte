<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import Table from "./Table.svelte";
  import StatusChip from "./StatusChip.svelte";

  type Order = {
    id: string;
    client: { companyName: string };
    assignedPurchaser?: string;
    status: string;
    deliveryDate?: string;
    trackingNumber?: string;
    totalAmount: number;
  };

  export let userId: string;
  export let role: "admin" | "sales" | "purchaser";
  export let clientId: string | null = null;

  const GET_ORDERS_QUERY = `
    query GetOrders($userId: ID!, $role: String!, $clientId: ID) {
      getOrders(userId: $userId, role: $role, clientId: $clientId) {
        id
        client { companyName }
        assignedPurchaser { name }
        status
        deliveryDate
        trackingNumber
        totalAmount
      }
    }
  `;

  const columns = [
    { key: "client", label: "Cliente" },
    { key: "assignedPurchaser", label: "Comprador" },
    { key: "deliveryDate", label: "Fecha de Entrega" },
    { key: "trackingNumber", label: "Tracking" },
    { key: "totalAmount", label: "Total" },
    { key: "status", label: "Status" },
  ];

  const renderers = { status: StatusChip };

  let orders: Order[] = [];
  let loading = true;
  let error: string | null = null;

  const dispatch = createEventDispatcher();

  async function fetchOrders(): Promise<void> {
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: GET_ORDERS_QUERY,
          variables: { userId, role, clientId },
        }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      orders = result.data.getOrders.map((o: any) => ({
        ...o,
        client: o.client?.companyName || "N/A",
        assignedPurchaser: o.assignedPurchaser?.name || "Unassigned",
        deliveryDate: o.deliveryDate ? new Date(o.deliveryDate).toLocaleDateString() : "N/A",
        trackingNumber: o.trackingNumber || "N/A",
        totalAmount: `$${o.totalAmount.toFixed(2)}`,
      }));
    } catch (err) {
      error = err instanceof Error ? err.message : "Unknown error";
    } finally {
      loading = false;
    }
  }

  function openDetails(order: Order): void {
    dispatch("openDetails", order);
  }

  onMount(fetchOrders);
</script>

<div class="text-gray-300 text-sm">

  {#if loading}
    <div class="py-10 text-center text-gray-400 animate-pulse">Cargando ordenes…</div>

  {:else if error}
    <div class="py-10 text-center text-red-400">{error}</div>

  {:else}
    <div class="rounded-lg overflow-hidden">
      <Table
        {columns}
        data={orders}
        renderers={renderers}
        rowClickHandler={openDetails}
      />
    </div>
  {/if}

</div>
