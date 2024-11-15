<script>
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Graph from '../../components/Graph.svelte';
  import Table from '../../components/Table.svelte';
  import WorkersTable from '../../components/WorkersTable.svelte';

  const user = { name: "Admin" };
  const links = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/users", label: "Users" },
    { href: "/admin/roles", label: "Roles" },
    { href: "/admin/quotes", label: "Quotes" },
    { href: "/admin/orders", label: "Orders" },
    { href: "/admin/logs", label: "Logs" }
  ];

  // Data for the graph
  const labels = ['January', 'February', 'March', 'April', 'May'];
  const dataset = [50, 75, 100, 125, 150];

  // Data for the table
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'client', label: 'Client' },
    { key: 'status', label: 'Status' },
    { key: 'total', label: 'Total' }
  ];

  const data = [
    { id: 1, client: 'Client A', status: 'Pending', total: '$500' },
    { id: 2, client: 'Client B', status: 'Approved', total: '$750' },
    { id: 3, client: 'Client C', status: 'In Progress', total: '$1200' }
  ];

  const salesReps = [
    { id: 1, name: 'John Doe', role: 'Sales Rep', performance: 'Excellent' },
    { id: 2, name: 'Jane Smith', role: 'Sales Rep', performance: 'Good' },
    { id: 3, name: 'David Lee', role: 'Sales Rep', performance: 'Average' }
  ];

  const purchasers = [
    { id: 4, name: 'Alice Johnson', role: 'Purchaser', performance: 'Excellent' },
    { id: 5, name: 'Bob Brown', role: 'Purchaser', performance: 'Good' },
    { id: 6, name: 'Charlie White', role: 'Purchaser', performance: 'Average' }
  ];
</script>

<Navbar {user} />
<div class="flex">
  <Sidebar {links} />
  <main class="p-6 flex-1">
    <h1 class="text-2xl font-bold mb-6">Admin Dashboard</h1>
    <div class="grid grid-cols-2 gap-4">
      <!-- Quotes Table -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Quotes Table</h2>
        <Table {columns} {data} />
      </div>

      <!-- Monthly Sales Graph -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Monthly Sales Graph</h2>
        <Graph {labels} {dataset} />
      </div>

      <!-- Clients Table -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Clients Table</h2>
        <Table {columns} {data} />
      </div>

      <!-- Orders Table -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Orders Table</h2>
        <Table {columns} {data} />
      </div>

      <!-- Sales Representatives Table -->
      <div class="bg-white p-4 rounded shadow">
        <WorkersTable title="Sales Representatives" workers={salesReps} />
      </div>

      <!-- Purchasers Table -->
      <div class="bg-white p-4 rounded shadow">
        <WorkersTable title="Purchasers" workers={purchasers} />
      </div>
    </div>
  </main>
</div>
