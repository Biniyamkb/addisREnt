<template>
  <div class="space-y-6">
    <!-- Section Header and Action Buttons -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
        <p class="text-gray-500 text-lg">
          Manage user accounts, roles, and permissions
        </p>
      </div>
      <div class="flex gap-2">
        <!-- Export Button -->
        <button
          class="border border-gray-300 bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 rounded-md inline-flex items-center transition-colors duration-200"
        >
          <Download class="w-4 h-4 mr-2" />
          Export
        </button>
        <!-- Add User Button -->
        <button
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center transition-colors duration-200"
        >
          <UserPlus class="w-4 h-4 mr-2" />
          Add User
        </button>
      </div>
    </div>

    <!-- User Type Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <div
        v-for="stat in userStats"
        :key="stat.type"
        class="bg-white p-6 rounded-lg shadow-md"
      >
        <div class="pb-2">
          <h3 class="text-sm font-medium text-gray-500">{{ stat.type }}</h3>
        </div>
        <div class="text-3xl font-bold text-gray-900">
          {{ stat.count.toLocaleString() }}
        </div>
        <p class="text-xs text-green-600">{{ stat.growth }}</p>
      </div>
    </div>

    <!-- Filters and User Table Card -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <div
        class="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4"
      >
        <h3 class="text-xl font-semibold text-gray-900">All Users</h3>
        <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <!-- Search Input -->
          <div class="relative">
            <Search
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
            />
            <input
              type="text"
              placeholder="Search users..."
              v-model="searchTerm"
              class="border border-gray-300 rounded-md px-4 py-2 pl-10 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <!-- User Type Select Filter -->
          <select
            v-model="filterType"
            class="border border-gray-300 rounded-md px-4 py-2 w-full sm:w-40 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="tenant">Tenant</option>
            <option value="landlord">Landlord</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
            <option value="investor">Investor</option>
          </select>

          <!-- Status Select Filter -->
          <select
            v-model="filterStatus"
            class="border border-gray-300 rounded-md px-4 py-2 w-full sm:w-40 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <!-- Users Table -->
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Email
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Type
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Status
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Join Date
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Properties
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in filteredUsers" :key="user.id">
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ user.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.email }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {{ user.type }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  :class="getStatusColor(user.status)"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                >
                  {{ user.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.joinDate }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.properties }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
              >
                <!-- Basic Dropdown Menu (functional, but not fully styled/accessible as a custom component) -->
                <div class="relative inline-block text-left">
                  <button
                    class="h-8 w-8 p-0 inline-flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-md transition-colors duration-200"
                    aria-label="Open menu"
                    @click="toggleDropdown(user.id)"
                  >
                    <span class="sr-only">Open menu</span>
                    <MoreHorizontal class="h-4 w-4" />
                  </button>

                  <div
                    v-if="openDropdownId === user.id"
                    class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                  >
                    <div class="py-1" role="none">
                      <button
                        class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                        role="menuitem"
                      >
                        View Profile
                      </button>
                      <button
                        class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                        role="menuitem"
                      >
                        Edit User
                      </button>
                      <button
                        class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                        role="menuitem"
                      >
                        Change Role
                      </button>
                      <button
                        :class="[
                          user.status === 'Active'
                            ? 'text-orange-600 hover:bg-orange-50 hover:text-orange-700'
                            : 'text-green-600 hover:bg-green-50 hover:text-green-700',
                          'w-full text-left px-4 py-2 text-sm',
                        ]"
                        role="menuitem"
                        @click="handleStatusToggle(user.id)"
                      >
                        {{ user.status === "Active" ? "Suspend" : "Activate" }}
                      </button>
                      <button
                        class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                        role="menuitem"
                      >
                        Delete User
                      </button>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr v-if="filteredUsers.length === 0">
              <td colspan="7" class="text-center py-8 text-gray-500">
                No users found matching your criteria.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

// --- Icon Imports for Vue ---
import { MoreHorizontal, Search, UserPlus, Download } from "lucide-vue-next"; // <-- New/Used Icons from Lucide

// Reactive state variables (equivalent to React's useState)
const searchTerm = ref("");
const filterType = ref("all");
const filterStatus = ref("all");
const openDropdownId = ref<number | null>(null); // To manage which dropdown is open

// Data for users table (using ref to make it mutable if needed, though filteredUsers is computed)
const userData = ref([
  {
    id: 1,
    name: "Abebe Kebede",
    email: "abebe@email.com",
    type: "Tenant",
    status: "Active",
    joinDate: "2024-01-15",
    properties: 2,
  },
  {
    id: 2,
    name: "Meron Tadesse",
    email: "meron@email.com",
    type: "Landlord",
    status: "Active",
    joinDate: "2024-01-20",
    properties: 8,
  },
  {
    id: 3,
    name: "Daniel Haile",
    email: "daniel@email.com",
    type: "Buyer",
    status: "Suspended",
    joinDate: "2024-02-01",
    properties: 0,
  },
  {
    id: 4,
    name: "Sara Mohammed",
    email: "sara@email.com",
    type: "Seller",
    status: "Active",
    joinDate: "2024-02-10",
    properties: 3,
  },
  {
    id: 5,
    name: "Yonas Bekele",
    email: "yonas@email.com",
    type: "Investor",
    status: "Active",
    joinDate: "2024-02-15",
    properties: 12,
  },
  {
    id: 6,
    name: "Hanan Ahmed",
    email: "hanan@email.com",
    type: "Tenant",
    status: "Pending",
    joinDate: "2024-02-20",
    properties: 1,
  },
]);

// Data for user statistics cards
const userStats = [
  { type: "Tenants", count: 12450, growth: "+8.2%" },
  { type: "Landlords", count: 3420, growth: "+12.1%" },
  { type: "Buyers", count: 8960, growth: "+15.3%" },
  { type: "Sellers", count: 2180, growth: "+6.7%" },
  { type: "Investors", count: 890, growth: "+22.4%" },
];

// Computed property for filtered users
const filteredUsers = computed(() => {
  return userData.value.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.value.toLowerCase());
    const matchesType =
      filterType.value === "all" ||
      user.type.toLowerCase() === filterType.value;
    const matchesStatus =
      filterStatus.value === "all" ||
      user.status.toLowerCase() === filterStatus.value;

    return matchesSearch && matchesType && matchesStatus;
  });
});

// Function to get status-specific Tailwind classes
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "bg-green-100 text-green-800";
    case "suspended":
      return "bg-red-100 text-red-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Function to toggle the dropdown for a specific user
const toggleDropdown = (id: number) => {
  openDropdownId.value = openDropdownId.value === id ? null : id;
};

// Example function for handling status change (e.g., Suspend/Activate)
const handleStatusToggle = (userId: number) => {
  const userIndex = userData.value.findIndex((user) => user.id === userId);
  if (userIndex !== -1) {
    const currentUser = userData.value[userIndex];
    if (currentUser.status === "Active") {
      currentUser.status = "Suspended";
    } else {
      currentUser.status = "Active";
    }
    // This directly modifies the ref, which will trigger reactivity.
    // In a real app, you'd likely send an API request here.
  }
  openDropdownId.value = null; // Close dropdown after action
};

// Handle clicks outside the dropdown to close it
const handleClickOutside = (event: MouseEvent) => {
  if (openDropdownId.value !== null) {
    // A more robust way to find the dropdown container if needed
    const dropdownTrigger = (event.target as HTMLElement).closest(
      ".relative.inline-block"
    );
    if (!dropdownTrigger || !dropdownTrigger.contains(event.target as Node)) {
      openDropdownId.value = null;
    }
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
