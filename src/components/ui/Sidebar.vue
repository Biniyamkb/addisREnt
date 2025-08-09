<script setup lang="ts">
import {
  h,
  defineComponent,
  useAttrs,
  computed,
  provide,
  inject,
  ref,
  onMounted,
  onUnmounted,
  PropType,
  VNode,
} from "vue";
// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "../../lib/utils";

// --- External Component Imports (assumed to be converted Vue components) ---
import  Button  from "./Button.vue"; // Assuming Button.vue exists and is converted
import  {Input}  from "./Input.vue"; // Assuming Input.vue exists and is converted
import  Separator  from "./Separator.vue"; // Assuming Separator.vue exists and is converted
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./Sheet.vue"; // Assuming Sheet.vue and its sub-components are converted
import { Skeleton } from "./Skeleton.vue"; // Assuming Skeleton.vue exists and is converted
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./Tooltip.vue"; // Assuming Tooltip.vue and its sub-components are converted

// --- Lucide Icons ---
import { PanelLeft } from "lucide-vue-next"; // Assuming lucide-vue-next is installed

// --- Custom Composables ---

// Vue equivalent of React.useId
function useUniqueId(prefix: string = "vue-id-") {
  const idCounter = ref(0);
  let id: string;

  // Generate ID only once per component instance
  if (!id) {
    idCounter.value++;
    id = `${prefix}${idCounter.value}-${Math.random()
      .toString(36)
      .substring(2, 9)}`;
  }
  return id;
}

// Vue equivalent of use-mobile.ts
function useIsMobile() {
  const isMobile = ref(false);

  const checkMobile = () => {
    isMobile.value = window.matchMedia("(max-width: 767px)").matches; // Tailwind's 'md' breakpoint is 768px
  };

  onMounted(() => {
    checkMobile();
    window.addEventListener("resize", checkMobile);
  });

  onUnmounted(() => {
    window.removeEventListener("resize", checkMobile);
  });

  return isMobile;
}

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return computed(() => {
    const { class: _, style: __, ...rest } = attrs; // Exclude 'class' and 'style' as we handle them separately
    return rest;
  });
};

// --- Radix Slot replacement for 'asChild' behavior ---
// This is a simplified version of Radix's Slot component for Vue.
// It effectively renders its children directly, transferring props.
const Slottable = defineComponent({
  name: "Slottable",
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () => {
      if (slots.default) {
        // Get the first child VNode
        const child = slots.default()[0];
        if (child) {
          // Clone the child and merge attributes
          return h(child, { ...attrs });
        }
      }
      return null;
    };
  },
});

// --- Constants ---
const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

// --- Context API (Provide/Inject) ---
interface SidebarContextProps {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean | ((value: boolean) => boolean)) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean | ((value: boolean) => boolean)) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
}

const SidebarContextKey = Symbol("SidebarContext");

function useSidebar() {
  const context = inject<SidebarContextProps>(SidebarContextKey);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

// --- SidebarProvider Component ---
const SidebarProvider = defineComponent({
  name: "SidebarProvider",
  inheritAttrs: false,
  props: {
    defaultOpen: { type: Boolean, default: true },
    open: { type: Boolean, required: false }, // Controlled prop
    onOpenChange: {
      type: Function as PropType<(open: boolean) => void>,
      required: false,
    }, // Controlled prop callback
    class: { type: String, required: false },
    style: {
      type: [String, Object] as PropType<string | Record<string, string>>,
      required: false,
    },
  },
  setup(props, { slots, attrs }) {
    const isMobile = useIsMobile();
    const openMobile = ref(false);

    // Internal state for uncontrolled behavior
    const _open = ref(props.defaultOpen);

    // Determines the effective 'open' state (controlled vs. uncontrolled)
    const open = computed(() => props.open ?? _open.value);

    const setOpen = (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open.value) : value;

      if (props.onOpenChange) {
        props.onOpenChange(openState);
      } else {
        _open.value = openState;
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    };

    const toggleSidebar = () => {
      if (isMobile.value) {
        openMobile.value = !openMobile.value;
      } else {
        setOpen(!open.value);
      }
    };

    // Adds a keyboard shortcut to toggle the sidebar.
    onMounted(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
          (event.metaKey || event.ctrlKey)
        ) {
          event.preventDefault();
          toggleSidebar();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      onUnmounted(() => window.removeEventListener("keydown", handleKeyDown));
    });

    const state = computed(() => (open.value ? "expanded" : "collapsed"));

    // Provide context value
    provide(
      SidebarContextKey,
      computed(() => ({
        state: state.value,
        open: open.value,
        setOpen,
        isMobile: isMobile.value,
        openMobile: openMobile.value,
        setOpenMobile: (value) => {
          openMobile.value =
            typeof value === "function" ? value(openMobile.value) : value;
        },
        toggleSidebar,
      }))
    );

    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        TooltipProvider, // Assuming TooltipProvider is available
        { delayDuration: 0 },
        h(
          "div",
          {
            "data-slot": "sidebar-wrapper",
            style: {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...props.style,
            },
            class: cn(
              "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
              props.class
            ),
            ...passedAttrs.value,
          },
          slots.default?.()
        )
      );
  },
});

