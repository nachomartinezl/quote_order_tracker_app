<script lang="ts">
  import Navbar from '../../components/Navbar.svelte';
  import Sidebar from '../../components/Sidebar.svelte';
  import Chart from '../../components/Chart.svelte';
  
  import { 
    TrendingUp, 
    ShoppingCart, 
    FileText, 
    DollarSign, 
    Activity, 
    ArrowUpRight, 
    ArrowDownRight,
    Calendar,
    Download
  } from 'lucide-svelte';

  const user = { name: "Admin", role: "admin", id: "1" };

  const mockStats = {
    totalOrders: 124,
    totalQuotes: 86,
    monthlySales: 45250,
    averageKPIs: 92,
    ordersData: [12, 19, 15, 25, 22, 30, 45],
    salesData: [12000, 19000, 15000, 35000, 22000, 42000, 45250],
    quotesData: [20, 30, 25, 35, 25, 50, 45],
    profitsData: [5000, 8000, 6000, 10000, 7500, 9000, 11000],
  };

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
</script>

<!-- WRAPPER -->
<div class="min-h-screen bg-[#0D0D0E] text-white flex flex-col font-sans">
  
  <Navbar {user} />

  <div class="flex flex-1 overflow-hidden">
    
    <!-- SIDEBAR -->
    <aside class="w-64 flex-shrink-0 hidden md:block border-r border-white/5 bg-[#111112]">
      <Sidebar {user} />
    </aside>

    <!-- MAIN CONTENT -->
    <main class="flex-1 overflow-y-auto p-6 lg:p-10 relative">
      
      <!-- BACKGROUND GRID TEXTURE -->
      <div class="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

      <!-- HEADER -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <h1 class="text-2xl font-semibold tracking-tight">Executive Dashboard</h1>
          <p class="text-gray-400 text-sm mt-1">Real-time financial and operational metrics.</p>
        </div>

        <div class="flex items-center gap-3">
          <button class="flex items-center gap-2 px-3 py-2 bg-[#1A1A1C] border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition">
            <Calendar class="w-4 h-4" />
            <span>This Month</span>
          </button>
          <button class="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-lg shadow-blue-900/20 transition">
            <Download class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- 1. KPI CARDS -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">

        <!-- Orders -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-5 shadow-xl hover:border-white/20 transition group">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition">
              <ShoppingCart class="w-5 h-5" />
            </div>
            <span class="flex items-center gap-1 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
              +12.5% <ArrowUpRight class="w-3 h-3" />
            </span>
          </div>
          <div class="text-3xl font-bold text-white mb-1">{mockStats.totalOrders}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wide font-medium">Total Orders</div>
        </div>

        <!-- Sales -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-5 shadow-xl hover:border-white/20 transition group">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-green-500/10 rounded-lg text-green-400 group-hover:bg-green-500 group-hover:text-white transition">
              <DollarSign class="w-5 h-5" />
            </div>
            <span class="flex items-center gap-1 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
              +8.2% <ArrowUpRight class="w-3 h-3" />
            </span>
          </div>
          <div class="text-3xl font-bold text-white mb-1">
            ${new Intl.NumberFormat('en-US').format(mockStats.monthlySales)}
          </div>
          <div class="text-xs text-gray-500 uppercase tracking-wide font-medium">Monthly Revenue</div>
        </div>

        <!-- Quotes -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-5 shadow-xl hover:border-white/20 transition group">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition">
              <FileText class="w-5 h-5" />
            </div>
            <span class="flex items-center gap-1 text-xs font-medium text-red-400 bg-red-400/10 px-2 py-1 rounded-full">
              -2.4% <ArrowDownRight class="w-3 h-3" />
            </span>
          </div>
          <div class="text-3xl font-bold text-white mb-1">{mockStats.totalQuotes}</div>
          <div class="text-xs text-gray-500 uppercase tracking-wide font-medium">Active Quotes</div>
        </div>

        <!-- KPI -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-5 shadow-xl hover:border-white/20 transition group">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-yellow-500/10 rounded-lg text-yellow-400 group-hover:bg-yellow-500 group-hover:text-white transition">
              <Activity class="w-5 h-5" />
            </div>
            <span class="text-xs font-medium text-gray-500">Target: 95%</span>
          </div>
          <div class="text-3xl font-bold text-white mb-1">{mockStats.averageKPIs}%</div>
          <div class="text-xs text-gray-500 uppercase tracking-wide font-medium">Efficiency Score</div>
        </div>

      </div>

      <!-- 2. CHARTS GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">

        <!-- Revenue Trend (Area - Big Visual) -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-6 shadow-xl lg:col-span-2">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg font-medium text-white">Revenue Growth</h3>
              <p class="text-sm text-gray-500">Income vs expenses over last 7 days</p>
            </div>
            <div class="flex gap-2">
              <div class="flex items-center gap-2 text-xs text-gray-400">
                <span class="w-2 h-2 rounded-full bg-green-500"></span> Sales
              </div>
            </div>
          </div>
          <Chart
            {labels}
            dataset={mockStats.salesData}
            chartType="area"
            color="#10B981" 
            height={320}
          />
        </div>

        <!-- Orders (Bar) -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-6 shadow-xl">
          <h3 class="text-lg font-medium text-white mb-1">Order Volume</h3>
          <p class="text-sm text-gray-500 mb-6">Processed orders by day</p>
          <Chart
            {labels}
            dataset={mockStats.ordersData}
            chartType="bar"
            color="#3B82F6"
            height={250}
          />
        </div>

        <!-- Profit (Line) -->
        <div class="bg-[#111112] border border-white/10 rounded-xl p-6 shadow-xl">
          <h3 class="text-lg font-medium text-white mb-1">Net Profit</h3>
          <p class="text-sm text-gray-500 mb-6">Calculated after margins</p>
          <Chart
            {labels}
            dataset={mockStats.profitsData}
            chartType="area"
            color="#F59E0B"
            height={250}
          />
        </div>

      </div>

    </main>
  </div>
</div>