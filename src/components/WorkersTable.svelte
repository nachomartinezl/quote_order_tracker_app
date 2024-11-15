<script>
    export let title = "";
    export let workers = [];
  
    function handleRowClick(worker) {
      console.log(`Navigating to profile of: ${worker.name}`);
      // In the future, redirect to profile page
      // e.g., navigate(`/profile/${worker.id}`);
    }
  </script>
  
  <div class="bg-white p-4 rounded shadow mb-6">
    <h2 class="text-xl font-semibold mb-4">{title}</h2>
    <table class="w-full border-collapse">
      <thead>
        <tr>
          <th class="text-left p-4 border-b">ID</th>
          <th class="text-left p-4 border-b">Name</th>
          <th class="text-left p-4 border-b">Role</th>
          <th class="text-left p-4 border-b">Performance</th>
        </tr>
      </thead>
      <tbody>
        {#each workers as worker}
          <tr
            class="cursor-pointer hover:bg-gray-100"
            on:click={() => handleRowClick(worker)}
          >
            <td class="p-4 border-b">{worker.id}</td>
            <td class="p-4 border-b">{worker.name}</td>
            <td class="p-4 border-b">{worker.role}</td>
            <td class="p-4 border-b">{worker.performance}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  