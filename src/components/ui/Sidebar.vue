<!-- components/ui/SidebarProvider.vue -->

<!-- 
  SCRIPT 1: Normal script for exports.
  We export the InjectionKey and the composable function from here.
-->
<script lang="ts">
import { inject, type InjectionKey, type Ref, type ComputedRef } from "vue";

// Define the type for the provided context for type safety
export interface SidebarContextValue {
  state: ComputedRef<"expanded" | "collapsed">;
  open: ComputedRef<boolean>;
  setOpen: (value: boolean) => void;
  isMobile: Ref<boolean>;
  openMobile: Ref<boolean>;
  setOpenMobile: (value: boolean) => void;
  toggleSidebar: () => void;
}

// Create and export the key for provide/inject
export const SidebarContextKey: InjectionKey<SidebarContextValue> =
  Symbol("SidebarContext");

// Export a composable function for easy access in child components
export function useSidebar() {
  const context = inject(SidebarContextKey);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}
</script>

<!-- 
  SCRIPT 2: <script setup> for the component's logic.
-->
<script setup lang="ts">
import { ref, computed, provide, onMounted, onUnmounted, watch } from "vue";
import { useIsMobile } from "./useIsMobile"; // Make sure this path is correct
import { cn } from "./utils"; // Make sure this path is correct
import { TooltipProvider } from "./tooltip"; // Assuming this component exists

// --- Constants ---
const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

// --- Props and Emits ---
const props = withDefaults(
  defineProps<{
    defaultOpen?: boolean;
    open?: boolean; // For controlled component
    className?: string;
    style?: object;
  }>(),
  {
    defaultOpen: true,
  }
);

const emit = defineEmits<{
  (e: "update:open", value: boolean): void; // For v-model:open
  (e: "openChange", value: boolean): void; // For @onOpenChange
}>();

// --- State Management ---
const isMobile = useIsMobile();
const openMobile = ref(false);

// Internal state for when the component is "uncontrolled"
const _open = ref(props.defaultOpen);

// Determines if the component is controlled by a parent (using the `open` prop)
const isControlled = computed(() => props.open !== undefined);

// **FIXED**: This computed property correctly handles both controlled and uncontrolled states
const open = computed({
  get() {
    return isControlled.value ? props.open! : _open.value;
  },
  set(value) {
    // If controlled, we only emit events for the parent to handle
    if (isControlled.value) {
      emit("update:open", value);
      emit("openChange", value);
    } else {
      // If uncontrolled, we update our own internal state
      _open.value = value;
      emit("openChange", value); // Also emit the change event
    }
  },
});

// --- Methods ---
const setOpen = (value: boolean) => {
  open.value = value; // The setter of our computed property handles the logic
};

const toggleSidebar = () => {
  if (isMobile.value) {
    openMobile.value = !openMobile.value;
  } else {
    // Toggling just sets the 'open' computed property to its opposite
    open.value = !open.value;
  }
};

// --- Side Effects (Watchers & Lifecycle) ---

// Update cookie whenever the final open state changes
watch(open, (newValue) => {
  document.cookie = `${SIDEBAR_COOKIE_NAME}=${newValue}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
});

// Add keyboard shortcut listener
onMounted(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (
      event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
      (event.metaKey || event.ctrlKey)
    ) {
      event.preventDefault();
      toggleSidebar();
    }
  };
  window.addEventListener("keydown", handleKeyDown);
  onUnmounted(() => {
    window.removeEventListener("keydown", handleKeyDown);
  });
});

// --- Derived State and Styles ---
const state = computed<"expanded" | "collapsed">(() =>
  open.value ? "expanded" : "collapsed"
);

// **FIXED**: Style is now a computed property, so it's reactive
const sidebarStyle = computed(() => ({
  "--sidebar-width": SIDEBAR_WIDTH,
  "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
  ...props.style,
}));

// --- Provide Context to Children ---
// **FIXED**: Provide reactive refs and computeds directly
provide(SidebarContextKey, {
  state,
  open,
  setOpen,
  isMobile,
  openMobile,
  setOpenMobile: (value: boolean) => (openMobile.value = value),
  toggleSidebar,
});
</script>

<template>
  <!-- **FIXED**: Removed the incorrect .Provider wrapper -->
  <TooltipProvider :delay-duration="0">
    <div
      data-slot="sidebar-wrapper"
      :style="sidebarStyle"
      :class="
        cn(
          'group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full',
          props.className
        )
      "
      v-bind="$attrs"
    >
      <slot />
    </div>
  </TooltipProvider>
</template>
