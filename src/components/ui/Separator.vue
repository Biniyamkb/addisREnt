<script setup lang="ts">
import { PropType } from 'vue';
import {
  SeparatorRoot,
} from 'radix-vue';

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from '../../lib/utils';

interface SeparatorProps {
  /**
   * Additional CSS classes to apply to the separator.
   */
  className?: string;
  /**
   * The orientation of the separator.
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Whether the separator is purely decorative.
   * If true, it won't be announced to assistive technologies.
   * @default true
   */
  decorative?: boolean;
}

// Define component props with default values and types
const props = withDefaults(defineProps<SeparatorProps>(), {
  orientation: 'horizontal',
  decorative: true,
});
</script>

<template>
  <SeparatorRoot
    data-slot="separator-root"
    :decorative="props.decorative"
    :orientation="props.orientation"
    :class="cn(
      'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
      props.className,
    )"
    v-bind="$attrs"
  />
</template>