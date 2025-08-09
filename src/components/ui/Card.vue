<script setup lang="ts">
// Vue's way to define component props and render dynamic content.
// We are defining each sub-component as a separate constant and exporting it.

// Card Component
// Equivalent to: function Card({ className, ...props }: React.ComponentProps<"div">)
const Card = defineComponent({
  name: "Card",
  inheritAttrs: false, // Prevent root element from inheriting all attrs by default
  setup(_, { attrs, slots }) {
    // Props are accessed via `attrs` as they are inherited
    const { class: className, ...restAttrs } = attrs; // Extract 'class' prop

    return () =>
      h(
        "div",
        {
          "data-slot": "card",
          class: [
            "bg-white text-gray-900 flex flex-col gap-6 rounded-xl border border-gray-200", // Base styles
            className, // Class passed from parent
          ],
          ...restAttrs, // Pass remaining attributes
        },
        slots.default?.()
      ); // Render default slot content
  },
});

// CardHeader Component
// Equivalent to: function CardHeader({ className, ...props }: React.ComponentProps<"div">)
const CardHeader = defineComponent({
  name: "CardHeader",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "div",
        {
          "data-slot": "card-header",
          class: [
            // Tailwind container queries might need specific setup (e.g. postcss plugin)
            // For now, these are direct translations of classes
            "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// CardTitle Component
// Equivalent to: function CardTitle({ className, ...props }: React.ComponentProps<"div">)
const CardTitle = defineComponent({
  name: "CardTitle",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "h4",
        {
          // Changed to h3 for semantic hierarchy within CardTitle usually
          "data-slot": "card-title",
          class: [
            "text-lg font-semibold leading-none tracking-tight", // Added more semantic styles
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// CardDescription Component
// Equivalent to: function CardDescription({ className, ...props }: React.ComponentProps<"div">)
const CardDescription = defineComponent({
  name: "CardDescription",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "p",
        {
          "data-slot": "card-description",
          class: [
            "text-sm text-gray-500", // Equivalent to text-muted-foreground
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// CardAction Component
// Equivalent to: function CardAction({ className, ...props }: React.ComponentProps<"div">)
const CardAction = defineComponent({
  name: "CardAction",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "div",
        {
          "data-slot": "card-action",
          class: [
            "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// CardContent Component
// Equivalent to: function CardContent({ className, ...props }: React.ComponentProps<"div">)
const CardContent = defineComponent({
  name: "CardContent",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "div",
        {
          "data-slot": "card-content",
          class: [
            "px-6",
            "last:pb-6", // Equivalent to `[&:last-child]:pb-6`
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// CardFooter Component
// Equivalent to: function CardFooter({ className, ...props }: React.ComponentProps<"div">)
const CardFooter = defineComponent({
  name: "CardFooter",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const { class: className, ...restAttrs } = attrs;
    return () =>
      h(
        "div",
        {
          "data-slot": "card-footer",
          class: [
            "flex items-center px-6 pb-6",
            "[.border-t]:pt-6", // For elements with border-t, add pt-6
            className,
          ],
          ...restAttrs,
        },
        slots.default?.()
      );
  },
});

// Import h and defineComponent from Vue
import { h, defineComponent } from "vue";

// Export all components so they can be imported from this file
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
</script>

<template>
  <!-- This template section is empty because these are "renderless" components or components
       that are dynamically created via the `h` function in the setup script.
       Users will import { Card } from './components/ui/Card.vue' and use it like <Card>...</Card>
       in their parent components.
  -->
  <div>
    <!-- This div is just a placeholder for the component file itself.
         The actual components are exported from the script setup. -->
  </div>
</template>

<style scoped>
/*
  These are fundamental UI components. Their styling is primarily
  driven by Tailwind CSS classes directly within the component's setup function.
  Any specific, non-utility CSS unique to these components would go here.
*/
</style>
