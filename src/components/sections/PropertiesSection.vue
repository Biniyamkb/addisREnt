<template>
  <div class="space-y-6">
    <!-- Section Header and Add Property Button -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Property Management</h1>
        <p class="text-gray-500 text-lg">Review and manage property listings</p>
      </div>
      <!-- Equivalent to <Button> -->
      <button
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center transition-colors duration-200"
      >
        <Building class="w-4 h-4 mr-2" />
        Add Property
      </button>
    </div>

    <!-- Property Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in propertyStats"
        :key="stat.label"
        class="bg-white p-6 rounded-lg shadow-md"
      >
        <div class="pb-2">
          <h3 class="text-sm font-medium text-gray-500">{{ stat.label }}</h3>
        </div>
        <div class="text-3xl font-bold text-gray-900">
          {{ stat.value.toLocaleString() }}
        </div>
        <p
          :class="`text-xs ${
            stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`"
        >
          {{ stat.change }}
        </p>
      </div>
    </div>

    <!-- Properties Table Card -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <div
        class="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4"
      >
        <h3 class="text-xl font-semibold text-gray-900">Property Listings</h3>
        <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <!-- Search Input -->
          <div class="relative">
            <Search
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
            />
            <!-- Equivalent to <Input> with value and onChange -->
            <input
              type="text"
              placeholder="Search properties..."
              v-model="searchTerm"
              class="border border-gray-300 rounded-md px-4 py-2 pl-10 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <!-- Property Type Select -->
          <!-- Equivalent to <Select> with value and onValueChange -->
          <select
            v-model="filterType"
            class="border border-gray-300 rounded-md px-4 py-2 w-full sm:w-40 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>

          <!-- Status Select -->
          <select
            v-model="filterStatus"
            class="border border-gray-300 rounded-md px-4 py-2 w-full sm:w-40 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <!-- Property Listings Table -->
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Title
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Owner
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
                Location
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Price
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
                Views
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
            <tr v-for="property in filteredProperties" :key="property.id">
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate"
              >
                {{ property.title }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ property.owner }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {{ property.type }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ property.location }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ property.price }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  :class="getStatusColor(property.status)"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                >
                  {{ property.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ property.views }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
              >
                <div class="flex items-center justify-end gap-2">
                  <template v-if="property.status === 'Pending'">
                    <button
                      class="text-green-600 hover:text-green-800 p-2 rounded-md transition-colors duration-200"
                      aria-label="Approve property"
                    >
                      <CheckCircle class="h-4 w-4" />
                    </button>
                    <button
                      class="text-red-600 hover:text-red-800 p-2 rounded-md transition-colors duration-200"
                      aria-label="Reject property"
                    >
                      <XCircle class="h-4 w-4" />
                    </button>
                  </template>

                  <!-- Basic Dropdown Menu (functional, but not fully styled/accessible as a custom component) -->
                  <div class="relative inline-block text-left">
                    <button
                      class="h-8 w-8 p-0 inline-flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-md transition-colors duration-200"
                      aria-label="Open menu"
                      @click="toggleDropdown(property.id)"
                    >
                      <span class="sr-only">Open menu</span>
                      <MoreHorizontal class="h-4 w-4" />
                    </button>

                    <div
                      v-if="openDropdownId === property.id"
                      class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="menu-button"
                    >
                      <div class="py-1" role="none">
                        <button
                          class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                          role="menuitem"
                        >
                          <Eye class="w-4 h-4 mr-2" />
                          View Details
                        </button>
                        <button
                          class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                          role="menuitem"
                        >
                          Edit Property
                        </button>
                        <button
                          class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                          role="menuitem"
                        >
                          Contact Owner
                        </button>
                        <button
                          class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                          role="menuitem"
                        >
                          Remove Listing
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr v-if="filteredProperties.length === 0">
              <td colspan="8" class="text-center py-8 text-gray-500">
                No properties found matching your criteria.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

// --- Icon Imports for Vue ---
// You will need 'lucide-vue-next' for these icons
import {
  MoreHorizontal,
  Search,
  Building,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-vue-next";

// Reactive state variables (equivalent to React's useState)
const searchTerm = ref("");
const filterType = ref("all");
const filterStatus = ref("all");
const openDropdownId = ref<number | null>(null); // To manage which dropdown is open

// Data for properties table
const propertyData = [
  {
    id: 1,
    title: "Modern 2BR Apartment in Bole",
    owner: "Meron Tadesse",
    type: "Apartment",
    location: "Bole",
    price: "$1,200/month",
    status: "Approved",
    dateSubmitted: "2024-02-20",
    views: 234,
  },
  {
    id: 2,
    title: "Luxury Villa in Kazanchis",
    owner: "Abebe Kebede",
    type: "House",
    location: "Kazanchis",
    price: "$2,500/month",
    status: "Pending",
    dateSubmitted: "2024-02-22",
    views: 67,
  },
  {
    id: 3,
    title: "Commercial Space in CMC",
    owner: "Sara Mohammed",
    type: "Commercial",
    location: "CMC",
    price: "$3,000/month",
    status: "Rejected",
    dateSubmitted: "2024-02-18",
    views: 45,
  },
  {
    id: 4,
    title: "Studio Apartment in Piassa",
    owner: "Daniel Haile",
    type: "Apartment",
    location: "Piassa",
    price: "$800/month",
    status: "Approved",
    dateSubmitted: "2024-02-21",
    views: 156,
  },
  {
    id: 5,
    title: "Land Plot in Gerji",
    owner: "Yonas Bekele",
    type: "Land",
    location: "Gerji",
    price: "$150,000",
    status: "Pending",
    dateSubmitted: "2024-02-23",
    views: 89,
  },
];

// Data for property statistics cards
const propertyStats = [
  { label: "Total Listings", value: 8432, change: "+8.2%" },
  { label: "Pending Approval", value: 124, change: "+15%" },
  { label: "Approved Today", value: 45, change: "+12%" },
  { label: "Rejected", value: 23, change: "-5%" },
];

// Computed property for filtered properties (equivalent to React's filteredProperties logic)
const filteredProperties = computed(() => {
  return propertyData.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      property.owner.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.value.toLowerCase());
    const matchesType =
      filterType.value === "all" ||
      property.type.toLowerCase() === filterType.value;
    const matchesStatus =
      filterStatus.value === "all" ||
      property.status.toLowerCase() === filterStatus.value;

    return matchesSearch && matchesType && matchesStatus;
  });
});

// Function to get status-specific Tailwind classes
const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "approved":
      return "bg-green-100 text-green-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Function to toggle the dropdown for a specific property
const toggleDropdown = (id: number) => {
  openDropdownId.value = openDropdownId.value === id ? null : id;
};

// Handle clicks outside the dropdown to close it
// This is a common pattern for dropdowns. You might want to extract this into a reusable directive or component.
import { onMounted, onUnmounted } from "vue";
const handleClickOutside = (event: MouseEvent) => {
  // Check if the click was outside any open dropdown
  if (openDropdownId.value !== null) {
    const dropdownElement = document.querySelector(
      `.relative:has(button[aria-label="Open menu"])`
    ); // A bit generic, might need refinement
    if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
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
  With Tailwind CSS, this <style> block will likely remain empty
  or contain minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
