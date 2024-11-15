<script>
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';

  const user = { name: "Accountant" };
  const links = [
    { href: "/accountant", label: "Dashboard" },
    { href: "/accountant/quotes", label: "Quotes" },
    { href: "/accountant/orders", label: "Orders" },
    { href: "/accountant/sales-reps", label: "Sales Reps" },
    { href: "/accountant/purchasers", label: "Purchasers" }
  ];
</script>

<Navbar {user} />
<div class="flex">
  <Sidebar {links} />
  <main class="p-6 flex-1">
    <h1 class="text-2xl font-bold mb-6">Accountant Dashboard</h1>
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-white p-4 rounded shadow">Orders Table</div>
      <div class="bg-white p-4 rounded shadow">Monthly Orders Graph</div>
      <div class="bg-white p-4 rounded shadow">Sales Reps Table</div>
      <div class="bg-white p-4 rounded shadow">Purchasers Table</div>
      <button class="bg-green-500 px-4 py-2 rounded mt-4">Generate Invoice</button>
    </div>
  </main>
</div>
