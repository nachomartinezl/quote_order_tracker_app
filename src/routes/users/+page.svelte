<script lang="ts">
    import Navbar from '../../components/Navbar.svelte';
    import Sidebar from '../../components/Sidebar.svelte';
    import Users from '../../components/Users.svelte';
    import UserDetailsModal from '../../components/UserDetailsModal.svelte';
  
    interface User {
      id: string;
      name: string;
      email: string;
      role: string;
    }
  
    const user: User = {name: "Admin", role: "admin" };
  
    let isUserModalOpen = false;
    let selectedUser: User | null = null; // Allow null for safety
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
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { id } }),
    });

    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);

    selectedUser = result.data.getUserById as User;
    console.log("Fetched user in fetchUserDetails:", selectedUser); // Log here for verification
  } catch (err) {
    console.error("Error fetching user details:", err);
  } finally {
    loadingDetails = false;
  }
}
  
    function openUserModal(user: User): void {
  fetchUserDetails(user.id).then(() => {
    if (selectedUser) {
      console.log("User details fetched:", selectedUser); // Debug fetched user
    } else {
      console.error("Selected user is still undefined after fetching.");
    }
    isUserModalOpen = true;
  });
}

  
    function closeUserModal(): void {
      isUserModalOpen = false;
      selectedUser = null;
    }
  </script>
  
  <Navbar {user} />
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <Sidebar {user} />
  
    <!-- Main Content -->
    <main class="flex-1 ml-64 p-6 bg-gray-100">
      <h1 class="text-2xl font-bold mb-6">Users</h1>
  
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">All Users</h2>
        <Users on:openDetails={(e) => openUserModal(e.detail as User)} />
      </div>
    </main>
  </div>
  
  <!-- User Details Modal -->
  {#if isUserModalOpen && selectedUser}
  <UserDetailsModal 
    details={selectedUser} 
    loading={loadingDetails} 
    user={user} 
    on:close={closeUserModal} 
  />
  {/if}
  