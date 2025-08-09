<script setup lang="ts">
import { h, defineComponent, useAttrs, PropType } from "vue";
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "radix-vue";
import { X } from "lucide-vue-next"; // For the close icon

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "../../lib/utils";

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return attrs; // For simplicity, pass all attrs, cn handles class merging
};

// --- Sheet Component (Root) ---
// Equivalent to: function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>)
const Sheet = defineComponent({
  name: "Sheet",
  inheritAttrs: false,
  // Radix-Vue DialogRoot has props like 'open', 'defaultOpen', 'onOpenChange', 'modal'
  props: {
    open: { type: Boolean, required: false },
    defaultOpen: { type: Boolean, required: false },
    onOpenChange: {
      type: Function as PropType<(open: boolean) => void>,
      required: false,
    },
    modal: { type: Boolean, required: false },
    // v-model:open will handle 'open' and 'onOpenChange' automatically if used
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogRoot,
        {
          "data-slot": "sheet",
          ...props, // Pass explicit props
          ...passedAttrs, // Pass all other attributes
        },
        slots.default?.()
      );
  },
});

// --- SheetTrigger Component ---
// Equivalent to: function SheetTrigger({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>)
const SheetTrigger = defineComponent({
  name: "SheetTrigger",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogTrigger,
        {
          "data-slot": "sheet-trigger",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetClose Component ---
// Equivalent to: function SheetClose({ ...props }: React.ComponentProps<typeof SheetPrimitive.Close>)
const SheetClose = defineComponent({
  name: "SheetClose",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogClose,
        {
          "data-slot": "sheet-close",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetPortal Component ---
// Equivalent to: function SheetPortal({ ...props }: React.ComponentProps<typeof SheetPrimitive.Portal>)
const SheetPortal = defineComponent({
  name: "SheetPortal",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogPortal,
        {
          "data-slot": "sheet-portal",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetOverlay Component ---
// Equivalent to: function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>)
const SheetOverlay = defineComponent({
  name: "SheetOverlay",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogOverlay,
        {
          "data-slot": "sheet-overlay",
          class: cn(
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetContent Component ---
// Equivalent to: function SheetContent({ className, children, side = "right", ...props }: React.ComponentProps<typeof SheetPrimitive.Content> & { side?: "top" | "right" | "bottom" | "left"; })
const SheetContent = defineComponent({
  name: "SheetContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    side: {
      type: String as PropType<"top" | "right" | "bottom" | "left">,
      default: "right",
    },
    // Radix-Vue DialogContent has props like 'forceMount', 'onOpenAutoFocus', 'onCloseAutoFocus', etc.
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        SheetPortal, // Content is always inside a portal for Radix
        null,
        [
          h(SheetOverlay), // Render the overlay directly
          h(
            DialogContent,
            {
              "data-slot": "sheet-content",
              class: cn(
                "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
                props.side === "right" &&
                  "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
                props.side === "left" &&
                  "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
                props.side === "top" &&
                  "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
                props.side === "bottom" &&
                  "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
                props.class
              ),
              ...passedAttrs,
            },
            [
              slots.default?.(), // Render default children
              h(
                DialogClose,
                {
                  class:
                    "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
                },
                [
                  h(X, { class: "size-4" }), // Lucide XIcon
                  h("span", { class: "sr-only" }, "Close"),
                ]
              ),
            ]
          ),
        ]
      );
  },
});

// --- SheetHeader Component ---
// Equivalent to: function SheetHeader({ className, ...props }: React.ComponentProps<"div">)
const SheetHeader = defineComponent({
  name: "SheetHeader",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sheet-header",
          class: cn("flex flex-col gap-1.5 p-4", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetFooter Component ---
// Equivalent to: function SheetFooter({ className, ...props }: React.ComponentProps<"div">)
const SheetFooter = defineComponent({
  name: "SheetFooter",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sheet-footer",
          class: cn("mt-auto flex flex-col gap-2 p-4", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetTitle Component ---
// Equivalent to: function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>)
const SheetTitle = defineComponent({
  name: "SheetTitle",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogTitle,
        {
          "data-slot": "sheet-title",
          class: cn("text-foreground font-semibold", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- SheetDescription Component ---
// Equivalent to: function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>)
const SheetDescription = defineComponent({
  name: "SheetDescription",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        DialogDescription,
        {
          "data-slot": "sheet-description",
          class: cn("text-muted-foreground text-sm", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>
