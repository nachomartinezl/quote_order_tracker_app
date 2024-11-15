<script>
    export let user;
  </script>
  
  <nav class="bg-gray-800 text-white p-4 flex justify-between items-center">
    <div class="flex items-center space-x-4">
      <input type="text" placeholder="Search..." class="bg-gray-700 text-white p-2 rounded"/>
    </div>
    <div class="flex items-center space-x-4">
      <button class="bg-blue-500 px-4 py-2 rounded">+ Quote</button>
      <button class="bg-green-500 px-4 py-2 rounded">+ Order</button>
      <button class="bg-gray-600 px-4 py-2 rounded">+ User</button>
      <span>{user?.name}</span>
    </div>
  </nav>
  