<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { X, User, Mail, Shield, Loader2, Fingerprint } from "lucide-svelte";
  import { fade, fly } from "svelte/transition";
  import RoleBadge from "./RoleBadge.svelte"; 

  export let details: {
    id: string;
    name: string;
    email: string;
    role: string;
  } | null;
  
  export let loading: boolean = false;
  export let user: any = null; // Current user context (for future permissions)

  const dispatch = createEventDispatcher();
</script>

{#if details || loading}
<div 
  class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
  transition:fade
>
  <div 
    class="w-full max-w-md bg-[#111112] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
    transition:fly={{ y: 20 }}
  >
    
    <!-- HEADER / BANNER -->
    <!-- A nice gradient background for the top section -->
    <div class="relative h-32 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-b border-white/5">
      <button 
        on:click={() => dispatch("close")}
        class="absolute top-4 right-4 p-2 bg-black/20 hover:bg-white/10 rounded-full text-gray-300 hover:text-white transition backdrop-blur-md"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- BODY -->
    <div class="px-6 pb-8 -mt-12 relative">
      
      {#if loading}
        <div class="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 class="w-10 h-10 animate-spin text-blue-500" />
          <p class="text-gray-400 text-sm font-medium">Retrieving profile...</p>
        </div>

      {:else if details}
        
        <!-- AVATAR & NAME SECTION -->
        <div class="flex flex-col items-center text-center mb-8">
          <!-- Avatar Container -->
          <div class="w-24 h-24 rounded-full bg-[#1A1A1C] border-4 border-[#111112] shadow-xl flex items-center justify-center mb-3 relative group">
            <User class="w-10 h-10 text-gray-400 group-hover:text-white transition duration-300" />
            
            <!-- Online Status Dot (Visual Flair) -->
            <div class="absolute bottom-1 right-1 w-5 h-5 bg-[#111112] rounded-full flex items-center justify-center">
              <div class="w-3 h-3 bg-green-500 rounded-full border border-[#111112]"></div>
            </div>
          </div>
          
          <h2 class="text-2xl font-bold text-white tracking-tight">{details.name}</h2>
          
          <div class="mt-2">
            <RoleBadge status={details.role} />
          </div>
        </div>

        <!-- DETAILS CARDS -->
        <div class="space-y-3">
          
          <!-- Email Card -->
          <div class="bg-[#1A1A1C] p-3.5 rounded-xl border border-white/5 flex items-center gap-4 hover:border-white/10 transition">
            <div class="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <Mail class="w-5 h-5" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-0.5">Email Address</p>
              <p class="text-gray-200 text-sm truncate">{details.email}</p>
            </div>
          </div>

          <!-- System ID Card -->
          <div class="bg-[#1A1A1C] p-3.5 rounded-xl border border-white/5 flex items-center gap-4 hover:border-white/10 transition">
            <div class="p-2 bg-purple-500/10 rounded-lg text-purple-400">
              <Fingerprint class="w-5 h-5" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-0.5">System ID</p>
              <p class="text-gray-200 text-sm font-mono truncate">{details.id}</p>
            </div>
          </div>

          <!-- Permissions Card -->
          <div class="bg-[#1A1A1C] p-3.5 rounded-xl border border-white/5 flex items-center gap-4 hover:border-white/10 transition">
            <div class="p-2 bg-green-500/10 rounded-lg text-green-400">
              <Shield class="w-5 h-5" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-0.5">Access Scope</p>
              <p class="text-gray-200 text-sm capitalize">{details.role} Level Permissions</p>
            </div>
          </div>

        </div>

      {:else}
        <div class="text-center py-8 text-gray-500">
          User profile unavailable.
        </div>
      {/if}
      
    </div>
  </div>
</div>
{/if}