<template>
  <!-- Equivalent to <Sidebar> - converted to a basic aside with Tailwind styling -->
  <aside
    class="w-64 bg-gray-800 text-gray-100 flex flex-col h-screen fixed left-0 top-0 shadow-lg overflow-y-auto"
  >
    <!-- Equivalent to <SidebarHeader className="p-6"> -->
    <div class="p-6 text-center border-b border-gray-700">
      <div class="flex items-center gap-2">
        <div
          class="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center"
        >
          <span class="text-white font-bold">AR</span>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-blue-400">AddisRent</h2>
          <p class="text-gray-400 text-sm">Admin Dashboard</p>
        </div>
      </div>
    </div>

    <!-- Equivalent to <SidebarContent> -->
    <div class="flex-grow py-4">
      <!-- Equivalent to <SidebarMenu> - converted to a nav/ul structure -->
      <nav>
        <ul>
          <!-- Equivalent to {menuItems.map((item) => ...)} with <SidebarMenuItem> and <SidebarMenuButton> -->
          <li v-for="item in menuItems" :key="item.id">
            <button
              class="flex items-center w-full py-3 px-5 text-lg rounded-md text-left hover:bg-gray-700 hover:text-white transition duration-200 ease-in-out"
              :class="{
                'bg-blue-600 text-white font-bold': activeSection === item.id,
              }"
              @click="emitSectionChange(item.id)"
            >
              <!-- Icon rendering: item.icon is a Vue component imported below -->
              <component :is="item.icon" class="w-5 h-5 mr-3" />
              <span>{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
// Vue's way to define props (equivalent to DashboardSidebarProps interface)
// and events (equivalent to onSectionChange prop)
import { defineProps, defineEmits } from "vue";

// --- Icon Imports for Vue ---
// Instead of 'lucide-react', we use 'lucide-vue-next'
// You will need to install this dependency.
import {
  BarChart3,
  Users,
  Building,
  Home,
  DollarSign,
  FileText,
  Activity,
  Settings,
  Shield,
} from "lucide-vue-next"; // <-- IMPORTANT: This is the new dependency

// Define the shape of our props
const props = defineProps<{
  activeSection: string;
}>();

// Define the events this component can emit
const emit = defineEmits(["section-change"]);

// The menu items array
// The 'icon' property now refers to the imported Vue icon components
const menuItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "users", label: "Users", icon: Users },
  { id: "properties", label: "Properties", icon: Building },
  { id: "rentals", label: "Rentals", icon: Home },
  { id: "sales", label: "Sales", icon: DollarSign },
  { id: "content", label: "Content", icon: FileText },
  { id: "traffic", label: "Traffic", icon: Activity },
  { id: "moderation", label: "Moderation", icon: Shield },
  { id: "settings", label: "Settings", icon: Settings },
];

// Function to emit the 'section-change' event to the parent (App.vue)
const emitSectionChange = (section: string) => {
  emit("section-change", section);
};
</script>

<style scoped>
/*
  With Tailwind CSS, most styling is applied via utility classes in the template.
  This <style> block is usually empty or contains only very specific, non-utility
  CSS for this component. The 'scoped' attribute keeps these styles local.
*/
</style>
