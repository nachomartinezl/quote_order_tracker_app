<script lang="ts">
  export let columns = [];
  export let data = [];
  export let actions = []; // Array of actions, each with label, handler, and optional condition

  let searchQuery = "";
  let sortColumn = "";
  let sortAsc = true;

  let filteredData = data;

  $: if (searchQuery) {
    filteredData = data.filter((row) =>
      Object.values(row).some((value) =>
        value.toString().toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }

  function sortData(column) {
    if (sortColumn === column) {
      sortAsc = !sortAsc;
    } else {
      sortColumn = column;
      sortAsc = true;
    }
    filteredData.sort((a, b) => {
      if (a[column] < b[column]) return sortAsc ? -1 : 1;
      if (a[column] > b[column]) return sortAsc ? 1 : -1;
      return 0;
    });
  }
</script>

<div class="mb-4">
  <input
    type="text"
    placeholder="Search..."
    bind:value={searchQuery}
    class="p-2 border rounded w-full"
  />
</div>

<div class="overflow-x-auto scrollable-table">
  <table class="w-full bg-white shadow rounded">
    <thead>
      <tr>
        {#each columns as col}
          <th class="text-left p-4 cursor-pointer" on:click={() => sortData(col.key)}>
            {col.label} {sortColumn === col.key ? (sortAsc ? "▲" : "▼") : ""}
          </th>
        {/each}
        {#if actions.length > 0}
          <th class="p-4">Actions</th>
        {/if}
      </tr>
    </thead>
    <tbody>
      {#each filteredData as row}
        <tr class="border-t">
          {#each columns as col}
            <td class="p-4 overflow-hidden whitespace-nowrap text-ellipsis max-w-xs">
              {row[col.key]}
            </td>
          {/each}
          {#if actions.length > 0}
            <td class="p-4">
              {#each actions as action}
                {#if !action.condition || action.condition(row)}
                  <button class="bg-blue-500 text-white px-3 py-1 rounded" on:click={() => action.handler(row)}>
                    {action.label}
                  </button>
                {/if}
              {/each}
            </td>
          {/if}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
