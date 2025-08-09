<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Content Moderation</h1>
      <p class="text-gray-500 text-lg">
        Review reported content and user complaints
      </p>
    </div>

    <!-- Stats Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Card 1: Open Reports -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Open Reports</h3>
        <div class="text-3xl font-bold text-gray-900">23</div>
        <p class="text-xs text-red-600">+3 new today</p>
      </div>

      <!-- Card 2: Under Review -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Under Review</h3>
        <div class="text-3xl font-bold text-gray-900">8</div>
      </div>

      <!-- Card 3: Resolved This Week -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">
          Resolved This Week
        </h3>
        <div class="text-3xl font-bold text-gray-900">45</div>
      </div>

      <!-- Card 4: High Priority -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">High Priority</h3>
        <div class="text-3xl font-bold text-gray-900">5</div>
      </div>
    </div>

    <!-- Recent Reports Table -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <h3 class="text-xl font-semibold text-gray-900 mb-4">Recent Reports</h3>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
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
                Title
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Reporter
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Reason
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Priority
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Status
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
            <tr v-for="report in reportData" :key="report.id">
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {{ report.type }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ report.title }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ report.reporter }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ report.reason }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="{
                    'bg-red-100 text-red-800': report.priority === 'High',
                    'bg-yellow-100 text-yellow-800':
                      report.priority === 'Medium',
                    'bg-green-100 text-green-800': report.priority === 'Low',
                  }"
                >
                  {{ report.priority }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="{
                    'bg-red-100 text-red-800': report.status === 'Open',
                    'bg-yellow-100 text-yellow-800':
                      report.status === 'Under Review',
                    'bg-green-100 text-green-800': report.status === 'Resolved',
                  }"
                >
                  {{ report.status }}
                </span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
              >
                <div class="flex items-center justify-end gap-2">
                  <button
                    class="text-gray-500 hover:text-blue-600 p-2 rounded-md transition-colors duration-200"
                    aria-label="View report details"
                  >
                    <Eye class="h-4 w-4" />
                  </button>
                  <template v-if="report.status !== 'Resolved'">
                    <button
                      class="text-green-600 hover:text-green-800 p-2 rounded-md transition-colors duration-200"
                      aria-label="Resolve report"
                    >
                      <CheckCircle class="h-4 w-4" />
                    </button>
                    <button
                      class="text-red-600 hover:text-red-800 p-2 rounded-md transition-colors duration-200"
                      aria-label="Dismiss report"
                    >
                      <XCircle class="h-4 w-4" />
                    </button>
                  </template>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No props needed for ModerationSection itself.

// --- Icon Imports for Vue ---
// You will need 'lucide-vue-next' for these icons
import { AlertTriangle, Eye, CheckCircle, XCircle } from "lucide-vue-next"; // <-- IMPORTANT: Dependency for icons

// Data for the report table
const reportData = [
  {
    id: 1,
    type: "Property",
    title: "Suspicious Listing in Bole",
    reporter: "John Doe",
    reason: "Fake Photos",
    status: "Open",
    priority: "High",
  },
  {
    id: 2,
    type: "User",
    title: "Inappropriate Behavior",
    reporter: "Jane Smith",
    reason: "Harassment",
    status: "Under Review",
    priority: "Medium",
  },
  {
    id: 3,
    type: "Content",
    title: "Misleading Blog Post",
    reporter: "Bob Wilson",
    reason: "False Information",
    status: "Resolved",
    priority: "Low",
  },
  {
    id: 4,
    type: "Property",
    title: "Overpriced Listing",
    reporter: "Alice Brown",
    reason: "Price Manipulation",
    status: "Open",
    priority: "Medium",
  },
];
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
