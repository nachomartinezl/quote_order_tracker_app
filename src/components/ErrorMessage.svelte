<script lang="ts">
  import { Shield } from 'lucide-svelte';

  export let message = "An error occurred.";
  export let onRetry: (() => void) | null = null;
</script>

<div class="p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
  <Shield class="w-10 h-10 text-red-400 mx-auto mb-3" />
  <h3 class="text-white font-medium mb-1">Access Error</h3>
  <p class="text-red-300 text-sm">{message}</p>
  {#if onRetry}
    <button
      on:click={onRetry}
      class="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg text-sm transition"
    >
      Retry
    </button>
  {/if}
</div>
