<script>
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Graph from '../../components/Graph.svelte';
  import Quotes from '../../components/Quotes.svelte';
  import SalesReps from '../../components/SalesReps.svelte';
  import Purchasers from '../../components/Purchasers.svelte';
  import Clients from '../../components/Clients.svelte';
  import Orders from '../../components/Orders.svelte';

  const user = { name: "Admin" };

  // Sidebar links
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
        <Quotes />
      </div>

      <!-- Monthly Sales Graph -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Monthly Sales Graph</h2>
        <Graph {labels} {dataset} />
      </div>

      <!-- Clients Table (Dynamically Fetched) -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Clients Table</h2>
        <Clients />
      </div>

      <!-- Orders Table (Dynamically Fetched) -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Orders Table</h2>
        <Orders />
      </div>

       <!-- Sales Representatives Table (Dynamically Fetched) -->
       <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Sales Representatives</h2>
        <SalesReps />
      </div>

      <!-- Purchasers Table (Dynamically Fetched) -->
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">Purchasers</h2>
        <Purchasers />
      </div>
      
    </div>
  </main>
</div>
