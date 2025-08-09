<script setup lang="ts">
import { h, defineComponent, useAttrs, computed, PropType } from "vue";
import {
  NavigationMenuRoot,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport as NavigationMenuPrimitiveViewport, // Aliased to avoid conflict
  NavigationMenuIndicator,
} from "radix-vue";
import { ChevronDown } from "lucide-vue-next"; // For the dropdown icon

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "../../lib/utils";

// --- cva implementation for class-variance-authority ---
// Re-using the cva helper as defined in Sidebar.vue or other components
type VariantProps<T extends (options: any) => string> = Parameters<T>[0];

function cva(
  base: string | ((props: any) => string),
  config?: {
    variants?: Record<string, Record<string, string>>;
    defaultVariants?: Record<string, string>;
    compoundVariants?: Array<Record<string, any>>;
  }
) {
  return (props: Record<string, any>) => {
    let classes = typeof base === "function" ? base(props) : base;

    if (config?.variants) {
      for (const variantName in config.variants) {
        const variantValue =
          props[variantName] || config.defaultVariants?.[variantName];
        if (variantValue && config.variants[variantName][variantValue]) {
          classes = cn(classes, config.variants[variantName][variantValue]);
        }
      }
    }

    if (config?.compoundVariants) {
      for (const compoundVariant of config.compoundVariants) {
        const { class: compoundClass, ...compoundProps } = compoundVariant;
        let match = true;
        for (const propName in compoundProps) {
          if (props[propName] !== compoundProps[propName]) {
            match = false;
            break;
          }
        }
        if (match) {
          classes = cn(classes, compoundClass);
        }
      }
    }

    return classes;
  };
}

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return attrs; // For simplicity, pass all attrs. cn handles class merging for 'class'.
};

// --- NavigationMenu Component (Root) ---
// Equivalent to: function NavigationMenu({ className, children, viewport = true, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & { viewport?: boolean; })
const NavigationMenu = defineComponent({
  name: "NavigationMenu",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    viewport: { type: Boolean, default: true },
    // Radix-Vue NavigationMenuRoot props: 'defaultValue', 'modelValue', 'onValueChange', 'delayDuration', 'skipDelayDuration', 'orientation', 'dir'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuRoot,
        {
          "data-slot": "navigation-menu",
          "data-viewport": props.viewport, // Pass viewport prop as data attribute
          class: cn(
            "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
            props.class
          ),
          ...passedAttrs,
        },
        [
          slots.default?.(), // Render children
          props.viewport && h(NavigationMenuViewportComp), // Render viewport if enabled
        ]
      );
  },
});

// --- NavigationMenuList Component ---
// Equivalent to: function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>)
const NavigationMenuListComp = defineComponent({
  name: "NavigationMenuList",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuList, // Using the imported Radix Vue NavigationMenuList
        {
          "data-slot": "navigation-menu-list",
          class: cn(
            "group flex flex-1 list-none items-center justify-center gap-1",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- NavigationMenuItem Component ---
// Equivalent to: function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>)
const NavigationMenuItemComp = defineComponent({
  name: "NavigationMenuItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuItem, // Using the imported Radix Vue NavigationMenuItem
        {
          "data-slot": "navigation-menu-item",
          class: cn("relative", props.class),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- navigationMenuTriggerStyle (cva) ---
const navigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1"
);

// --- NavigationMenuTrigger Component ---
// Equivalent to: function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>)
const NavigationMenuTriggerComp = defineComponent({
  name: "NavigationMenuTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuTrigger, // Using the imported Radix Vue NavigationMenuTrigger
        {
          "data-slot": "navigation-menu-trigger",
          class: cn(navigationMenuTriggerStyle({}), "group", props.class), // Pass empty object to cva as it has no explicit variants here
          ...passedAttrs,
        },
        [
          slots.default?.(), // Render children
          " ", // Space between text and icon, as in React JSX
          h(ChevronDown, {
            class:
              "relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180",
            "aria-hidden": "true",
          }),
        ]
      );
  },
});

// --- NavigationMenuContent Component ---
// Equivalent to: function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>)
const NavigationMenuContentComp = defineComponent({
  name: "NavigationMenuContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue NavigationMenuContent props: 'forceMount', 'loop', 'align', 'sideOffset', 'collisionPadding', etc.
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuContent, // Using the imported Radix Vue NavigationMenuContent
        {
          "data-slot": "navigation-menu-content",
          class: cn(
            "data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 top-0 left-0 w-full p-2 pr-2.5 md:absolute md:w-auto",
            "group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:duration-200",
            // Correct the double asterisk issue if it's not a valid Tailwind JIT syntax:
            // "**:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
            // Should likely be:
            "[&_[data-slot=navigation-menu-link]]:focus:ring-0 [&_[data-slot=navigation-menu-link]]:focus:outline-none", // Standard group/child selector
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- NavigationMenuViewport Component ---
// Equivalent to: function NavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>)
const NavigationMenuViewportComp = defineComponent({
  // Renamed to avoid conflict
  name: "NavigationMenuViewport",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div", // Outer wrapper div
        {
          class: cn(
            "absolute top-full left-0 isolate z-50 flex justify-center"
          ),
        },
        h(
          NavigationMenuPrimitiveViewport, // Using the imported Radix Vue NavigationMenuViewport
          {
            "data-slot": "navigation-menu-viewport",
            class: cn(
              "origin-top-center bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border shadow md:w-[var(--radix-navigation-menu-viewport-width)]",
              props.class
            ),
            ...passedAttrs,
          },
          slots.default?.()
        )
      );
  },
});

// --- NavigationMenuLink Component ---
// Equivalent to: function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>)
const NavigationMenuLinkComp = defineComponent({
  name: "NavigationMenuLink",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    // Radix-Vue NavigationMenuLink props: 'active', 'onSelect', 'disabled', 'href', 'target'
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuLink, // Using the imported Radix Vue NavigationMenuLink
        {
          "data-slot": "navigation-menu-link",
          class: cn(
            "data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
            props.class
          ),
          ...passedAttrs,
        },
        slots.default?.()
      );
  },
});

// --- NavigationMenuIndicator Component ---
// Equivalent to: function NavigationMenuIndicator({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>)
const NavigationMenuIndicatorComp = defineComponent({
  name: "NavigationMenuIndicator",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        NavigationMenuIndicator, // Using the imported Radix Vue NavigationMenuIndicator
        {
          "data-slot": "navigation-menu-indicator",
          class: cn(
            "data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
            props.class
          ),
          ...passedAttrs,
        },
        h("div", {
          class:
            "bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md",
        })
      );
  },
});

// Export with original names, aliasing the defineComponent results
export {
  NavigationMenu,
  NavigationMenuListComp as NavigationMenuList,
  NavigationMenuItemComp as NavigationMenuItem,
  NavigationMenuContentComp as NavigationMenuContent,
  NavigationMenuTriggerComp as NavigationMenuTrigger,
  NavigationMenuLinkComp as NavigationMenuLink,
  NavigationMenuIndicatorComp as NavigationMenuIndicator,
  NavigationMenuViewportComp as NavigationMenuViewport,
  navigationMenuTriggerStyle, // The cva function itself
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>
