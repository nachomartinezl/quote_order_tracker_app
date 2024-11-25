<script lang="ts">
  export let columns = [];
  export let data = [];
  export let renderers: Record<string, any> = {}; // Renderer components
  export let rowClickHandler: (row: any) => void;

  let searchQuery = '';
  let filteredData = data;

  $: if (searchQuery) {
    filteredData = data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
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
          <th class="text-left p-4">{col.label}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each filteredData as row}
        <tr
          class="border-t cursor-pointer hover:bg-gray-100"
          on:click={() => rowClickHandler(row)}
        >
          {#each columns as col}
            <td class="p-4">
              {#if renderers[col.key]}
                <svelte:component this={renderers[col.key]} status={row[col.key]} />
              {:else}
                {row[col.key]}
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
