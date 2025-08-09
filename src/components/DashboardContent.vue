<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";

// Import all section components.
// IMPORTANT: These files (e.g., OverviewSection.vue) must also be converted to Vue components.
import OverviewSection from "./sections/OverviewSection.vue";
import UsersSection from "./sections/UsersSection.vue";
import PropertiesSection from "./sections/PropertiesSection.vue";
import RentalsSection from "./sections/RentalsSection.vue";
import SalesSection from "./sections/SalesSection.vue";
import ContentSection from "./sections/ContentSection.vue";
import TrafficSection from "./sections/TrafficSection.vue";
import ModerationSection from "./sections/ModerationSection.vue";
import SettingsSection from "./sections/SettingsSection.vue";

interface DashboardContentProps {
  activeSection: string;
}

// Define props for the component
const props = defineProps<DashboardContentProps>();

// Use a computed property to determine which component to render
const currentSectionComponent = computed(() => {
  switch (props.activeSection) {
    case "overview":
      return OverviewSection;
    case "users":
      return UsersSection;
    case "properties":
      return PropertiesSection;
    case "rentals":
      return RentalsSection;
    case "sales":
      return SalesSection;
    case "content":
      return ContentSection;
    case "traffic":
      return TrafficSection;
    case "moderation":
      return ModerationSection;
    case "settings":
      return SettingsSection;
    default:
      return OverviewSection; // Default to OverviewSection if activeSection is not matched
  }
});

// If you prefer async/lazy loading for sections, you could use defineAsyncComponent:
/*
const sectionComponents = {
  overview: defineAsyncComponent(() => import("./sections/OverviewSection.vue")),
  users: defineAsyncComponent(() => import("./sections/UsersSection.vue")),
  // ... and so on for all sections
};

const currentSectionComponent = computed(() => {
  return sectionComponents[props.activeSection] || sectionComponents.overview;
});
*/
</script>

<template>
  <div class="p-6">
    <!-- Vue's dynamic component feature: :is renders the component specified by the computed property -->
    <component :is="currentSectionComponent" />
  </div>
</template>
