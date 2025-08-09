<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
      <p class="text-gray-500 text-lg">
        Welcome to AddisRent admin dashboard. Monitor your platform performance
        and manage operations.
      </p>
    </div>

    <!-- Key Metrics Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Card 1: Total Users -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="text-sm font-medium text-gray-500">Total Users</h3>
          <Users class="h-4 w-4 text-gray-400" />
        </div>
        <div class="text-3xl font-bold text-gray-900">24,580</div>
        <p class="text-xs text-gray-500">
          <span class="text-green-600">+12.5%</span> from last month
        </p>
      </div>

      <!-- Card 2: Active Listings -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="text-sm font-medium text-gray-500">Active Listings</h3>
          <Building class="h-4 w-4 text-gray-400" />
        </div>
        <div class="text-3xl font-bold text-gray-900">8,432</div>
        <p class="text-xs text-gray-500">
          <span class="text-green-600">+8.2%</span> from last month
        </p>
      </div>

      <!-- Card 3: Monthly Rentals -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="text-sm font-medium text-gray-500">Monthly Rentals</h3>
          <Home class="h-4 w-4 text-gray-400" />
        </div>
        <div class="text-3xl font-bold text-gray-900">1,247</div>
        <p class="text-xs text-gray-500">
          <span class="text-green-600">+15.3%</span> from last month
        </p>
      </div>

      <!-- Card 4: Revenue -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 class="text-sm font-medium text-gray-500">Revenue</h3>
          <DollarSign class="h-4 w-4 text-gray-400" />
        </div>
        <div class="text-3xl font-bold text-gray-900">$45,321</div>
        <p class="text-xs text-gray-500">
          <span class="text-green-600">+9.8%</span> from last month
        </p>
      </div>
    </div>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- User Growth Chart -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          User Growth by Type
        </h3>
        <!-- Placeholder for Chart -->
        <div
          class="w-full h-[300px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
        >
          [Chart Placeholder: User Growth Bar Chart]<br />
          <span class="text-sm"
            >Integrate with a Vue charting library like Vue-Chartjs or
            Vue-ApexCharts</span
          >
        </div>
        <!-- Original Recharts components (commented out/replaced):
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={userStatsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="tenants" fill="#8B5CF6" name="Tenants" />
            <Bar dataKey="landlords" fill="#06B6D4" name="Landlords" />
            <Bar dataKey="buyers" fill="#10B981" name="Buyers" />
            <Bar dataKey="sellers" fill="#F59E0B" name="Sellers" />
          </BarChart>
        </ResponsiveContainer>
        -->
      </div>

      <!-- Daily Rentals Chart -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          Daily Rental Activity
        </h3>
        <!-- Placeholder for Chart -->
        <div
          class="w-full h-[300px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
        >
          [Chart Placeholder: Daily Rental Line Chart]<br />
          <span class="text-sm"
            >Integrate with a Vue charting library like Vue-Chartjs or
            Vue-ApexCharts</span
          >
        </div>
        <!-- Original Recharts components (commented out/replaced):
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={rentalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="rentals" stroke="#8B5CF6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
        -->
      </div>

      <!-- Property Types Distribution Chart -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          Property Types Distribution
        </h3>
        <!-- Placeholder for Chart -->
        <div
          class="w-full h-[300px] flex items-center justify-center bg-gray-50 text-gray-400 rounded-md border border-dashed border-gray-300"
        >
          [Chart Placeholder: Property Types Pie Chart]<br />
          <span class="text-sm"
            >Integrate with a Vue charting library like Vue-Chartjs or
            Vue-ApexCharts</span
          >
        </div>
        <!-- Original Recharts components (commented out/replaced):
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={propertyTypeData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}%`}
            >
              {propertyTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        -->
      </div>

      <!-- Most Popular Locations List -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold text-gray-900 mb-4">
          Most Popular Locations
        </h3>
        <div class="space-y-4">
          <div
            v-for="item in locationData"
            :key="item.location"
            class="flex items-center justify-between"
          >
            <div class="flex items-center gap-2">
              <MapPin class="h-4 w-4 text-gray-400" />
              <span>{{ item.location }}</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-20 bg-gray-200 rounded-full h-2">
                <div
                  class="bg-blue-600 h-2 rounded-full"
                  :style="{ width: `${(item.count / 234) * 100}%` }"
                />
              </div>
              <span class="text-sm text-gray-500">{{ item.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// --- Icon Imports for Vue ---
// You will need 'lucide-vue-next' for these icons
import {
  Users,
  Building,
  Home,
  DollarSign,
  TrendingUp,
  MapPin,
} from "lucide-vue-next";

// Data for charts and lists
const userStatsData = [
  { name: "Jan", tenants: 1200, landlords: 340, buyers: 890, sellers: 220 },
  { name: "Feb", tenants: 1400, landlords: 380, buyers: 920, sellers: 260 },
  { name: "Mar", tenants: 1600, landlords: 420, buyers: 1050, sellers: 300 },
  { name: "Apr", tenants: 1800, landlords: 450, buyers: 1180, sellers: 340 },
  { name: "May", tenants: 2100, landlords: 520, buyers: 1320, sellers: 380 },
  { name: "Jun", tenants: 2400, landlords: 580, buyers: 1450, sellers: 420 },
];

const rentalData = [
  { name: "Mon", rentals: 45 },
  { name: "Tue", rentals: 52 },
  { name: "Wed", rentals: 38 },
  { name: "Thu", rentals: 67 },
  { name: "Fri", rentals: 73 },
  { name: "Sat", rentals: 84 },
  { name: "Sun", rentals: 61 },
];

const propertyTypeData = [
  { name: "Apartments", value: 45, color: "#8B5CF6" },
  { name: "Houses", value: 30, color: "#06B6D4" },
  { name: "Commercial", value: 15, color: "#10B981" },
  { name: "Land", value: 10, color: "#F59E0B" },
];

const locationData = [
  { location: "Bole", count: 234 },
  { location: "Kazanchis", count: 187 },
  { location: "Piassa", count: 156 },
  { location: "CMC", count: 143 },
  { location: "Gerji", count: 132 },
];
</script>

<style scoped>
/* No custom CSS needed if Tailwind is fully adopted */
</style>
