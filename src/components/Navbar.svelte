<script lang="ts">
  import { Search, UserRound, FileText, ShoppingCart, UserPlus, Bell } from "lucide-svelte";
  import { auth } from '$lib/stores/auth'; // Import Store

  import QuoteForm from './QuoteForm.svelte';
  import OrderForm from './OrderForm.svelte';
  import UserForm from './UserForm.svelte';

  // Reactive User
  $: user = $auth.user;

  interface Button {
    label: string;
    action: 'quote' | 'order' | 'user';
    icon: any;
    color: string;
  }

  const buttons: Record<string, Button[]> = {
    admin: [
      { label: 'Cotización', action: 'quote', icon: FileText, color: 'hover:text-blue-400' },
      { label: 'Orden', action: 'order', icon: ShoppingCart, color: 'hover:text-green-400' },
      { label: 'Usuario', action: 'user', icon: UserPlus, color: 'hover:text-purple-400' }
    ],
    sales: [
      { label: 'Cotización', action: 'quote', icon: FileText, color: 'hover:text-blue-400' }
    ],
    purchases: [
      { label: 'Orden', action: 'order', icon: ShoppingCart, color: 'hover:text-green-400' }
    ],
    client: [
      { label: 'Cotización', action: 'quote', icon: FileText, color: 'hover:text-blue-400' }
    ]
  };

  let isQuoteFormOpen = false;
  let isOrderFormOpen = false;
  let isUserFormOpen = false;

  const actions = {
    quote: () => (isQuoteFormOpen = true),
    order: () => (isOrderFormOpen = true),
    user: () => (isUserFormOpen = true)
  };

  const closeModal = (form: 'quote' | 'order' | 'user') => {
    if (form === 'quote') isQuoteFormOpen = false;
    if (form === 'order') isOrderFormOpen = false;
    if (form === 'user') isUserFormOpen = false;
  };
</script>

<!-- NAVBAR UI -->
<nav class="sticky top-0 z-40 w-full bg-[#0D0D0E] border-b border-white/5 px-6 py-4 flex justify-between items-center">
  
  <!-- LEFT: LOGO -->
  <div class="flex items-center gap-6">
    <div class="relative group">
      <div class="absolute -inset-2 bg-blue-500/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition duration-500"></div>
      <img src="/logo.webp" alt="Logo" class="h-9 relative z-10 opacity-90 hover:opacity-100 transition" />
    </div>
    
    <!-- Search Bar -->
    <div class="hidden md:block h-6 w-px bg-white/10"></div>
    <div class="relative group hidden md:block">
      <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
      <input 
        type="text" 
        placeholder="Search..." 
        class="bg-[#1A1A1C] text-white pl-10 pr-4 py-2 rounded-lg border border-white/10 
               focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 focus:outline-none 
               text-sm w-64 transition-all placeholder:text-gray-500 shadow-sm"
      />
    </div>
  </div>

  <!-- RIGHT: ACTIONS -->
  {#if user}
    <div class="flex items-center gap-4">
      
      <div class="flex items-center gap-2 mr-2">
        {#each buttons[user.role] || [] as { label, action, icon, color }}
          <button 
            on:click={() => actions[action]()}
            class="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white
                   px-3 py-2 rounded-lg text-sm border border-white/5 transition-all duration-200 
                   active:scale-95 group"
          >
            <svelte:component this={icon} class="w-4 h-4 transition-colors {color}" />
            <span class="font-medium">{label}</span>
          </button>
        {/each}
      </div>

      <button class="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition relative">
        <Bell class="w-5 h-5" />
      </button>

      <div class="h-8 w-px bg-white/10"></div>

      <div class="flex items-center gap-3 pl-1">
        <div class="text-right hidden sm:block">
          <div class="text-sm font-medium text-white leading-none">{user.name}</div>
          <div class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mt-1">{user.role}</div>
        </div>
        <div class="h-9 w-9 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center shadow-lg">
          <UserRound class="w-5 h-5 text-gray-400" />
        </div>
      </div>
    </div>
  {/if}

</nav>

<!-- MODALS -->
{#if user}
  <QuoteForm 
    isOpen={isQuoteFormOpen} 
    userId={user.id} 
    role={user.role} 
    on:close={() => closeModal('quote')} 
  />
  <OrderForm 
    isOpen={isOrderFormOpen} 
    userId={user.id} 
    role={user.role} 
    on:close={() => closeModal('order')} 
  />
  <UserForm 
    isOpen={isUserFormOpen} 
    on:close={() => closeModal('user')} 
  />
{/if}