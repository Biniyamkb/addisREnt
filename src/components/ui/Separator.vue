<script setup lang="ts">
import { computed } from "vue";
import { cn } from "./utils"; // Assuming a 'cn' utility for class merging exists

// Define the component's props using withDefaults for default values
const props = withDefaults(
  defineProps<{
    className?: string;
    orientation?: "horizontal" | "vertical";
    decorative?: boolean;
  }>(),
  {
    orientation: "horizontal",
    decorative: true,
  }
);

// Compute the class string by merging base, orientation-specific, and user-provided classes
const computedClasses = computed(() =>
  cn(
    "bg-border shrink-0",
    props.orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
    props.className
  )
);
</script>

<template>
  <div
    data-slot="separator-root"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="!decorative ? orientation : undefined"
    :data-orientation="orientation"
    :class="computedClasses"
    v-bind="$attrs"
  />
</template>
