<script lang="ts">
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Users from '../../components/Users.svelte';
  import UserDetailsModal from '../../components/UserDetailsModal.svelte';

  // --- INTERFACES ---
  // Updated to match the strict types used in Navbar/Sidebar
  interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'sales' | 'purchases' | 'client';
  }

  // Mock User
  const currentUser: User = { 
    id: "1", 
    name: "Admin User", 
    role: "admin",
    email: "admin@wts.com" 
  };

  let isUserModalOpen = false;
  let selectedUser: User | null = null;
  let loadingDetails = false;

  // --- LOGIC ---
  async function fetchUserDetails(id: string): Promise<User | null> {
    const query = `
      query GetUserById($id: ID!) {
        getUserById(id: $id) {
          id
          name
          email
          role
        }
      }
    `;

    loadingDetails = true;
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { id } }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      return result.data.getUserById;
    } catch (err) {
      console.error("Error fetching user details:", err);
      return null;
    } finally {
      loadingDetails = false;
    }
  }

  async function openUserModal(partialUser: any) {
    // Open immediately
    isUserModalOpen = true;
    // Cast to User to satisfy type checker temporarily
    selectedUser = partialUser as User; 

    // Fetch full details
    const fullDetails = await fetchUserDetails(partialUser.id);
    if (fullDetails) {
      selectedUser = fullDetails;
    }
  }

  function closeUserModal() {
    isUserModalOpen = false;
    setTimeout(() => { selectedUser = null; }, 300);
  }
</script>

<!-- APP LAYOUT WRAPPER -->
<!-- ADDED: font-sans (This fixes the font issue) -->
<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  
  <Navbar user={currentUser} />

  <div class="flex flex-1 overflow-hidden">
    
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar user={currentUser} />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 md:p-10 relative">
      
      <!-- Texture -->
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto space-y-6 relative z-10">
        
        <!-- Users Table Card -->
        <div class="bg-[#111112] border border-white/10 rounded-2xl shadow-xl p-6 md:p-8">
          <Users rowClickHandler={(user) => openUserModal(user)} />
        </div>

      </div>
    </main>
  </div>

</div>

<!-- MODAL -->
{#if isUserModalOpen && selectedUser}
  <UserDetailsModal 
    details={selectedUser} 
    loading={loadingDetails} 
    user={currentUser} 
    on:close={closeUserModal} 
  />
{/if}