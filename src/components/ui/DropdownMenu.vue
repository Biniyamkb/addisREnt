<script setup lang="ts">
import { computed } from "vue";
import {
  DropdownMenuRoot,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuItemIndicator,
} from "radix-vue";
import { Check, ChevronRight, Circle } from "lucide-vue-next"; // Use lucide-vue-next for icons

// Assuming 'cn' is your utility function for merging Tailwind classes.
// You'll need to ensure your 'utils.ts' file is set up in your Vue project.
import { cn } from "../../lib/utils";

// --- DropdownMenu Component ---
interface DropdownMenuProps {
  // Radix Vue Root props like 'open', 'defaultOpen', 'onOpenChange', 'dir', 'modal'
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  dir?: "ltr" | "rtl";
  modal?: boolean;
}
const DropdownMenu = defineComponent({
  name: "DropdownMenu",
  inheritAttrs: false,
  props: ["open", "defaultOpen", "onOpenChange", "dir", "modal"], // Explicitly declare Radix Root props
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuRoot,
        {
          "data-slot": "dropdown-menu",
          ...props,
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuPortal Component ---
const DropdownMenuPortal = defineComponent({
  name: "DropdownMenuPortal",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuPortal,
        {
          "data-slot": "dropdown-menu-portal",
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuTrigger Component ---
const DropdownMenuTrigger = defineComponent({
  name: "DropdownMenuTrigger",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuTrigger,
        {
          "data-slot": "dropdown-menu-trigger",
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuContent Component ---
interface DropdownMenuContentProps {
  className?: string;
  sideOffset?: number;
  // Add other DropdownMenuContent specific props if needed
  // like 'align', 'loop', 'forceMount', 'onCloseAutoFocus', etc.
}
const DropdownMenuContent = defineComponent({
  name: "DropdownMenuContent",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
    sideOffset: { type: Number, default: 4 },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuPortal, // Content is always inside a portal for Radix
        {
          "data-slot": "dropdown-menu-portal",
        },
        h(
          DropdownMenuContent,
          {
            "data-slot": "dropdown-menu-content",
            sideOffset: props.sideOffset,
            class: cn(
              "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-[--radix-dropdown-menu-content-available-height] min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
              props.className
            ),
            ...attrs,
          },
          slots
        )
      );
  },
});

// --- DropdownMenuGroup Component ---
const DropdownMenuGroup = defineComponent({
  name: "DropdownMenuGroup",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuGroup,
        {
          "data-slot": "dropdown-menu-group",
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuItem Component ---
interface DropdownMenuItemProps {
  className?: string;
  inset?: boolean;
  variant?: "default" | "destructive";
  // Add other DropdownMenuItem specific props if needed
  // like 'disabled', 'onSelect', 'textValue', etc.
}
const DropdownMenuItem = defineComponent({
  name: "DropdownMenuItem",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
    inset: { type: Boolean, required: false },
    variant: {
      type: String as PropType<"default" | "destructive">,
      default: "default",
    },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuItem,
        {
          "data-slot": "dropdown-menu-item",
          "data-inset": props.inset,
          "data-variant": props.variant,
          class: cn(
            "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.className
          ),
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuCheckboxItem Component ---
interface DropdownMenuCheckboxItemProps {
  className?: string;
  checked?: boolean;
  // Add other DropdownMenuCheckboxItem specific props if needed
  // like 'onCheckedChange', 'disabled', etc.
}
const DropdownMenuCheckboxItem = defineComponent({
  name: "DropdownMenuCheckboxItem",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
    checked: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuCheckboxItem,
        {
          "data-slot": "dropdown-menu-checkbox-item",
          class: cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.className
          ),
          checked: props.checked,
          ...attrs,
        },
        [
          h(
            "span",
            {
              class:
                "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
            },
            h(
              DropdownMenuItemIndicator,
              null,
              h(Check, { class: "size-4" }) // Lucide CheckIcon
            )
          ),
          slots.default?.(),
        ]
      );
  },
});

// --- DropdownMenuRadioGroup Component ---
const DropdownMenuRadioGroup = defineComponent({
  name: "DropdownMenuRadioGroup",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuRadioGroup,
        {
          "data-slot": "dropdown-menu-radio-group",
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuRadioItem Component ---
interface DropdownMenuRadioItemProps {
  className?: string;
  // Add other DropdownMenuRadioItem specific props if needed
  // like 'value', 'disabled', etc.
}
const DropdownMenuRadioItem = defineComponent({
  name: "DropdownMenuRadioItem",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuRadioItem,
        {
          "data-slot": "dropdown-menu-radio-item",
          class: cn(
            "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
            props.className
          ),
          ...attrs,
        },
        [
          h(
            "span",
            {
              class:
                "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
            },
            h(
              DropdownMenuItemIndicator,
              null,
              h(Circle, { class: "size-2 fill-current" }) // Lucide CircleIcon
            )
          ),
          slots.default?.(),
        ]
      );
  },
});

// --- DropdownMenuLabel Component ---
interface DropdownMenuLabelProps {
  className?: string;
  inset?: boolean;
}
const DropdownMenuLabel = defineComponent({
  name: "DropdownMenuLabel",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
    inset: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuLabel,
        {
          "data-slot": "dropdown-menu-label",
          "data-inset": props.inset,
          class: cn(
            "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
            props.className
          ),
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuSeparator Component ---
interface DropdownMenuSeparatorProps {
  className?: string;
}
const DropdownMenuSeparator = defineComponent({
  name: "DropdownMenuSeparator",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuSeparator,
        {
          "data-slot": "dropdown-menu-separator",
          class: cn("bg-border -mx-1 my-1 h-px", props.className),
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuShortcut Component ---
interface DropdownMenuShortcutProps {
  className?: string;
}
const DropdownMenuShortcut = defineComponent({
  name: "DropdownMenuShortcut",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        "span",
        {
          "data-slot": "dropdown-menu-shortcut",
          class: cn(
            "text-muted-foreground ml-auto text-xs tracking-widest",
            props.className
          ),
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuSub Component ---
const DropdownMenuSub = defineComponent({
  name: "DropdownMenuSub",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuSub,
        {
          "data-slot": "dropdown-menu-sub",
          ...attrs,
        },
        slots
      );
  },
});

// --- DropdownMenuSubTrigger Component ---
interface DropdownMenuSubTriggerProps {
  className?: string;
  inset?: boolean;
  // Add other DropdownMenuSubTrigger specific props if needed
  // like 'disabled', 'onSelect', 'textValue', etc.
}
const DropdownMenuSubTrigger = defineComponent({
  name: "DropdownMenuSubTrigger",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
    inset: { type: Boolean, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuSubTrigger,
        {
          "data-slot": "dropdown-menu-sub-trigger",
          "data-inset": props.inset,
          class: cn(
            "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8",
            props.className
          ),
          ...attrs,
        },
        [
          slots.default?.(),
          h(ChevronRight, { class: "ml-auto size-4" }), // Lucide ChevronRightIcon
        ]
      );
  },
});

// --- DropdownMenuSubContent Component ---
interface DropdownMenuSubContentProps {
  className?: string;
  // Add other DropdownMenuSubContent specific props if needed
  // like 'sideOffset', 'alignOffset', 'collisionPadding', etc.
}
const DropdownMenuSubContent = defineComponent({
  name: "DropdownMenuSubContent",
  inheritAttrs: false,
  props: {
    className: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DropdownMenuSubContent,
        {
          "data-slot": "dropdown-menu-sub-content",
          class: cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-hidden rounded-md border p-1 shadow-lg",
            props.className
          ),
          ...attrs,
        },
        slots
      );
  },
});

// Export all components
export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section.
       Consumers will import and use them as <DropdownMenu>, <DropdownMenuTrigger>, etc. -->
  <div></div>
</template>

<style scoped>
/*
  The majority of the styling for these dropdown components is handled by Tailwind CSS
  utility classes directly in the `cn` function calls.
  This <style> block is typically empty for such utility-first components.
*/
</style>
