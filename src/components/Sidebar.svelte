<script lang="ts">
  interface Link {
    href: string;
    label: string;
  }

  interface User {
    name: string;
    role: 'admin' | 'sales' | 'purchases';
  }

  export let user: User;

  const links: Record<User['role'], Link[]> = {
    admin: [
      { href: "/admin", label: "Dashboard" },
      { href: "/stats", label: "Stats" },
      { href: "/quotes", label: "Quotes" },
      { href: "/orders", label: "Orders" },
      { href: "/clients", label: "Clients" },
      { href: "/users", label: "Users" },
      { href: "/logs", label: "Logs" },
    ],
    sales: [
      { href: "/sales", label: "Dashboard" },
      { href: "/quotes", label: "Quotes" },
      { href: "/orders", label: "Orders" },
      { href: "/clients", label: "Clients" }
    ],
    purchases: [
      { href: "/purchases", label: "Dashboard" },
      { href: "/orders", label: "Orders" },
      { href: "/quotes", label: "Quotes" },
      { href: "/manufacturers", label: "Manufacturers" }
    ]
  };

  // Get role-specific links
  let roleLinks = links[user.role] || [];
</script>

<aside class="bg-gray-900 text-white w-64 min-h-screen p-4 fixed">
  <ul>
    {#each roleLinks as link}
      <li class="p-2 hover:bg-gray-700 rounded">
        <a href={link.href}>{link.label}</a>
      </li>
    {/each}
  </ul>
</aside>
