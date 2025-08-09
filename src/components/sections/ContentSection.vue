<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Content Management</h1>
      <p class="text-gray-500 text-lg">
        Manage blog posts, articles, and user-generated content
      </p>
    </div>

    <!-- Stats Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Card 1: Published -->
      <!-- Equivalent to <Card> -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <!-- Equivalent to <CardHeader> and <CardTitle> -->
        <h3 class="text-sm font-medium text-gray-500 mb-2">Published</h3>
        <!-- Equivalent to <CardContent> -->
        <div class="text-3xl font-bold text-gray-900">156</div>
      </div>

      <!-- Card 2: Pending Review -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Pending Review</h3>
        <div class="text-3xl font-bold text-gray-900">23</div>
      </div>

      <!-- Card 3: Drafts -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">Drafts</h3>
        <div class="text-3xl font-bold text-gray-900">45</div>
      </div>

      <!-- Card 4: This Month -->
      <div class="bg-white p-6 rounded-lg shadow-md">
        <h3 class="text-sm font-medium text-gray-500 mb-2">This Month</h3>
        <div class="text-3xl font-bold text-gray-900">34</div>
      </div>
    </div>

    <!-- Content Queue Table -->
    <!-- Equivalent to <Card> -->
    <div class="bg-white p-6 rounded-lg shadow-md">
      <!-- Equivalent to <CardHeader> and <CardTitle> -->
      <h3 class="text-xl font-semibold text-gray-900 mb-4">Content Queue</h3>
      <!-- Equivalent to <CardContent> -->
      <div>
        <!-- Equivalent to <Table> -->
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <!-- Equivalent to <TableHeader> -->
            <thead class="bg-gray-50">
              <!-- Equivalent to <TableRow> -->
              <tr>
                <!-- Equivalent to <TableHead> -->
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
                  Author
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
                  Date
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <!-- Equivalent to <TableBody> -->
            <tbody class="bg-white divide-y divide-gray-200">
              <!-- Equivalent to {contentData.map((item) => ...)} -->
              <tr v-for="item in contentData" :key="item.id">
                <!-- Equivalent to <TableCell> -->
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                >
                  {{ item.title }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ item.author }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <!-- Equivalent to <Badge variant="outline"> -->
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    {{ item.type }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <!-- Equivalent to <Badge className={...}> -->
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="{
                      'bg-green-100 text-green-800':
                        item.status === 'Published',
                      'bg-yellow-100 text-yellow-800':
                        item.status === 'Pending',
                      'bg-gray-100 text-gray-800': item.status === 'Draft',
                    }"
                  >
                    {{ item.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ item.date }}
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                >
                  <div class="flex items-center justify-end gap-2">
                    <!-- Equivalent to <Button variant="ghost" size="sm" aria-label="View content"> -->
                    <button
                      class="text-gray-500 hover:text-blue-600 p-2 rounded-md transition-colors duration-200"
                      aria-label="View content"
                    >
                      <Eye class="h-4 w-4" />
                    </button>
                    <!-- Equivalent to item.status === "Pending" && (...) -->
                    <template v-if="item.status === 'Pending'">
                      <button
                        class="text-green-600 hover:text-green-800 p-2 rounded-md transition-colors duration-200"
                        aria-label="Approve content"
                      >
                        <CheckCircle class="h-4 w-4" />
                      </button>
                      <button
                        class="text-red-600 hover:text-red-800 p-2 rounded-md transition-colors duration-200"
                        aria-label="Reject content"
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
  </div>
</template>

<script setup lang="ts">
// No props needed for ContentSection itself as per the original React code.

// --- Icon Imports for Vue ---
// You will need to install 'lucide-vue-next'
import { CheckCircle, XCircle, Eye } from "lucide-vue-next"; // <-- IMPORTANT: Dependency for icons

// Data for the content table
const contentData = [
  {
    id: 1,
    title: "Best Areas to Live in Addis Ababa",
    author: "Admin",
    type: "Blog Post",
    status: "Published",
    date: "2024-02-20",
  },
  {
    id: 2,
    title: "Property Investment Guide 2024",
    author: "John Smith",
    type: "Article",
    status: "Pending",
    date: "2024-02-22",
  },
  {
    id: 3,
    title: "Rental Market Trends",
    author: "Jane Doe",
    type: "Blog Post",
    status: "Draft",
    date: "2024-02-18",
  },
  {
    id: 4,
    title: "How to Choose the Right Property",
    author: "Bob Wilson",
    type: "Guide",
    status: "Pending",
    date: "2024-02-21",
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
