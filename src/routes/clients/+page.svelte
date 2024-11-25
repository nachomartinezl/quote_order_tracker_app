<script lang="ts">
    import Navbar from "../../components/Navbar.svelte";
    import Sidebar from "../../components/Sidebar.svelte";
    import ClientsTable from "../../components/Clients.svelte";

    interface User {
      name: string;
      role: "admin" | "sales" | "purchases";
      id: string;
    }
  
    interface Client {
      id: string;
      companyName: string;
      email: string;
      phone: string;
      address: string;
    }
  
    const user: User = { name: "Admin", role: "admin", id: '67437ea3e8b76b86de771c8d'};
  
    let isClientModalOpen = false;
    let selectedClient: Client | null = null;
    let loadingDetails = false;
  
    async function fetchClientDetails(id: string): Promise<void> {
      const query = `
        query GetClientById($id: ID!) {
          getClientById(id: $id) {
            id
            companyName
            email
            phone
            address
          }
        }
      `;
  
      loadingDetails = true;
      try {
        const response = await fetch("http://localhost:4000/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, variables: { id } }),
        });
  
        const result = await response.json();
        if (result.errors) throw new Error(result.errors[0].message);
  
        selectedClient = result.data.getClientById;
      } catch (err) {
        console.error("Error fetching client details:", err);
      } finally {
        loadingDetails = false;
      }
    }
  
    function openClientModal(client: Client): void {
      fetchClientDetails(client.id).then(() => {
        isClientModalOpen = true;
      });
    }
  
    function closeClientModal(): void {
      isClientModalOpen = false;
      selectedClient = null;
    }
  </script>
  
  <Navbar {user} />
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <Sidebar {user} />
  
    <!-- Main Content -->
    <main class="flex-1 ml-64 p-6 bg-gray-100">
      <h1 class="text-2xl font-bold mb-6">Clients</h1>
  
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-4">All Clients</h2>
        <ClientsTable userId={user.id} role={user.role} on:openDetails={(e) => openClientModal(e.detail)} />
      </div>
    </main>
  </div>
  