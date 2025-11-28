<script lang="ts">
  import { auth } from '$lib/stores/auth';
  import { gql } from '$lib/api';
  
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Users from '../../components/Users.svelte';
  import UserDetailsModal from '../../components/UserDetailsModal.svelte';

  // Reactive User
  $: user = $auth.user;

  let isUserModalOpen = false;
  let selectedUser: any = null;
  let loadingDetails = false;

  async function fetchUserDetails(id: string): Promise<void> {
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
      const data = await gql(query, { id });
      selectedUser = data.getUserById;
    } catch (err) {
      console.error(err);
    } finally {
      loadingDetails = false;
    }
  }

  async function openUserModal(partialUser: any) {
    isUserModalOpen = true;
    selectedUser = partialUser; // Show partial data instantly
    fetchUserDetails(partialUser.id); // Fetch full data
  }

  function closeUserModal() {
    isUserModalOpen = false;
    setTimeout(() => { selectedUser = null; }, 300);
  }
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  
  <Navbar />

  <div class="flex flex-1 overflow-hidden">
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar />
    </aside>

    <main class="flex-1 overflow-y-auto p-6 md:p-10 relative">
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
{#if isUserModalOpen && selectedUser && user}
  <UserDetailsModal 
    details={selectedUser} 
    loading={loadingDetails} 
    user={user} 
    on:close={closeUserModal} 
  />
{/if}