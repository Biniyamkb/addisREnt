<script setup lang="ts">
import { h, defineComponent, useAttrs, computed, PropType } from "vue";
import {
  TooltipProvider as TooltipPrimitiveProvider,
  TooltipRoot as TooltipPrimitiveRoot,
  TooltipTrigger as TooltipPrimitiveTrigger,
  TooltipContent as TooltipPrimitiveContent,
  TooltipPortal as TooltipPrimitivePortal,
  TooltipArrow as TooltipPrimitiveArrow,
} from 'radix-vue';

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
 import { cn } from '../../lib/utils';

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
// It also ensures that 'class' is handled by `cn` and not duplicated.
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return computed(() => {
    const { class: _, ...rest } = attrs; // Exclude 'class' as we handle it separately
    return rest;
  });
};

// --- TooltipProvider Component ---
// Equivalent to: function TooltipProvider({ delayDuration = 0, ...props }: React.ComponentProps<typeof TooltipPrimitive.Provider>)
const TooltipProvider = defineComponent({
  name: "TooltipProvider",
  inheritAttrs: false,
  props: {
    delayDuration: { type: Number, default: 0 },
    // Add other Radix TooltipProvider props if used, e.g., 'skipDelayDuration', 'disableHoverableContent'
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TooltipPrimitiveProvider,
        {
          "data-slot": "tooltip-provider",
          delayDuration: props.delayDuration,
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- Tooltip Component (Root) ---
// Equivalent to: function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>)
// Note: In React, TooltipProvider often wraps TooltipRoot usage.
// Here, we provide it implicitly within this component for simplicity,
// or you can explicitly wrap it higher up in your application.
const Tooltip = defineComponent({
  name: "Tooltip",
  inheritAttrs: false,
  props: {
    // Add other Radix TooltipRoot props if used, e.g., 'open', 'defaultOpen', 'onOpenChange', 'delayDuration'
    open: { type: Boolean, required: false },
    defaultOpen: { type: Boolean, required: false },
    onOpenChange: { type: Function as PropType<(open: boolean) => void>, required: false },
    delayDuration: { type: Number, required: false }, // Overrides provider's delayDuration if set here
    disableHoverableContent: { type: Boolean, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        // You can choose to always render TooltipProvider here, or assume it's provided higher up.
        // For simplicity and matching the React example, we include it here.
        TooltipPrimitiveProvider,
        { delayDuration: props.delayDuration !== undefined ? props.delayDuration : 0 }, // Pass delayDuration from Tooltip or default
        h(
          TooltipPrimitiveRoot,
          {
            "data-slot": "tooltip",
            ...props, // Pass explicit props like open, defaultOpen
            ...passedAttrs.value,
          },
          slots.default?.()
        )
      );
  },
});

// --- TooltipTrigger Component ---
// Equivalent to: function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>)
const TooltipTrigger = defineComponent({
  name: "TooltipTrigger",
  inheritAttrs: false,
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TooltipPrimitiveTrigger,
        {
          "data-slot": "tooltip-trigger",
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TooltipContent Component ---
// Equivalent to: function TooltipContent({ className, sideOffset = 0, children, ...props }: React.ComponentProps<typeof TooltipPrimitive.Content>)
const TooltipContent = defineComponent({
  name: "TooltipContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    sideOffset: { type: Number, default: 0 },
    // Add other Radix TooltipContent props if used, e.g., 'align', 'collisionPadding', 'forceMount'
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        TooltipPrimitivePortal,
        null, // No props directly on the Portal from the content component's perspective
        h(
          TooltipPrimitiveContent,
          {
            "data-slot": "tooltip-content",
            sideOffset: props.sideOffset,
            class: cn(
              "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-[var(--radix-tooltip-content-transform-origin)] rounded-md px-3 py-1.5 text-xs text-balance",
              props.class,
            ),
            ...passedAttrs.value,
          },
          [
            slots.default?.(),
            h(TooltipPrimitiveArrow, {
              class: "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]",
            }),
          ]
        )
      );
  },
});

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section.
       Consumers will import and use them as <Tooltip>, <TooltipTrigger>, etc. -->
  <div></div>
</template>