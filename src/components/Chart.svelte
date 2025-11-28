<script lang="ts">
  import { onMount } from 'svelte';
  import type { ApexOptions } from 'apexcharts';

  export let labels: string[] = [];
  export let dataset: number[] = [];
  export let chartType: 'bar' | 'line' | 'area' | 'radar' | 'donut' = 'bar';
  export let color: string = '#3B82F6'; // Default Blue
  export let height: number = 300;

  let chartAction: any;
  let chartLoaded = false;

  // Configuration generator
  function getOptions(): ApexOptions {
    return {
      chart: {
        type: chartType,
        height: height,
        toolbar: { show: false },
        zoom: { enabled: false },
        fontFamily: 'inherit',
        background: 'transparent',
        parentHeightOffset: 0,
      },
      series: [{ name: 'Value', data: dataset }],
      
      // The "Professional" Look
      colors: [color],
      
      stroke: {
        curve: 'smooth',
        width: chartType === 'area' ? 2 : 0, // Thinner lines for area
        colors: [color]
      },

      fill: {
        type: chartType === 'area' ? 'gradient' : 'solid',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0.05,
          stops: [0, 100]
        }
      },

      dataLabels: { enabled: false },

      grid: {
        show: true,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        strokeDashArray: 4, // Dashed lines = Premium feel
        padding: { top: 0, right: 0, bottom: 0, left: 10 }
      },

      xaxis: {
        categories: labels,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: { colors: '#71717A', fontSize: '11px' } // Zinc-500
        },
        tooltip: { enabled: false }
      },

      yaxis: {
        labels: {
          style: { colors: '#71717A', fontSize: '11px' },
          formatter: (val) => val >= 1000 ? `${(val/1000).toFixed(1)}k` : val.toString()
        }
      },

      // Custom Dark Tooltip
      tooltip: {
        theme: 'dark',
        cssClass: 'custom-apex-tooltip',
        style: { fontSize: '12px' },
        x: { show: true },
        y: {
          formatter: (val) => new Intl.NumberFormat('en-US').format(val)
        },
        marker: { show: true },
      },
      
      // Radar specific overrides
      ...(chartType === 'radar' && {
        yaxis: { show: false },
        grid: { show: false },
        plotOptions: {
          radar: {
            polygons: {
              strokeColors: 'rgba(255,255,255,0.05)',
              connectorColors: 'rgba(255,255,255,0.05)'
            }
          }
        }
      })
    };
  }

  onMount(async () => {
    if (typeof window !== 'undefined') {
      const module = await import('svelte-apexcharts');
      chartAction = module.chart;
      chartLoaded = true;
    }
  });
</script>

<div class="w-full relative" style="min-height: {height}px">
  {#if chartLoaded}
    <div use:chartAction={getOptions()} />
  {:else}
    <div class="flex items-center justify-center h-full w-full absolute inset-0">
      <div class="w-6 h-6 border-2 border-white/10 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  {/if}
</div>

<style global>
  /* Override ApexCharts Tooltip for Glassmorphism */
  .apexcharts-tooltip.apexcharts-theme-dark {
    background: #1A1A1C !important;
    border: 1px solid rgba(255,255,255,0.1) !important;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5) !important;
    border-radius: 8px !important;
  }
  .apexcharts-tooltip-title {
    background: #111112 !important;
    border-bottom: 1px solid rgba(255,255,255,0.05) !important;
    font-family: inherit !important;
  }
  .apexcharts-text {
    fill: #71717A !important;
  }
</style>