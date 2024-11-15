<script>
    import Navbar from '../../components/Navbar.svelte';
    import Sidebar from '../../components/Sidebar.svelte';
  
    const user = { name: "Purchaser" };
    const links = [
      { href: "/purchaser", label: "Dashboard" },
      { href: "/purchaser/quotes", label: "Quotes" },
      { href: "/purchaser/orders", label: "Orders" }
    ];
  </script>
  
  <Navbar {user} />
  <div class="flex">
    <Sidebar {links} />
    <main class="p-6 flex-1">
      <h1 class="text-2xl font-bold mb-6">Purchaser Dashboard</h1>
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white p-4 rounded shadow">Quotes Awaiting Supplier Negotiation</div>
        <div class="bg-white p-4 rounded shadow">My Monthly Orders Graph</div>
        <div class="bg-white p-4 rounded shadow">Clients Table</div>
        <div class="bg-white p-4 rounded shadow">My Orders Table</div>
        <button class="bg-blue-500 px-4 py-2 rounded mt-4">Claim Quote</button>
      </div>
    </main>
  </div>
  