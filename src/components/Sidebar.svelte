<script>
    export let links = [];
  </script>
  
  <aside class="bg-gray-900 text-white w-64 min-h-screen p-4">
    <ul>
      {#each links as link}
        <li class="p-2 hover:bg-gray-700 rounded">
          <a href={link.href}>{link.label}</a>
        </li>
      {/each}
    </ul>
  </aside>
  