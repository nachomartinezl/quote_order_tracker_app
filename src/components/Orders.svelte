<script lang="ts">
  import { createEventDispatcher, onMount } from "svelte";
  import Table from "./Table.svelte";

  type Order = {
    id: string;
    client: { companyName: string };
    assignedPurchaser?: string;
    status: string;
    deliveryDate?: string;
    trackingNumber?: string;
    totalAmount: number;
  };

  const GET_ORDERS_QUERY = `
    query GetOrdersByUser($userId: ID!, $role: String!) {
      getOrdersByUser(userId: $userId, role: $role) {
        id
        client {
          companyName
        }
        assignedPurchaser {
          name
        }
        status
        deliveryDate
        trackingNumber
        totalAmount
      }
    }
  `;

  const columns = [
    { key: "client", label: "Client" },
    { key: "assignedPurchaser", label: "Purchaser" },
    { key: "deliveryDate", label: "Delivery Date" },
    { key: "trackingNumber", label: "Tracking Number" },
    { key: "totalAmount", label: "Total" },
    { key: "status", label: "Status" },
  ];

  let orders: Order[] = [];
  let loading: boolean = true;
  let error: string | null = null;

  const dispatch = createEventDispatcher();
  const userId = "673a368cc4c104f06623268d";
  const role: "admin" = "admin";

  async function fetchOrders(): Promise<void> {
    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: GET_ORDERS_QUERY,
          variables: { userId, role },
        }),
      });
      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      orders = result.data.getOrdersByUser.map((order: any) => ({
        ...order,
        client: order.client?.companyName || "N/A",
        assignedPurchaser: order.assignedPurchaser?.name || "Unassigned",
        deliveryDate: order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : "N/A",
        trackingNumber: order.trackingNumber || "N/A",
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

{#if loading}
  <p>Loading orders...</p>
{:else if error}
  <p>Error: {error}</p>
{:else}
  <Table
    {columns}
    data={orders}
    rowClickHandler={openDetails}
  />
{/if}
