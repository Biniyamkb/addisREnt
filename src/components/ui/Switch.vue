<script setup lang="ts">
import { computed } from "vue";
import { SwitchRoot, SwitchThumb } from "radix-vue";
// Assuming 'cn' is your utility function for merging Tailwind classes.
// You'll need to ensure your 'utils.ts' file is set up in your Vue project.
 import { cn } from '../../lib/utils';

interface SwitchProps {
  /**
   * Whether the switch is checked or not. Used for controlled components.
   * Can also be used with `v-model:checked`.
   */
  checked?: boolean;
  /**
   * Event handler called when the checked state changes.
   * Provides the new checked state as an argument.
   */
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Additional CSS classes to apply to the switch root element.
   */
  className?: string;
  // If you use other props from Radix SwitchPrimitive.Root, such as
  // 'disabled', 'name', 'value', etc., you should add them here:
  // disabled?: boolean;
  // name?: string;
  // value?: string;
}

// Define component props with a default value for 'checked'
const props = withDefaults(defineProps<SwitchProps>(), {
  checked: false,
});

// Define custom events that this component can emit.
// 'update:checked' is essential for supporting `v-model` in Vue.
const emit = defineEmits(["update:checked"]);

// A computed property to manage the 'checked' state.
// This allows the component to work seamlessly with `v-model:checked`
// while also providing the `onCheckedChange` prop for explicit control,
// similar to React's behavior.
const modelValue = computed({
  get: () => props.checked,
  set: (value) => {
    emit("update:checked", value); // Emit for v-model:checked
    if (props.onCheckedChange) {
      props.onCheckedChange(value); // Call the explicit prop handler
    }
  },
});
</script>

<template>
  <SwitchRoot
    data-slot="switch"
    :class="
      cn(
        'peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-switch-background focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        props.className
      )
    "
    v-model:checked="modelValue"
    v-bind="$attrs"
  >
    <SwitchThumb
      data-slot="switch-thumb"
      :class="
        cn(
          'bg-card dark:data-[state=unchecked]:bg-card-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0'
        )
      "
    />
  </SwitchRoot>
</template>
