<!-- components/ui/Button.vue -->

<!--
  SCRIPT 1: Normal <script> for Public Exports
  This block is for code that needs to be imported by other files.
  We define and export `buttonVariants` here.
-->
<script lang="ts">
import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
</script>

<!--
  SCRIPT 2: <script setup> for Component Logic
  This block contains all the internal logic for the component instance.
-->
<script setup lang="ts">
import { computed, useAttrs } from "vue";
import type { VariantProps } from "class-variance-authority";
import { cn } from "./utils"; // Assuming your cn function is in utils

// Define the variant props type using the exported `buttonVariants`
type ButtonVariantProps = VariantProps<typeof buttonVariants>;

// Define component props. The `as` prop replaces the `asChild` pattern.
const props = withDefaults(
  defineProps<{
    variant?: ButtonVariantProps["variant"];
    size?: ButtonVariantProps["size"];
    as?: string | object; // Can be 'a', 'div', or a component like RouterLink
  }>(),
  {
    as: "button", // Default to a <button> element
  }
);

// Get all non-prop attributes passed from the parent (e.g., class, id, href)
const attrs = useAttrs();

// Create the final class list by merging CVA variants with any class from the parent
const buttonClasses = computed(() =>
  cn(
    buttonVariants({ variant: props.variant, size: props.size }),
    attrs.class as string // Safely cast attrs.class to string
  )
);

// Filter out the 'class' attribute from being bound directly via v-bind="$attrs"
// This prevents it from being applied twice to the element.
const filteredAttrs = computed(() => {
  const newAttrs = { ...attrs };
  delete newAttrs.class;
  return newAttrs;
});
</script>

<template>
  <!-- 
    The <component :is="..."> tag dynamically renders the element or component
    specified in the `as` prop. This is the Vue equivalent of Radix's `asChild`.
  -->
  <component :is="as" :class="buttonClasses" v-bind="filteredAttrs">
    <slot />
  </component>
</template>
