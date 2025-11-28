<script lang="ts">
  import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-svelte';
  import { fade, fly } from 'svelte/transition';
  import { loginUser } from '$lib/stores/auth'; // Import the store helper

  let email = '';
  let password = '';
  let isSubmitting = false;
  let error: string | null = null;

  const LOGIN_MUTATION = `
    mutation Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        token
        user {
          id
          name
          email
          role
        }
      }
    }
  `;

  async function login() {
    isSubmitting = true;
    error = null;

    try {
      // 1. Call the Backend
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: LOGIN_MUTATION,
          variables: { email, password }
        })
      });

      const result = await response.json();

      // 2. Handle Errors
      if (result.errors) {
        throw new Error(result.errors[0].message);
      }

      // 3. Success! Save to Store & Redirect
      const { token, user } = result.data.login;
      loginUser(user, token);

    } catch (err: any) {
      console.error("Login failed:", err);
      error = err.message || "Connection failed. Please try again.";
      isSubmitting = false;
    }
  }
</script>

<div class="min-h-screen bg-[#0D0D0E] text-white flex items-center justify-center relative overflow-hidden font-sans selection:bg-blue-500/30">
  
  <!-- BACKGROUND EFFECTS -->
  <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>
  <div class="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
  <div class="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

  <!-- LOGIN CARD -->
  <div 
    in:fly={{ y: 20, duration: 600 }}
    class="w-full max-w-md bg-[#111112]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 relative z-10"
  >
    
    <!-- HEADER -->
    <div class="flex flex-col items-center mb-8">
      <div class="relative group mb-6">
        <div class="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 blur-lg group-hover:opacity-40 transition duration-500"></div>
        <img src="/logo.webp" alt="WTS Logo" class="h-12 relative z-10 drop-shadow-2xl" />
      </div>
      <h1 class="text-2xl font-semibold tracking-tight">Welcome Back</h1>
      <p class="text-gray-400 text-sm mt-1">Sign in to access your dashboard.</p>
    </div>

    <!-- FORM -->
    <form on:submit|preventDefault={login} class="space-y-5">
      
      {#if error}
        <div class="p-3 bg-red-500/10 border border-red-500/20 text-red-200 rounded-lg text-sm text-center" transition:fade>
          {error}
        </div>
      {/if}

      <!-- EMAIL -->
      <div class="space-y-1.5">
        <label for="email" class="text-xs font-medium text-gray-400 uppercase tracking-wide ml-1">Email</label>
        <div class="relative group">
          <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
          <input
            id="email"
            type="email"
            bind:value={email}
            placeholder="name@company.com"
            class="w-full bg-[#1A1A1C] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all shadow-inner"
            required
          />
        </div>
      </div>

      <!-- PASSWORD -->
      <div class="space-y-1.5">
        <div class="flex justify-between items-center ml-1">
          <label for="password" class="text-xs font-medium text-gray-400 uppercase tracking-wide">Password</label>
        </div>
        <div class="relative group">
          <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
          <input
            id="password"
            type="password"
            bind:value={password}
            placeholder="••••••••"
            class="w-full bg-[#1A1A1C] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all shadow-inner"
            required
          />
        </div>
      </div>

      <!-- SUBMIT -->
      <button
        type="submit"
        disabled={isSubmitting}
        class="w-full mt-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-900/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {#if isSubmitting}
          <Loader2 class="w-5 h-5 animate-spin" />
          <span>Verifying...</span>
        {:else}
          <span>Sign In</span>
          <ArrowRight class="w-5 h-5" />
        {/if}
      </button>

    </form>
    
    <!-- FOOTER -->
    <div class="mt-8 text-center">
      <p class="text-xs text-gray-500">
        Protected by WTS Security.
      </p>
    </div>

  </div>
</div>