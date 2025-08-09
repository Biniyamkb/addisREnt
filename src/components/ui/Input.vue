<template>
  <input
    :type="type"
    data-slot="input"
    :class="[
      // Base styles for the input
      'file:text-gray-900 placeholder:text-gray-500 selection:bg-blue-600 selection:text-white dark:bg-gray-800/30 border-gray-300 flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base bg-white transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      // Focus styles
      'focus-visible:border-blue-500 focus-visible:ring-blue-500/50 focus-visible:ring-[3px]',
      // Invalid (aria-invalid) styles
      'aria-invalid:ring-red-500/20 dark:aria-invalid:ring-red-500/40 aria-invalid:border-red-500',
      // Class passed from parent
      className,
    ]"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
// Define props for the component, equivalent to React's props interface
interface InputProps {
  className?: string;
  type?: string; // HTML input type (e.g., 'text', 'email', 'password', 'number')
}

// Use withDefaults to provide default values if needed, though for type it's optional
const props = withDefaults(defineProps<InputProps>(), {
  type: "text", // Default to 'text' if not provided
});

// v-bind="$attrs" automatically passes down any attributes not declared in `defineProps`
// directly to the root element (`<input>` in this case). This includes 'id', 'placeholder',
// 'value' (for v-model), 'onChange' (for @input in Vue), etc.
</script>

<style scoped>
/*
  The majority of the styling is handled by Tailwind CSS utility classes
  directly in the component's template.
  This <style> block is typically empty for such utility-first components.
*/
</style>
