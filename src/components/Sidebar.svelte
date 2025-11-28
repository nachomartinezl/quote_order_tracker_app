<script lang="ts">
  import { page } from '$app/stores';
  import { 
    LayoutDashboard, 
    ClipboardList, 
    FolderKanban, 
    Users, 
    BarChart3, 
    History, 
    Settings, 
    LogOut,
    Factory,
    Building2
  } from "lucide-svelte";

  interface Link {
    href: string;
    label: string;
    icon: any;
  }

  interface User {
    name: string;
    role: 'admin' | 'sales' | 'purchases' | 'client';
  }

  export let user: User;

  const links: Record<User['role'], Link[]> = {
    admin: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/stats", label: "Analytics", icon: BarChart3 },
      { href: "/quotes", label: "Cotizaciones", icon: ClipboardList },
      { href: "/orders", label: "Ordenes", icon: FolderKanban },
      { href: "/clients", label: "Clientes", icon: Users },
      { href: "/users", label: "Usuarios", icon: Users }, // Different icon maybe?
      { href: "/logs", label: "System Logs", icon: History },
    ],
    sales: [
      { href: "/sales", label: "Dashboard", icon: LayoutDashboard },
      { href: "/quotes", label: "Cotizaciones", icon: ClipboardList },
      { href: "/orders", label: "Ordenes", icon: FolderKanban },
      { href: "/clients", label: "Clientes", icon: Users }
    ],
    purchases: [
      { href: "/purchases", label: "Dashboard", icon: LayoutDashboard },
      { href: "/orders", label: "Ordenes", icon: FolderKanban },
      { href: "/quotes", label: "Cotizaciones", icon: ClipboardList },
      { href: "/manufacturers", label: "Fabricantes", icon: Factory }
    ],
    client: [
      { href: "/client", label: "Portal", icon: LayoutDashboard },
      { href: "/quotes", label: "Mis Cotizaciones", icon: ClipboardList },
      { href: "/orders", label: "Mis Ordenes", icon: FolderKanban },
    ]
  };

  let roleLinks = links[user.role] || [];

  // Helper to check active route
  $: isActive = (path: string) => $page.url.pathname.startsWith(path);
</script>

<div class="h-full flex flex-col justify-between py-6 px-3 bg-[#111112]">
  
  <!-- TOP SECTION -->
  <div class="space-y-6">
    
    <!-- Optional: Mobile Logo could go here if needed -->
    
    <div>
      <h3 class="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
        Main Menu
      </h3>
      <ul class="space-y-1">
        {#each roleLinks as link}
          {@const active = isActive(link.href)}
          <li>
            <a
              href={link.href}
              class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
                {active 
                  ? 'bg-blue-600/10 text-blue-400' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'}"
            >
              <svelte:component 
                this={link.icon} 
                class="w-5 h-5 transition-colors {active ? 'text-blue-400' : 'text-gray-500 group-hover:text-white'}" 
              />
              <span>{link.label}</span>
              
              {#if active}
                <div class="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
              {/if}
            </a>
          </li>
        {/each}
      </ul>
    </div>

  </div>

  <!-- BOTTOM SECTION (Settings & Logout) -->
  <div>
    <h3 class="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
      Preferences
    </h3>
    <ul class="space-y-1">
      <li>
        <a href="/settings" class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors text-sm font-medium group">
          <Settings class="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
          <span>Settings</span>
        </a>
      </li>
      <li>
        <button class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors text-sm font-medium group">
          <LogOut class="w-5 h-5 text-gray-500 group-hover:text-red-400 transition-colors" />
          <span>Logout</span>
        </button>
      </li>
    </ul>
    
    <!-- Copyright / Version -->
    <div class="mt-6 px-4 text-xs text-gray-600">
      <p>WTS Hospitality</p>
      <p class="font-mono opacity-50">v1.0.4</p>
    </div>
  </div>

</div>