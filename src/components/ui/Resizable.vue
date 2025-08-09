<script setup lang="ts">
import { h, defineComponent, useAttrs, computed, PropType } from "vue";
import { Splitpanes, Pane } from 'splitpanes'; // Core resizable panels for Vue
import 'splitpanes/dist/splitpanes.css'; // Essential Splitpanes CSS
import { GripVertical } from 'lucide-vue-next'; // For the handle icon

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from '../../lib/utils';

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

// --- ResizablePanelGroup Component ---
// Equivalent to: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>
// Maps to <Splitpanes> in vue-splitpanes
const ResizablePanelGroup = defineComponent({
  name: "ResizablePanelGroup",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    direction: { type: String as PropType<'horizontal' | 'vertical'>, default: 'horizontal' }, // 'row' | 'column' in vue-splitpanes, but `direction` is a common prop name
    // Add other relevant vue-splitpanes props here if you used them in React
    // e.g., 'push-other-panes-on-drag', 'dbl-click-splitter'
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();

    // Map React's 'direction' to vue-splitpanes's 'horizontal' (default) or 'vertical'
    const splitpanesDirection = computed(() => {
      return props.direction === 'vertical' ? 'vertical' : 'horizontal';
    });

    return () =>
      h(
        Splitpanes,
        {
          "data-slot": "resizable-panel-group",
          // vue-splitpanes applies its own base styles, which we then override/extend with cn
          class: cn(
            // Splitpanes has a default flex direction based on `vertical` prop,
            // so this class might be redundant if Splitpanes handles it correctly.
            // "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
            props.class,
          ),
          horizontal: splitpanesDirection.value === 'vertical', // Use 'horizontal' prop for vertical layout
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- ResizablePanel Component ---
// Equivalent to: React.ComponentProps<typeof ResizablePrimitive.Panel>
// Maps to <Pane> in vue-splitpanes
const ResizablePanel = defineComponent({
  name: "ResizablePanel",
  inheritAttrs: false,
  props: {
    // Add vue-splitpanes Pane props like 'size', 'min-size', 'max-size'
    size: { type: Number, required: false },
    minSize: { type: Number, required: false },
    maxSize: { type: Number, required: false },
    // Also consider 'key' if you use it for dynamic panes
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        Pane,
        {
          "data-slot": "resizable-panel",
          size: props.size,
          minSize: props.minSize,
          maxSize: props.maxSize,
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- ResizableHandle Component ---
// Equivalent to: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & { withHandle?: boolean; }
// In vue-splitpanes, custom handles are typically rendered via the 'splitter' slot.
const ResizableHandle = defineComponent({
  name: "ResizableHandle",
  inheritAttrs: false,
  props: {
    withHandle: { type: Boolean, default: false },
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();

    // The classes for the handle itself might need adjustment, as vue-splitpanes has its own splitter structure.
    // The `data-[panel-group-direction=vertical]` classes are based on the parent's data attribute,
    // which vue-splitpanes handles internally via its `horizontal` prop.
    return () =>
      h(
        'div', // This will be the content inside vue-splitpanes's default splitter
        {
          "data-slot": "resizable-handle",
          class: cn(
            // These classes primarily style the *content* of the handle, not the splitter element itself.
            // The default vue-splitpanes splitter has `w-px` or `h-px` already.
            "relative flex items-center justify-center", // Base flex for alignment
            // These classes from the original mostly apply to the splitter itself,
            // which vue-splitpanes renders. You'd style the splitter directly if needed,
            // or put these on a wrapper inside the splitter slot.
            // "bg-border focus-visible:ring-ring after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden",
            // "data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 [&[data-panel-group-direction=vertical]>div]:rotate-90",
            props.class, // User-provided classes
          ),
          ...passedAttrs.value,
        },
        [
          props.withHandle &&
            h(
              "div",
              { class: "bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border" },
              h(GripVertical, { class: "size-2.5" }) // Lucide GripVerticalIcon
            ),
          slots.default?.(), // Render any additional children passed to the handle
        ]
      );
  },
});

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>

<style>
/* You MUST import the vue-splitpanes default CSS for basic functionality */
@import 'splitpanes/dist/splitpanes.css';

/*
  Custom styles to override or enhance vue-splitpanes's default appearance to match
  your original `bg-border` and `focus-visible` styles.

  Example:
  .splitpanes__splitter {
    background-color: var(--color-border); /* Replace with your Tailwind equivalent * /
    position: relative;
  }
  .splitpanes__splitter:focus-visible {
    outline: none;
    box-shadow: 0 0 0 1px var(--ring-color), 0 0 0 1px var(--ring-offset-color); /* Adjust to match focus-visible:ring-1 focus-visible:ring-offset-1 * /
  }
  .splitpanes--vertical > .splitpanes__splitter {
    width: 1px; /* Match data-[panel-group-direction=vertical]:w-px * /
  }
  .splitpanes--horizontal > .splitpanes__splitter {
    height: 1px; /* Match data-[panel-group-direction=horizontal]:h-px * /
  }

  The `after` pseudo-elements for hit area extension may need to be recreated carefully
  within the `splitpanes__splitter` class.
*/
</style>