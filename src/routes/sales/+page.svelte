<script>
    import Navbar from '../../components/Navbar.svelte';
    import Sidebar from '../../components/Sidebar.svelte';
  
    const user = { name: "Sales Rep" };
    const links = [
      { href: "/sales", label: "Dashboard" },
      { href: "/sales/quotes", label: "Quotes" },
      { href: "/sales/orders", label: "Orders" }
    ];
  </script>
  
  <Navbar {user} />
  <div class="flex">
    <Sidebar {links} />
    <main class="p-6 flex-1">
      <h1 class="text-2xl font-bold mb-6">Sales Rep Dashboard</h1>
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white p-4 rounded shadow">My Quotes Table</div>
        <div class="bg-white p-4 rounded shadow">My Monthly Sales Graph</div>
        <div class="bg-white p-4 rounded shadow">My Clients Table</div>
        <div class="bg-white p-4 rounded shadow">Orders Table</div>
      </div>
    </main>
  </div>
  