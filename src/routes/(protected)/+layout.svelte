<script lang="ts">
  import { setUser } from '$lib/contexts/user';
  import type { LayoutData } from './$types';

  export let data: LayoutData;

  setUser(data.user);
</script>

<slot />
