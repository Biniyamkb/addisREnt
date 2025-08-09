<script setup lang="ts">
// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "../../lib/utils";

interface SkeletonProps {
  /**
   * Additional CSS classes to apply to the skeleton div.
   */
  className?: string;
}

// Define component props
const props = defineProps<SkeletonProps>();
</script>

<template>
  <div
    data-slot="skeleton"
    :class="cn('bg-accent animate-pulse rounded-md', props.className)"
    v-bind="$attrs"
  />
</template>