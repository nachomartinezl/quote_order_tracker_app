<script lang="ts">
  import { onMount } from 'svelte';
  import type { ApexOptions } from 'apexcharts';

  // Props with TypeScript types
  export let labels: string[] = [];
  export let dataset: number[] = [];
  export let chartType: 'bar' | 'line' = 'bar';

  let chart: any;
  let chartLoaded = false;

  // Chart configuration options
  let options: ApexOptions = {
    chart: {
      type: chartType,
      toolbar: { show: false }
    },
    series: [
      {
        name: 'Data',
        data: dataset
      }
    ],
    xaxis: {
      categories: labels,
      labels: { rotate: -45 }
    },
    colors: ['#1E3A8A']
  };

  // Update chart options when props change
  $: {
    if (chartLoaded) {
      options.chart!.type = chartType;
      options.series = [{ name: 'Data', data: dataset }];
      options.xaxis!.categories = labels;
    }
  }

  onMount(async () => {
    if (typeof window !== 'undefined') {
      const { chart: chartAction } = await import('svelte-apexcharts');
      chart = chartAction;
      chartLoaded = true;
    }
  });
</script>

<!-- Render the chart -->
{#if chartLoaded}
  <div use:chart={options} class="p-4"></div>
{:else}
  <p>Loading chart...</p>
{/if}

<style>
  /* Styling to make the graph responsive and clean */
  .p-4 {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  }
</style>