// --- Sidebar Component ---
const Sidebar = defineComponent({
  name: "Sidebar",
  inheritAttrs: false,
  props: {
    side: { type: String as PropType<"left" | "right">, default: "left" },
    variant: {
      type: String as PropType<"sidebar" | "floating" | "inset">,
      default: "sidebar",
    },
    collapsible: {
      type: String as PropType<"offcanvas" | "icon" | "none">,
      default: "offcanvas",
    },
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
    const passedAttrs = usePassedAttrs();

    return () => {
      if (props.collapsible === "none") {
        return h(
          "div",
          {
            "data-slot": "sidebar",
            class: cn(
              "bg-sidebar text-sidebar-foreground flex h-full w-[var(--sidebar-width)] flex-col",
              props.class
            ),
            ...passedAttrs.value,
          },
          slots.default?.()
        );
      }

      if (isMobile.value) {
        return h(
          Sheet, // Assuming Sheet is available
          {
            open: openMobile.value,
            "onUpdate:open": setOpenMobile,
            ...passedAttrs.value,
          }, // Use onUpdate:open for v-model
          {
            default: () =>
              h(
                SheetContent, // Assuming SheetContent is available
                {
                  "data-sidebar": "sidebar",
                  "data-slot": "sidebar",
                  "data-mobile": "true",
                  class:
                    "bg-sidebar text-sidebar-foreground w-[var(--sidebar-width)] p-0 [&>button]:hidden",
                  style: {
                    "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
                  },
                  side: props.side,
                },
                [
                  h(SheetHeader, { class: "sr-only" }, [
                    h(SheetTitle, null, "Sidebar"),
                    h(SheetDescription, null, "Displays the mobile sidebar."),
                  ]),
                  h(
                    "div",
                    { class: "flex h-full w-full flex-col" },
                    slots.default?.()
                  ),
                ]
              ),
          }
        );
      }

      // Desktop rendering
      return h(
        "div",
        {
          class: "group peer text-sidebar-foreground hidden md:block",
          "data-state": state.value,
          "data-collapsible":
            state.value === "collapsed" ? props.collapsible : "",
          "data-variant": props.variant,
          "data-side": props.side,
          "data-slot": "sidebar",
        },
        [
          // Sidebar Gap
          h("div", {
            "data-slot": "sidebar-gap",
            class: cn(
              "relative w-[var(--sidebar-width)] bg-transparent transition-[width] duration-200 ease-linear",
              "group-data-[collapsible=offcanvas]:w-0",
              "group-data-[side=right]:rotate-180", // This might need review if it's for visual flip or actual content orientation
              props.variant === "floating" || props.variant === "inset"
                ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+var(--spacing-4))]" // Assuming --spacing-4 is defined in Tailwind config
                : "group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]"
            ),
          }),
          // Sidebar Container
          h(
            "div",
            {
              "data-slot": "sidebar-container",
              class: cn(
                "fixed inset-y-0 z-10 hidden h-svh w-[var(--sidebar-width)] transition-[left,right,width] duration-200 ease-linear md:flex",
                props.side === "left"
                  ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
                  : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
                props.variant === "floating" || props.variant === "inset"
                  ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+var(--spacing-4)+2px)]"
                  : "group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)] group-data-[side=left]:border-r group-data-[side=right]:border-l",
                props.class
              ),
              ...passedAttrs.value,
            },
            h(
              "div",
              {
                "data-sidebar": "sidebar",
                "data-slot": "sidebar-inner",
                class:
                  "bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm",
              },
              slots.default?.()
            )
          ),
        ]
      );
    };
  },
});

// --- SidebarTrigger Component ---
const SidebarTrigger = defineComponent({
  name: "SidebarTrigger",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    onClick: {
      type: Function as PropType<(event: MouseEvent) => void>,
      required: false,
    },
  },
  setup(props, { slots, attrs }) {
    const { toggleSidebar } = useSidebar();
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        Button, // Assuming Button is available
        {
          "data-sidebar": "trigger",
          "data-slot": "sidebar-trigger",
          variant: "ghost",
          size: "icon",
          class: cn("size-7", props.class),
          onClick: (event: MouseEvent) => {
            props.onClick?.(event);
            toggleSidebar();
          },
          ...passedAttrs.value,
        },
        [
          h(PanelLeft), // Lucide PanelLeftIcon
          h("span", { class: "sr-only" }, "Toggle Sidebar"),
          slots.default?.(), // Render any additional children passed to Trigger
        ]
      );
  },
});

