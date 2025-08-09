<script setup lang="ts">
import { h, defineComponent, useAttrs, PropType } from 'vue';
import {
  TabsRoot,
  TabsList,
  TabsTrigger,
  TabsContent,
} from 'radix-vue';

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
 import { cn } from '../../lib/utils';

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return attrs; // For simplicity, pass all attrs, cn handles class merging for 'class'
};

// --- Tabs Component (Root) ---
// Equivalent to: function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>)
const Tabs = defineComponent({
  name: "Tabs",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue TabsRoot has props like 'defaultValue', 'modelValue', 'onValueChange', 'orientation', 'activationMode'
    defaultValue: { type: String, required: false },
    modelValue: { type: String, required: false },
    onValueChange: { type: Function as PropType<(value: string) => void>, required: false },
    orientation: { type: String as PropType<'horizontal' | 'vertical'>, required: false },
    activationMode: { type: String as PropType<'automatic' | 'manual'>, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TabsRoot,
        {
          "data-slot": "tabs",
          class: cn("flex flex-col gap-2", props.class),
          ...props, // Pass explicit props like modelValue, defaultValue
          ...passedAttrs, // Pass all other attributes
        },
        slots.default?.()
      );
  },
});

// --- TabsList Component ---
// Equivalent to: function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>)
const TabsListComp = defineComponent({ // Renamed to TabsListComp to avoid conflict with Radix component import
  name: "TabsList",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TabsList, // Using the imported Radix Vue TabsList
        {
          "data-slot": "tabs-list",
          class: cn(
            "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex",
            props.class,
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- TabsTrigger Component ---
// Equivalent to: function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>)
const TabsTriggerComp = defineComponent({ // Renamed to TabsTriggerComp
  name: "TabsTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue TabsTrigger has props like 'value', 'disabled'
    value: { type: String, required: true },
    disabled: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TabsTrigger, // Using the imported Radix Vue TabsTrigger
        {
          "data-slot": "tabs-trigger",
          class: cn(
            "data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.class,
          ),
          value: props.value,
          disabled: props.disabled,
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- TabsContent Component ---
// Equivalent to: function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>)
const TabsContentComp = defineComponent({ // Renamed to TabsContentComp
  name: "TabsContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue TabsContent has props like 'value', 'forceMount'
    value: { type: String, required: true },
    forceMount: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TabsContent, // Using the imported Radix Vue TabsContent
        {
          "data-slot": "tabs-content",
          class: cn("flex-1 outline-none", props.class),
          value: props.value,
          forceMount: props.forceMount,
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// Export with original names for external consumption
export {
  Tabs,
  TabsListComp as TabsList,
  TabsTriggerComp as TabsTrigger,
  TabsContentComp as TabsContent,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>