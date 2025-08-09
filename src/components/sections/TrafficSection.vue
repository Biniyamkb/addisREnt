<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Traffic Analytics</h1>
      <p class="text-gray-500 text-lg">
        Monitor website traffic and user engagement
      </p>
    </div>

    <!-- Key Metrics Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Card 1: Daily Visits -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Daily Visits</h3>
        <div class="text-3xl font-bold text-gray-900">3,400</div>
        <p class="text-xs text-green-600">+12.5% from yesterday</p>
      </div>

      <!-- Card 2: Active Users -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Active Users</h3>
        <div class="text-3xl font-bold text-gray-900">2,200</div>
        <p class="text-xs text-green-600">+8.2% from yesterday</p>
      </div>

      <!-- Card 3: Returning Users -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Returning Users</h3>
        <div class="text-3xl font-bold text-gray-900">1,500</div>
        <p class="text-xs text-green-600">+15.3% from yesterday</p>
      </div>

      <!-- Card 4: Bounce Rate -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Bounce Rate</h3>
        <div class="text-3xl font-bold text-gray-900">24.8%</div>
        <p class="text-xs text-red-600">+2.1% from yesterday</p>
      </div>
    </div>

    <!-- Weekly Traffic Overview Chart Card -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">
        Weekly Traffic Overview
      </h3>
      <!-- Placeholder for Chart -->
      <div
        class="w-full h-[400px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
      >
        [Chart Placeholder: Weekly Traffic Area Chart]<br />
        <span class="text-sm"
          >Integrate with a Vue charting library like Vue-Chartjs or
          Vue-ApexCharts</span
        >
      </div>
      <!-- Original Recharts components (commented out/replaced):
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={trafficData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="visits" stackId="1" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
          <Area type="monotone" dataKey="activeUsers" stackId="1" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
        </AreaChart>
      </ResponsiveContainer>
      -->
    </div>
  </div>
</template>

<script setup lang="ts">
// No specific Lucide icons were used in the original TrafficSection,
// so no new icon imports are needed beyond what's already installed globally.

const trafficData = [
  { day: "Mon", visits: 2400, activeUsers: 1400, returning: 800 },
  { day: "Tue", visits: 2600, activeUsers: 1600, returning: 900 },
  { day: "Wed", visits: 2200, activeUsers: 1200, returning: 750 },
  { day: "Thu", visits: 2800, activeUsers: 1800, returning: 1200 },
  { day: "Fri", visits: 3200, activeUsers: 2100, returning: 1400 },
  { day: "Sat", visits: 3800, activeUsers: 2400, returning: 1600 },
  { day: "Sun", visits: 3400, activeUsers: 2200, returning: 1500 },
];
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
