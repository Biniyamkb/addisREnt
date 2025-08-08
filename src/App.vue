<template>
  <SidebarProvider>
    <div class="flex h-screen w-full">
      <DashboardSidebar
        :active-section="activeSection"
        @section-change="setActiveSection"
      />
      <main class="flex-1 overflow-auto">
        <DashboardContent :active-section="activeSection" />
      </main>
    </div>
  </SidebarProvider>
</template>

<script>
import { ref } from "vue";
import SidebarProvider from "./components/ui/SidebarProvider.vue";
// import DashboardSidebar from './components/DashboardSidebar.vue';
// import DashboardContent from './components/DashboardContent.vue';

export default {
  components: {
    SidebarProvider,
    // DashboardSidebar,
    // DashboardContent,
  },
  setup() {
    const activeSection = ref("overview");

    const setActiveSection = (section) => {
      activeSection.value = section;
    };

    return {
      activeSection,
      setActiveSection,
    };
  },
};
</script>

<style scoped>
/* Add any necessary styles here */
</style>
