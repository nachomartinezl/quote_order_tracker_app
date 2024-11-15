<script>
  import { onMount } from 'svelte';

  let chart;
  export let labels = [];
  export let dataset = [];
  
  // Define chart types and datasets
  let chartType = 'bar';
  let selectedDataset = 'sales';
  let selectedPeriod = 'month';

  let chartLoaded = false;

  const dataOptions = {
    sales: [50, 75, 100, 125, 150],
    quotes: [20, 45, 70, 85, 110],
    orders: [10, 30, 55, 80, 105]
  };

  const periodLabels = {
    week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    month: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    year: ['Jan', 'Feb', 'Mar', 'Apr', 'May']
  };

  let options = {
    chart: {
      type: chartType,
      toolbar: { show: false }
    },
    series: [
      {
        name: 'Sales',
        data: dataset
      }
    ],
    xaxis: {
      categories: labels,
      labels: { rotate: -45 }
    },
    colors: ['#1E3A8A']
  };

  onMount(async () => {
    if (typeof window !== 'undefined') {
      const { chart: chartAction } = await import('svelte-apexcharts');
      chart = chartAction;
      chartLoaded = true;
    }
    updateChart();
  });

  // Function to update chart options based on user selection
  function updateChart() {
    options.chart.type = chartType;
    options.series = [{ name: selectedDataset, data: dataOptions[selectedDataset] }];
    options.xaxis.categories = periodLabels[selectedPeriod];
  }
</script>

<!-- Dropdowns for selecting chart type, dataset, and time period -->
<div class="flex space-x-4 mb-4">
  <select bind:value={chartType} on:change={updateChart}>
    <option value="bar">Bar</option>
    <option value="line">Line</option>
  </select>

  <select bind:value={selectedDataset} on:change={updateChart}>
    <option value="sales">Sales</option>
    <option value="quotes">Quotes</option>
    <option value="orders">Orders</option>
  </select>

  <select bind:value={selectedPeriod} on:change={updateChart}>
    <option value="week">Weekly</option>
    <option value="month">Monthly</option>
    <option value="year">Year</option>
  </select>
</div>

<!-- Render the chart using the `use:chart` action -->
{#if chartLoaded}
  <div use:chart={options} class="p-4"></div>
{:else}
  <p>Loading chart...</p>
{/if}
