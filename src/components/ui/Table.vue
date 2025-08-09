<script setup lang="ts">
import { h, defineComponent, useAttrs, computed } from "vue";

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return computed(() => {
    const { class: _, ...rest } = attrs; // Exclude 'class' as we handle it separately
    return rest;
  });
};

// --- Table Component ---
// Equivalent to: function Table({ className, ...props }: React.ComponentProps<"table">)
const Table = defineComponent({
  name: "Table",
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
          "data-slot": "table-container",
          class: "relative w-full overflow-x-auto",
        },
        [
          h(
            "table",
            {
              "data-slot": "table",
              class: ["w-full caption-bottom text-sm", props.class],
              ...passedAttrs.value,
            },
            slots.default?.()
          ),
        ]
      );
  },
});

// --- TableHeader Component ---
// Equivalent to: function TableHeader({ className, ...props }: React.ComponentProps<"thead">)
const TableHeader = defineComponent({
  name: "TableHeader",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "thead",
        {
          "data-slot": "table-header",
          class: ["[&_tr]:border-b border-gray-200", props.class], // Added explicit border color
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableBody Component ---
// Equivalent to: function TableBody({ className, ...props }: React.ComponentProps<"tbody">)
const TableBody = defineComponent({
  name: "TableBody",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "tbody",
        {
          "data-slot": "table-body",
          class: ["[&_tr:last-child]:border-0", props.class],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableFooter Component ---
// Equivalent to: function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">)
const TableFooter = defineComponent({
  name: "TableFooter",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "tfoot",
        {
          "data-slot": "table-footer",
          class: [
            "bg-gray-100 border-t border-gray-200 font-medium [&>tr]:last:border-b-0", // Using gray-100 for muted, explicit border
            props.class,
          ],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableRow Component ---
// Equivalent to: function TableRow({ className, ...props }: React.ComponentProps<"tr">)
const TableRow = defineComponent({
  name: "TableRow",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "tr",
        {
          "data-slot": "table-row",
          class: [
            "hover:bg-gray-50 data-[state=selected]:bg-gray-100 border-b border-gray-200 transition-colors", // Using gray-50/100 for muted, explicit border
            props.class,
          ],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableHead Component ---
// Equivalent to: function TableHead({ className, ...props }: React.ComponentProps<"th">)
const TableHead = defineComponent({
  name: "TableHead",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "th",
        {
          "data-slot": "table-head",
          class: [
            "text-gray-900 h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", // text-foreground -> text-gray-900
            props.class,
          ],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableCell Component ---
// Equivalent to: function TableCell({ className, ...props }: React.ComponentProps<"td">)
const TableCell = defineComponent({
  name: "TableCell",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "td",
        {
          "data-slot": "table-cell",
          class: [
            "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
            props.class,
          ],
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// --- TableCaption Component ---
// Equivalent to: function TableCaption({ className, ...props }: React.ComponentProps<"caption">)
const TableCaption = defineComponent({
  name: "TableCaption",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
  },
  setup(props, { slots }) {
    const passedAttrs = usePassedAttrs();
    return () =>
      h(
        "caption",
        {
          "data-slot": "table-caption",
          class: ["text-gray-500 mt-4 text-sm", props.class], // text-muted-foreground -> text-gray-500
          ...passedAttrs.value,
        },
        slots.default?.()
      );
  },
});

// Export all components
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section.
       Consumers will import and use them as <Table>, <TableHeader>, etc. -->
  <div></div>
</template>

<style scoped>
/*
  The majority of the styling for these table components is handled by Tailwind CSS
  utility classes directly in the `h` function calls.
  This <style> block is typically empty for such utility-first components.
*/
</style>
