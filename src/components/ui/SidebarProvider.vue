<!-- components/ui/SidebarProvider.vue -->

<!-- 
  SCRIPT 1: Normal <script> for exports.
  Use this block to export anything that needs to be imported by other components,
  like the context injection key.
-->
<script lang="ts">
import type { InjectionKey, ComputedRef, Ref } from "vue";

// Define the shape of the data that will be provided.
// This ensures type safety in child components that inject the context.
export interface SidebarContextValue {
  state: ComputedRef<"expanded" | "collapsed">;
  open: ComputedRef<boolean>;
  setOpen: (value: boolean | ((currentValue: boolean) => boolean)) => void;
  isMobile: Ref<boolean>;
  openMobile: Ref<boolean>;
  setOpenMobile: (value: boolean) => void;
  toggleSidebar: () => void;
}

// Create and EXPORT the InjectionKey. It uses the interface we defined above.
export const SidebarContextKey: InjectionKey<SidebarContextValue> =
  Symbol("SidebarContext");
</script>

<!-- 
  SCRIPT 2: <script setup> for component logic.
  This is where all the reactive state, methods, and lifecycle hooks for this
  specific component instance live.
-->
<script setup lang="ts">
import { ref, computed, provide, onMounted, onUnmounted, watch } from "vue";
import { useIsMobile } from "./useIsMobile";
import { cn } from "./utils";
import { TooltipProvider } from "./tooltip";

// --- Constants ---
const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

// --- Props Definition ---
const props = withDefaults(
  defineProps<{
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
    style?: object;
  }>(),
  {
    defaultOpen: true,
  }
);

// For v-model:open support
const emit = defineEmits(["update:open"]);

// --- State Management ---
const isMobile = useIsMobile();
const openMobile = ref(false);
const _open = ref(props.defaultOpen);
const isControlled = computed(() => props.open !== undefined);
const open = computed(() => (isControlled.value ? props.open! : _open.value));

// --- Methods ---
const setOpen = (value: boolean | ((currentValue: boolean) => boolean)) => {
  const newValue = typeof value === "function" ? value(open.value) : value;
  if (props.onOpenChange) {
    props.onOpenChange(newValue);
  }
  emit("update:open", newValue);
  if (!isControlled.value) {
    _open.value = newValue;
  }
};

const toggleSidebar = () => {
  if (isMobile.value) {
    openMobile.value = !openMobile.value;
  } else {
    setOpen((val) => !val);
  }
};

// --- Side Effects (Lifecycle Hooks) ---
watch(open, (newValue) => {
  document.cookie = `${SIDEBAR_COOKIE_NAME}=${newValue}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
});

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

const sidebarStyle = computed(() => ({
  "--sidebar-width": SIDEBAR_WIDTH,
  "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
  ...props.style,
}));

// --- Provide Context to Children ---
// Provide all necessary data and methods to child components
// using the InjectionKey we exported from the other script block.
provide(SidebarContextKey, {
  state,
  open,
  setOpen,
  isMobile,
  openMobile,
  setOpenMobile: (value: boolean) => {
    openMobile.value = value;
  },
  toggleSidebar,
});
</script>

<template>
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
