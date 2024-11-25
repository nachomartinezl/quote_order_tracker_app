<script lang="ts">
    let email = '';
    let password = '';
  
    function login() {
      // Handle login logic
      console.log('Logging in with:', { email, password });
    }
  </script>
  
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-sm">
      <!-- Logo -->
      <div class="flex justify-center mb-6">
        <img src="logo.webp" alt="Logo" class="h-16" />
      </div>
  
      <!-- Login Form -->
      <form on:submit|preventDefault={login}>
        <!-- Email Input -->
        <div class="mb-4">
          <label for="email" class="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            id="email"
            bind:value={email}
            placeholder="Enter your email"
            class="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
            required
          />
        </div>
  
        <!-- Password Input -->
        <div class="mb-6">
          <label for="password" class="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            id="password"
            bind:value={password}
            placeholder="Enter your password"
            class="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-500"
            required
          />
        </div>
  
        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  </div>
  