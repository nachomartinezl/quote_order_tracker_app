<script lang="ts">
    import { statusColors } from '../utils/statusColors';
  
    export let status: string;
  
    const chipClass = statusColors[status] || 'bg-gray-300 text-black'; // Default style for undefined statuses
  </script>
  
  <span class={`px-2 py-1 rounded text-sm font-medium ${chipClass}`}>
    {status.replace(/_/g, ' ')} <!-- Replace underscores with spaces -->
  </span>
  