<script lang="ts">
  export let status: string; // The role name passed from the table

  const colors: Record<string, string> = {
    admin: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    sales: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    purchases: "bg-green-500/10 text-green-400 border-green-500/20",
    client: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    default: "bg-white/5 text-gray-400 border-white/10"
  };

  $: style = colors[status?.toLowerCase()] || colors.default;
</script>

<span class={`px-2.5 py-1 rounded-md text-xs font-medium border ${style} uppercase tracking-wide`}>
  {status}
</span>