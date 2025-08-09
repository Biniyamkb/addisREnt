<template>
  <!-- Equivalent to <div className="flex h-screen w-full"> -->
  <div class="flex h-screen w-full">
    <!-- Equivalent to <DashboardSidebar activeSection={activeSection} onSectionChange={setActiveSection} /> -->
    <!-- We use ':' for props binding and '@' for event listening in Vue -->
    <DashboardSidebar
      :active-section="activeSection"
      @section-change="handleSectionChange"
    />

    <!-- Equivalent to <main className="flex-1 overflow-auto"> -->
    <main class="flex-1 overflow-y-auto bg-gray-100">
      <!-- Equivalent to <DashboardContent activeSection={activeSection} /> -->
      <DashboardContent :active-section="activeSection" />
    </main>
  </div>
</template>

<script setup>
// Equivalent to `import { useState } from "react";` -> `import { ref } from 'vue';`
import { ref } from "vue";

// Import the child components used in this template.
// These are the components you'll need to create/convert next.
import DashboardSidebar from "./components/DashboardSidebar.vue";
import DashboardContent from "./components/DashboardContent.vue";

// Reactive state for the currently active dashboard section.
// Equivalent to `const [activeSection, setActiveSection] = useState("overview");`
const activeSection = ref("overview");

// Function to update the active section when an event is received from DashboardSidebar.
// Equivalent to the `setActiveSection` part of the useState hook.
const handleSectionChange = (sectionName) => {
  activeSection.value = sectionName;
};

// The `SidebarProvider` from React is a Context API construct.
// In Vue, for this parent-child communication, `props` (activeSection) and `emits` (section-change)
// are the standard way to pass data down and events up, as demonstrated here.
// You do not need a direct Vue equivalent to `SidebarProvider` for this specific interaction.
</script>

<style scoped>
/*
  This component's styling uses Tailwind CSS utility classes directly in the template.
  Therefore, no custom CSS is typically needed in this <style> block.
  The 'scoped' attribute ensures any styles here (if you were to add them)
  only affect this component.
*/
</style>
