<script setup lang="ts">
// IMPORTANT: New Dependency - radix-vue
import * as SelectPrimitive from "radix-vue";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-vue-next"; // Existing Lucide icons for Vue
import { cva } from "class-variance-authority"; // Existing CVA utility
import { computed, useAttrs, type HTMLAttributes } from "vue";

// Helper for passing attributes
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return computed(() => {
    // Exclude 'class' as it's handled by defineProps for convenience in component usage
    const { class: _, ...rest } = attrs;
    return rest;
  });
};

// --- Select Root Component ---
// Equivalent to: function Select({ ...props }: React.ComponentProps<typeof SelectPrimitive.Root>)
const Select = SelectPrimitive.Root;

// --- Select Group Component ---
// Equivalent to: function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>)
const SelectGroup = SelectPrimitive.Group;

// --- Select Value Component ---
// Equivalent to: function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>)
const SelectValue = SelectPrimitive.Value;

// --- Select Trigger Component ---
// Equivalent to: function SelectTrigger(...)
const SelectTrigger = defineComponent({
  name: "SelectTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    size: { type: String as PropType<"sm" | "default">, default: "default" },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs(); // Use custom hook for attributes
    const triggerClasses = computed(() => {
      return cva(
        "border-gray-300 data-[placeholder]:text-gray-500 [&_svg:not([class*='text-'])]:text-gray-500 focus-visible:border-blue-500 focus-visible:ring-blue-500/50 aria-invalid:ring-red-500/20 dark:aria-invalid:ring-red-500/40 aria-invalid:border-red-500 dark:bg-gray-800/30 dark:hover:bg-gray-800/50 flex w-full items-center justify-between gap-2 rounded-md border bg-white px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        // Note: The original had `data-[size=default]:h-9`, `data-[size=sm]:h-8`
        // `radix-vue` trigger does not automatically add a `data-size` attribute.
        // You might need to adjust height logic based on a custom `data-size` prop on this component
        // or hardcode sizes if `size` prop is only for cosmetic sizing.
      )(props.class ? { className: props.class } : {}); // cva accepts `className` for additional classes
    });

    return () =>
      h(
        SelectPrimitive.Trigger,
        {
          "data-slot": "select-trigger",
          "data-size": props.size, // Pass size as a data attribute for styling
          class: triggerClasses.value,
          ...passedAttrs.value,
        },
        [
          slots.default?.(), // Renders children passed to SelectTrigger
          h(SelectPrimitive.Icon, { asChild: true }, () =>
            h(ChevronDownIcon, { class: "size-4 opacity-50" })
          ),
        ]
      );
  },
});

// --- Select Content Component ---
// Equivalent to: function SelectContent(...)
const SelectContent = defineComponent({
  name: "SelectContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    position: {
      type: String as PropType<"popper" | "item-aligned">,
      default: "popper",
    },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs(); // Use custom hook for attributes
    const contentClasses = computed(() => {
      return cva(
        "bg-white text-gray-900 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-[var(--radix-select-content-available-height)] min-w-[8rem] origin-[var(--radix-select-content-transform-origin)] overflow-x-hidden overflow-y-auto rounded-md border border-gray-200 shadow-md",
        {
          variants: {
            position: {
              popper:
                "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
              "item-aligned": "", // No specific styles for item-aligned in this CVA
            },
          },
          defaultVariants: {
            position: "popper",
          },
        }
      )(
        props.class
          ? { className: props.class, position: props.position }
          : { position: props.position }
      );
    });

    return () =>
      h(SelectPrimitive.Portal, {}, () =>
        h(
          SelectPrimitive.Content,
          {
            "data-slot": "select-content",
            class: contentClasses.value,
            position: props.position,
            ...passedAttrs.value,
          },
          [
            h(SelectScrollUpButton),
            h(
              SelectPrimitive.Viewport,
              {
                class: [
                  "p-1",
                  props.position === "popper" &&
                    "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1",
                ],
              },
              slots.default?.()
            ),
            h(SelectScrollDownButton),
          ]
        )
      );
  },
});

// --- Select Label Component ---
// Equivalent to: function SelectLabel(...)
const SelectLabel = defineComponent({
  name: "SelectLabel",
  inheritAttrs: false,
  props: { class: { type: String, required: false } },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SelectPrimitive.Label,
        {
          "data-slot": "select-label",
          class: ["text-gray-500 px-2 py-1.5 text-xs", props.class],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- Select Item Component ---
// Equivalent to: function SelectItem(...)
const SelectItem = defineComponent({
  name: "SelectItem",
  inheritAttrs: false,
  props: { class: { type: String, required: false } },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SelectPrimitive.Item,
        {
          "data-slot": "select-item",
          class: [
            "focus:bg-gray-100 focus:text-gray-900 [&_svg:not([class*='text-'])]:text-gray-500 relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
            props.class,
          ],
          ...passedAttrs.value,
        },
        [
          h(
            "span",
            {
              class:
                "absolute right-2 flex size-3.5 items-center justify-center",
            },
            [
              h(SelectPrimitive.ItemIndicator, {}, () =>
                h(CheckIcon, { class: "size-4" })
              ),
            ]
          ),
          h(SelectPrimitive.ItemText, {}, slots.default?.()),
        ]
      );
  },
});

// --- Select Separator Component ---
// Equivalent to: function SelectSeparator(...)
const SelectSeparator = defineComponent({
  name: "SelectSeparator",
  inheritAttrs: false,
  props: { class: { type: String, required: false } },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SelectPrimitive.Separator,
        {
          "data-slot": "select-separator",
          class: [
            "bg-gray-200 pointer-events-none -mx-1 my-1 h-px",
            props.class,
          ],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- Select Scroll Up Button Component ---
// Equivalent to: function SelectScrollUpButton(...)
const SelectScrollUpButton = defineComponent({
  name: "SelectScrollUpButton",
  inheritAttrs: false,
  props: { class: { type: String, required: false } },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SelectPrimitive.ScrollUpButton,
        {
          "data-slot": "select-scroll-up-button",
          class: [
            "flex cursor-default items-center justify-center py-1",
            props.class,
          ],
          ...passedAttrs.value,
        },
        [
          h(ChevronUpIcon, { class: "size-4" }),
          slots.default?.(), // Render default slot if any
        ]
      );
  },
});

// --- Select Scroll Down Button Component ---
// Equivalent to: function SelectScrollDownButton(...)
const SelectScrollDownButton = defineComponent({
  name: "SelectScrollDownButton",
  inheritAttrs: false,
  props: { class: { type: String, required: false } },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SelectPrimitive.ScrollDownButton,
        {
          "data-slot": "select-scroll-down-button",
          class: [
            "flex cursor-default items-center justify-center py-1",
            props.class,
          ],
          ...passedAttrs.value,
        },
        [
          h(ChevronDownIcon, { class: "size-4" }),
          slots.default?.(), // Render default slot if any
        ]
      );
  },
});

// Import h, defineComponent, and PropType from Vue
import { h, defineComponent, type PropType } from "vue";

// Export all components
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
</script>

<template>
  <!-- This template section is empty as components are created dynamically via h() -->
  <div></div>
</template>

<style scoped>
/* Scoped styles specific to this component, if any, go here.
   However, with Tailwind and Radix-Vue, most styling will be utility-based. */
</style>
