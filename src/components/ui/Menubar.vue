<script setup lang="ts">
import { h, defineComponent, useAttrs, PropType, computed } from "vue";
import {
  MenubarRoot,
  MenubarMenu,
  MenubarGroup,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioItem,
  MenubarLabel,
  MenubarSeparator,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarItemIndicator, // For CheckboxItem and RadioItem indicators
} from "radix-vue";
import { Check, ChevronRight, Circle } from "lucide-vue-next"; // For icons

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "../../lib/utils";

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return attrs; // For simplicity, pass all attrs. cn handles class merging for 'class'.
};

// --- Menubar Component (Root) ---
// Equivalent to: function Menubar({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Root>)
const Menubar = defineComponent({
  name: "Menubar",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue MenubarRoot props like 'loop', 'dir', 'orientation'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarRoot,
        {
          "data-slot": "menubar",
          class: cn(
            "bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarMenu Component ---
// Equivalent to: function MenubarMenu({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Menu>)
const MenubarMenu = defineComponent({
  name: "MenubarMenu",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarMenu,
        {
          "data-slot": "menubar-menu",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarGroup Component ---
// Equivalent to: function MenubarGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Group>)
const MenubarGroup = defineComponent({
  name: "MenubarGroup",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarGroup,
        {
          "data-slot": "menubar-group",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarPortal Component ---
// Equivalent to: function MenubarPortal({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Portal>)
const MenubarPortal = defineComponent({
  name: "MenubarPortal",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarPortal,
        {
          "data-slot": "menubar-portal",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarRadioGroup Component ---
// Equivalent to: function MenubarRadioGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>)
const MenubarRadioGroup = defineComponent({
  name: "MenubarRadioGroup",
  inheritAttrs: false,
  // Radix-Vue MenubarRadioGroup props: 'modelValue', 'onValueChange'
  props: {
    modelValue: { type: String, required: false },
    onValueChange: {
      type: Function as PropType<(value: string) => void>,
      required: false,
    },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarRadioGroup,
        {
          "data-slot": "menubar-radio-group",
          ...props,
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarTrigger Component ---
// Equivalent to: function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Trigger>)
const MenubarTrigger = defineComponent({
  name: "MenubarTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue MenubarTrigger props: 'disabled'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarTrigger,
        {
          "data-slot": "menubar-trigger",
          class: cn(
            "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarContent Component ---
// Equivalent to: function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 8, ...props }: React.ComponentProps<typeof MenubarPrimitive.Content>)
const MenubarContent = defineComponent({
  name: "MenubarContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    align: {
      type: String as PropType<"start" | "center" | "end">,
      default: "start",
    },
    alignOffset: { type: Number, default: -4 },
    sideOffset: { type: Number, default: 8 },
    // Radix-Vue MenubarContent props: 'forceMount', 'loop', 'onCloseAutoFocus', 'onPointerDownOutside', 'onEscapeKeyDown'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarPortal,
        null,
        h(
          MenubarContent,
          {
            "data-slot": "menubar-content",
            align: props.align,
            alignOffset: props.alignOffset,
            sideOffset: props.sideOffset,
            class: cn(
              "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[12rem] origin-[var(--radix-menubar-content-transform-origin)] overflow-hidden rounded-md border p-1 shadow-md",
              props.class
            ),
            ...passedAttrs,
          },
          slots.default?.()
        )
      );
  },
});

// --- MenubarItem Component ---
// Equivalent to: function MenubarItem({ className, inset, variant = "default", ...props }: React.ComponentProps<typeof MenubarPrimitive.Item> & { inset?: boolean; variant?: "default" | "destructive"; })
const MenubarItem = defineComponent({
  name: "MenubarItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    inset: { type: Boolean, required: false },
    variant: {
      type: String as PropType<"default" | "destructive">,
      default: "default",
    },
    // Radix-Vue MenubarItem props: 'disabled', 'onSelect', 'textValue'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarItem,
        {
          "data-slot": "menubar-item",
          "data-inset": props.inset,
          "data-variant": props.variant,
          class: cn(
            "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarCheckboxItem Component ---
// Equivalent to: function MenubarCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>)
const MenubarCheckboxItem = defineComponent({
  name: "MenubarCheckboxItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    checked: { type: Boolean, required: false }, // For v-model:checked compatibility
  },
  emits: ["update:checked"], // Declare emit for v-model:checked
  setup(props, { slots, attrs, emit }) {
    const passedAttrs = usePassedAttrs();
    const localChecked = computed({
      get: () => props.checked,
      set: (value) => emit("update:checked", value),
    });

    return () =>
      h(
        MenubarCheckboxItem,
        {
          "data-slot": "menubar-checkbox-item",
          class: cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.class
          ),
          checked: localChecked.value, // Bind to local computed property for v-model
          ...passedAttrs,
        },
        [
          h(
            "span",
            {
              class:
                "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
            },
            h(
              MenubarItemIndicator,
              null,
              h(Check, { class: "size-4" }) // Lucide CheckIcon
            )
          ),
          slots.default?.(), // Render children prop
        ]
      );
  },
});

// --- MenubarRadioGroup Component ---
// Equivalent to: function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioItem>)
const MenubarRadioItem = defineComponent({
  name: "MenubarRadioItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue MenubarRadioItem props: 'value', 'disabled'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarRadioItem,
        {
          "data-slot": "menubar-radio-item",
          class: cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.class
          ),
          ...passedAttrs,
        },
        [
          h(
            "span",
            {
              class:
                "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
            },
            h(
              MenubarItemIndicator,
              null,
              h(Circle, { class: "size-2 fill-current" }) // Lucide CircleIcon
            )
          ),
          slots.default?.(), // Render children prop
        ]
      );
  },
});

// --- MenubarLabel Component ---
// Equivalent to: function MenubarLabel({ className, inset, ...props }: React.ComponentProps<typeof MenubarPrimitive.Label> & { inset?: boolean; })
const MenubarLabel = defineComponent({
  name: "MenubarLabel",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    inset: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarLabel,
        {
          "data-slot": "menubar-label",
          "data-inset": props.inset,
          class: cn(
            "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarSeparator Component ---
// Equivalent to: function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Separator>)
const MenubarSeparator = defineComponent({
  name: "MenubarSeparator",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarSeparator,
        {
          "data-slot": "menubar-separator",
          class: cn("bg-border -mx-1 my-1 h-px", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarShortcut Component ---
// Equivalent to: function MenubarShortcut({ className, ...props }: React.ComponentProps<"span">)
const MenubarShortcut = defineComponent({
  name: "MenubarShortcut",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "span",
        {
          "data-slot": "menubar-shortcut",
          class: cn(
            "text-muted-foreground ml-auto text-xs tracking-widest",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarSub Component ---
// Equivalent to: function MenubarSub({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Sub>)
const MenubarSub = defineComponent({
  name: "MenubarSub",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarSub,
        {
          "data-slot": "menubar-sub",
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- MenubarSubTrigger Component ---
// Equivalent to: function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & { inset?: boolean; })
const MenubarSubTrigger = defineComponent({
  name: "MenubarSubTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    inset: { type: Boolean, required: false },
    // Radix-Vue MenubarSubTrigger props: 'disabled', 'onSelect', 'textValue'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarSubTrigger,
        {
          "data-slot": "menubar-sub-trigger",
          "data-inset": props.inset,
          class: cn(
            "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[inset]:pl-8",
            props.class
          ),
          ...passedAttrs,
        },
        [
          slots.default?.(), // Render children prop
          h(ChevronRight, { class: "ml-auto h-4 w-4" }), // Lucide ChevronRightIcon
        ]
      );
  },
});

// --- MenubarSubContent Component ---
// Equivalent to: function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubContent>)
const MenubarSubContent = defineComponent({
  name: "MenubarSubContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue MenubarSubContent props: 'forceMount', 'onCloseAutoFocus', 'onEscapeKeyDown'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        MenubarSubContent,
        {
          "data-slot": "menubar-sub-content",
          class: cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-[var(--radix-menubar-content-transform-origin)] overflow-hidden rounded-md border p-1 shadow-lg",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// Export all components
export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>
