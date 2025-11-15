<script lang="ts">
  interface Link {
    href: string;
    label: string;
  }

  interface User {
    name: string;
    role: 'admin' | 'sales' | 'purchases'| 'client';
  }

  export let user: User;

  const links: Record<User['role'], Link[]> = {
    admin: [
      { href: "/admin", label: "Dashboard" },
      { href: "/stats", label: "Estadisticas" },
      { href: "/quotes", label: "Cotizaciones" },
      { href: "/orders", label: "Ordenes" },
      { href: "/clients", label: "Clientes" },
      { href: "/users", label: "Usuarios" },
      { href: "/logs", label: "Logs" },
    ],
    sales: [
      { href: "/sales", label: "Dashboard" },
      { href: "/quotes", label: "Cotizaciones" },
      { href: "/orders", label: "Ordenes" },
      { href: "/clients", label: "Clientes" }
    ],
    purchases: [
      { href: "/purchases", label: "Dashboard" },
      { href: "/orders", label: "Ordenes" },
      { href: "/quotes", label: "Cotizaciones" },
      { href: "/manufacturers", label: "Fabricantes" }
    ],
    client: [
      { href: "/orders", label: "Cotizaciones" },
      { href: "/quotes", label: "Ordenes" },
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