// --- SidebarRail Component ---
const SidebarRail = defineComponent({
  name: "SidebarRail",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots, attrs }) {
    const { toggleSidebar } = useSidebar();
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        "button",
        {
          "data-sidebar": "rail",
          "data-slot": "sidebar-rail",
          "aria-label": "Toggle Sidebar",
          tabIndex: -1,
          onClick: toggleSidebar,
          title: "Toggle Sidebar",
          class: cn(
            "hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex",
            "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
            "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
            "hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full",
            "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
            "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarInset Component ---
const SidebarInset = defineComponent({
  name: "SidebarInset",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "main",
        {
          "data-slot": "sidebar-inset",
          class: cn(
            "bg-background relative flex w-full flex-1 flex-col",
            "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarInput Component ---
const SidebarInput = defineComponent({
  name: "SidebarInput",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        Input, // Assuming Input is available
        {
          "data-slot": "sidebar-input",
          "data-sidebar": "input",
          class: cn("bg-background h-8 w-full shadow-none", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarHeader Component ---
const SidebarHeader = defineComponent({
  name: "SidebarHeader",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-header",
          "data-sidebar": "header",
          class: cn("flex flex-col gap-2 p-2", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarFooter Component ---
const SidebarFooter = defineComponent({
  name: "SidebarFooter",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-footer",
          "data-sidebar": "footer",
          class: cn("flex flex-col gap-2 p-2", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarSeparator Component ---
const SidebarSeparator = defineComponent({
  name: "SidebarSeparator",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        Separator, // Assuming Separator is available
        {
          "data-slot": "sidebar-separator",
          "data-sidebar": "separator",
          class: cn("bg-sidebar-border mx-2 w-auto", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarContent Component ---
const SidebarContent = defineComponent({
  name: "SidebarContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-content",
          "data-sidebar": "content",
          class: cn(
            "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarGroup Component ---
const SidebarGroup = defineComponent({
  name: "SidebarGroup",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-group",
          "data-sidebar": "group",
          class: cn("relative flex w-full min-w-0 flex-col p-2", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarGroupLabel Component ---
const SidebarGroupLabel = defineComponent({
  name: "SidebarGroupLabel",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const Comp = props.asChild ? Slottable : "div"; // Use Slottable for asChild
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        Comp,
        {
          "data-slot": "sidebar-group-label",
          "data-sidebar": "group-label",
          class: cn(
            "text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarGroupAction Component ---
const SidebarGroupAction = defineComponent({
  name: "SidebarGroupAction",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const Comp = props.asChild ? Slottable : "button"; // Use Slottable for asChild
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        Comp,
        {
          "data-slot": "sidebar-group-action",
          "data-sidebar": "group-action",
          class: cn(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "after:absolute after:-inset-2 md:after:hidden", // Increases the hit area of the button on mobile.
            "group-data-[collapsible=icon]:hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarGroupContent Component ---
const SidebarGroupContent = defineComponent({
  name: "SidebarGroupContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-group-content",
          "data-sidebar": "group-content",
          class: cn("w-full text-sm", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenu Component ---
const SidebarMenu = defineComponent({
  name: "SidebarMenu",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "ul",
        {
          "data-slot": "sidebar-menu",
          "data-sidebar": "menu",
          class: cn("flex w-full min-w-0 flex-col gap-1", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenuItem Component ---
const SidebarMenuItem = defineComponent({
  name: "SidebarMenuItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "li",
        {
          "data-slot": "sidebar-menu-item",
          "data-sidebar": "menu-item",
          class: cn("group/menu-item relative", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- cva implementation for sidebarMenuButtonVariants ---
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

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// --- SidebarMenuButton Component ---
const SidebarMenuButton = defineComponent({
  name: "SidebarMenuButton",
  inheritAttrs: false,
  props: {
    asChild: { type: Boolean, default: false },
    isActive: { type: Boolean, default: false },
    variant: {
      type: String as PropType<
        VariantProps<typeof sidebarMenuButtonVariants>["variant"]
      >,
      default: "default",
    },
    size: {
      type: String as PropType<
        VariantProps<typeof sidebarMenuButtonVariants>["size"]
      >,
      default: "default",
    },
    tooltip: {
      type: [String, Object] as PropType<string | { children: string }>,
      required: false,
    }, // Simplified tooltip prop
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const Comp = props.asChild ? Slottable : "button"; // Use Slottable for asChild
    const { isMobile, state } = useSidebar();
    const passedAttrs = usePassedAttrs();

    const buttonClasses = computed(() =>
      cn(
        sidebarMenuButtonVariants({ variant: props.variant, size: props.size }),
        props.class
      )
    );

    const buttonElement = computed(() =>
      h(
        Comp,
        {
          "data-slot": "sidebar-menu-button",
          "data-sidebar": "menu-button",
          "data-size": props.size,
          "data-active": props.isActive,
          class: buttonClasses.value,
          ...passedAttrs.value,
        },
        slots.default?.()
      )
    );

    return () => {
      if (!props.tooltip) {
        return buttonElement.value;
      }

      let tooltipContentProps =
        typeof props.tooltip === "string"
          ? { children: props.tooltip }
          : props.tooltip;

      return h(
        Tooltip, // Assuming Tooltip is available
        null,
        {
          default: () => [
            h(
              TooltipTrigger,
              { asChild: true },
              { default: () => buttonElement.value }
            ),
            h(
              TooltipContent, // Assuming TooltipContent is available
              {
                side: "right",
                align: "center",
                hidden: state.value !== "collapsed" || isMobile.value, // Vue's `hidden` attribute or v-show
                ...tooltipContentProps,
              },
              typeof tooltipContentProps.children === "string"
                ? tooltipContentProps.children
                : tooltipContentProps.children // Ensure children are passed correctly
            ),
          ],
        }
      );
    };
  },
});

// --- SidebarMenuAction Component ---
const SidebarMenuAction = defineComponent({
  name: "SidebarMenuAction",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    asChild: { type: Boolean, default: false },
    showOnHover: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const Comp = props.asChild ? Slottable : "button"; // Use Slottable for asChild
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        Comp,
        {
          "data-slot": "sidebar-menu-action",
          "data-sidebar": "menu-action",
          class: cn(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
            "after:absolute after:-inset-2 md:after:hidden", // Increases the hit area of the button on mobile.
            "peer-data-[size=sm]/menu-button:top-1",
            "peer-data-[size=default]/menu-button:top-1.5",
            "peer-data-[size=lg]/menu-button:top-2.5",
            "group-data-[collapsible=icon]:hidden",
            props.showOnHover &&
              "peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenuBadge Component ---
const SidebarMenuBadge = defineComponent({
  name: "SidebarMenuBadge",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-menu-badge",
          "data-sidebar": "menu-badge",
          class: cn(
            "text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
            "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
            "peer-data-[size=sm]/menu-button:top-1",
            "peer-data-[size=default]/menu-button:top-1.5",
            "peer-data-[size=lg]/menu-button:top-2.5",
            "group-data-[collapsible=icon]:hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenuSkeleton Component ---
const SidebarMenuSkeleton = defineComponent({
  name: "SidebarMenuSkeleton",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    showIcon: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const width = computed(() => {
      // Vue computed property for memoization
      return `${Math.floor(Math.random() * 40) + 50}%`;
    });
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        "div",
        {
          "data-slot": "sidebar-menu-skeleton",
          "data-sidebar": "menu-skeleton",
          class: cn("flex h-8 items-center gap-2 rounded-md px-2", props.class),
          ...passedAttrs.value,
        },
        [
          props.showIcon &&
            h(Skeleton, {
              // Assuming Skeleton is available
              class: "size-4 rounded-md",
              "data-sidebar": "menu-skeleton-icon",
            }),
          h(Skeleton, {
            // Assuming Skeleton is available
            class: "h-4 max-w-[var(--skeleton-width)] flex-1", // Use var() for CSS variable
            "data-sidebar": "menu-skeleton-text",
            style: {
              "--skeleton-width": width.value,
            },
          }),
          slots.default?.(), // Render any additional children
        ]
      );
  },
});

// --- SidebarMenuSub Component ---
const SidebarMenuSub = defineComponent({
  name: "SidebarMenuSub",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "ul",
        {
          "data-slot": "sidebar-menu-sub",
          "data-sidebar": "menu-sub",
          class: cn(
            "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
            "group-data-[collapsible=icon]:hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenuSubItem Component ---
const SidebarMenuSubItem = defineComponent({
  name: "SidebarMenuSubItem",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "li",
        {
          "data-slot": "sidebar-menu-sub-item",
          "data-sidebar": "menu-sub-item",
          class: cn("group/menu-sub-item relative", props.class),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- SidebarMenuSubButton Component ---
const SidebarMenuSubButton = defineComponent({
  name: "SidebarMenuSubButton",
  inheritAttrs: false,
  props: {
    asChild: { type: Boolean, default: false },
    size: { type: String as PropType<"sm" | "md">, default: "md" },
    isActive: { type: Boolean, default: false },
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const Comp = props.asChild ? Slottable : "a"; // Use Slottable for asChild
    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        Comp,
        {
          "data-slot": "sidebar-menu-sub-button",
          "data-sidebar": "menu-sub-button",
          "data-size": props.size,
          "data-active": props.isActive,
          class: cn(
            "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
            "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
            props.size === "sm" && "text-xs",
            props.size === "md" && "text-sm",
            "group-data-[collapsible=icon]:hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// Export all components
export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>
