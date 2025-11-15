<script lang="ts">
  import QuoteForm from './QuoteForm.svelte';
  import OrderForm from './OrderForm.svelte';
  import UserForm from './UserForm.svelte';

  interface User {
    name: string;
    role: 'admin' | 'sales' | 'purchases' | 'client';
    id: string;
  }

  interface Button {
    label: string;
    action: 'quote' | 'order' | 'user';
  }

  export let user: User;

  const buttons: Record<User['role'], Button[]> = {
    admin: [
      { label: '+ Cotización', action: 'quote' },
      { label: '+ Orden', action: 'order' },
      { label: '+ Usuario', action: 'user' }
    ],
    sales: [
      { label: '+ Cotización', action: 'quote' },
    ],
    purchases: [
      { label: '+ Orden', action: 'order' }
    ],
    client: [
      { label: '+ Cotización', action: 'quote' }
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

<nav class="sticky top-0 bg-gray-800 text-white p-4 flex justify-between items-center z-50">
  <!-- Left Section: Logo -->
  <div class="flex items-center space-x-4">
    <img src="/logo.webp" alt="Logo" class="h-10" />
    <input type="text" placeholder="Search..." class="bg-gray-700 text-white p-2 rounded"/>
  </div>

  <!-- Right Section: Buttons and User Info -->
  <div class="flex items-center space-x-4">
    {#each buttons[user.role] as { label, action }}
      <button on:click={() => actions[action]()} class="bg-blue-500 px-4 py-2 rounded">
        {label}
      </button>
    {/each}
    <span>{user.name}</span>
  </div>
</nav>

<!-- Modals -->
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
<UserForm isOpen={isUserFormOpen} on:close={() => closeModal('user')} />
