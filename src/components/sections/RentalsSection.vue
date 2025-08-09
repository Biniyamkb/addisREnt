<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Rental Analytics</h1>
      <p class="text-gray-500 text-lg">Track rental performance and trends</p>
    </div>

    <!-- Key Metrics Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <!-- Card 1: Monthly Rentals -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Monthly Rentals</h3>
        <div class="text-3xl font-bold text-gray-900">2,400</div>
        <p class="text-xs text-green-600">+15.3% from last month</p>
      </div>

      <!-- Card 2: Average Rent -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Average Rent</h3>
        <div class="text-3xl font-bold text-gray-900">$1,250</div>
        <p class="text-xs text-green-600">+2.1% from last month</p>
      </div>

      <!-- Card 3: Occupancy Rate -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Occupancy Rate</h3>
        <div class="text-3xl font-bold text-gray-900">94.2%</div>
        <p class="text-xs text-green-600">+1.8% from last month</p>
      </div>
    </div>

    <!-- Rental Trends Chart Card -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">Rental Trends</h3>
      <!-- Placeholder for Chart -->
      <div
        class="w-full h-[400px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
      >
        [Chart Placeholder: Rental Trends Bar Chart]<br />
        <span class="text-sm"
          >Integrate with a Vue charting library like Vue-Chartjs or
          Vue-ApexCharts</span
        >
      </div>
      <!-- Original Recharts components (commented out/replaced):
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={rentalData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="rentals" fill="#8B5CF6" name="Rentals" />
        </BarChart>
      </ResponsiveContainer>
      -->
    </div>
  </div>
</template>

<script setup lang="ts">
// No new Lucide icons specifically for this section beyond what's already imported globally.

const rentalData = [
  { month: "Jan", rentals: 1200, revenue: 45000 },
  { month: "Feb", rentals: 1400, revenue: 52000 },
  { month: "Mar", rentals: 1600, revenue: 58000 },
  { month: "Apr", rentals: 1800, revenue: 65000 },
  { month: "May", rentals: 2100, revenue: 72000 },
  { month: "Jun", rentals: 2400, revenue: 85000 },
];
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
