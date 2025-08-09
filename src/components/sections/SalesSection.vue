<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Sales Analytics</h1>
      <p class="text-gray-500 text-lg">
        Monitor property sales and purchase trends
      </p>
    </div>

    <!-- Key Metrics Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Card 1: Total Sales -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Total Sales</h3>
        <div class="text-3xl font-bold text-gray-900">359</div>
        <p class="text-xs text-green-600">+18.2% from last month</p>
      </div>

      <!-- Card 2: Sales Revenue -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Sales Revenue</h3>
        <div class="text-3xl font-bold text-gray-900">$4.2M</div>
        <p class="text-xs text-green-600">+22.5% from last month</p>
      </div>

      <!-- Card 3: Avg Sale Price -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Avg Sale Price</h3>
        <div class="text-3xl font-bold text-gray-900">$185k</div>
        <p class="text-xs text-red-600">-2.1% from last month</p>
      </div>

      <!-- Card 4: Time to Sale -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Time to Sale</h3>
        <div class="text-3xl font-bold text-gray-900">42 days</div>
        <p class="text-xs text-green-600">-8 days from last month</p>
      </div>
    </div>

    <!-- Sales Performance Chart Card -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">
        Sales Performance
      </h3>
      <!-- Placeholder for Chart -->
      <div
        class="w-full h-[400px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
      >
        [Chart Placeholder: Sales Performance Line Chart]<br />
        <span class="text-sm"
          >Integrate with a Vue charting library like Vue-Chartjs or
          Vue-ApexCharts</span
        >
      </div>
      <!-- Original Recharts components (commented out/replaced):
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#8B5CF6" strokeWidth={3} name="Sales Count" />
        </LineChart>
      </ResponsiveContainer>
      -->
    </div>
  </div>
</template>

<script setup lang="ts">
// No specific Lucide icons were used in the original SalesSection,
// so no new icon imports are needed beyond what's already installed globally.

const salesData = [
  { month: "Jan", sales: 45, revenue: 2400000 },
  { month: "Feb", sales: 52, revenue: 2800000 },
  { month: "Mar", sales: 38, revenue: 2100000 },
  { month: "Apr", sales: 67, revenue: 3200000 },
  { month: "May", sales: 73, revenue: 3800000 },
  { month: "Jun", sales: 84, revenue: 4200000 },
];
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
