<script lang="ts">
  import { Loader2 } from 'lucide-svelte';

  export let text = "Loading...";
</script>

<div class="flex flex-col items-center justify-center p-8 text-center text-gray-500">
  <Loader2 class="w-8 h-8 animate-spin mb-3 text-blue-500" />
  <p class="text-sm font-medium">{text}</p>
</div>
