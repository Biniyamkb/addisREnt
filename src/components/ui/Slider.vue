<script setup lang="ts">
import { computed, toRef, ref, watch } from 'vue';
import {
  SliderRoot,
  SliderTrack,
  SliderRange,
  SliderThumb,
} from 'radix-vue';

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
  import { cn } from '../../lib/utils';

// Define the component's props
interface SliderProps {
  /**
   * Additional CSS classes to apply to the slider root.
   */
  className?: string;
  /**
   * The initial value of the slider when it's uncontrolled.
   * Can be a single number or an array for multiple thumbs.
   */
  defaultValue?: number | number[];
  /**
   * The controlled value of the slider.
   * Can be a single number or an array for multiple thumbs.
   */
  value?: number | number[];
  /**
   * The minimum value of the slider.
   * @default 0
   */
  min?: number;
  /**
   * The maximum value of the slider.
   * @default 100
   */
  max?: number;
  /**
   * The step amount for the slider.
   */
  step?: number;
  /**
   * The orientation of the slider.
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Whether the slider is disabled.
   */
  disabled?: boolean;
  /**
   * Callback for when the slider value changes.
   */
  onValueChange?: (value: number[]) => void;
  /**
   * Callback for when the slider value changes.
   * This is used for `v-model:value` binding.
   */
  onUpdate: (value: number[]) => void; // Required for v-model in Vue 3
}

// Ensure that 'onUpdate' prop is used for v-model:value
const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
  orientation: 'horizontal',
  disabled: false,
});

const emit = defineEmits(['update:value']); // Emit for v-model:value

// Internal ref to manage the slider's value,
// supporting both controlled (`value` prop) and uncontrolled (`defaultValue` prop) behavior.
const internalValue = ref<number[]>(
  Array.isArray(props.value)
    ? props.value
    : Array.isArray(props.defaultValue)
      ? props.defaultValue
      : [props.min] // Default to an array with min if neither value nor defaultValue is array
);

// If `value` prop is provided (controlled component), update internalValue when `value` changes
watch(() => props.value, (newValue) => {
  if (Array.isArray(newValue)) {
    internalValue.value = newValue;
  } else if (newValue !== undefined && !Array.isArray(newValue)) {
    internalValue.value = [newValue];
  }
}, { immediate: true });


// Computed property to determine the number of thumbs to render.
// This mirrors the `_values` memoization logic from the React component.
const thumbCount = computed(() => {
  // If `value` is an array, use its length.
  if (Array.isArray(props.value)) {
    return props.value.length;
  }
  // If `defaultValue` is an array, use its length.
  if (Array.isArray(props.defaultValue)) {
    return props.defaultValue.length;
  }
  // Otherwise, default to one thumb if neither are arrays.
  return 1;
});

// Handler for `onValueChange` from Radix-Vue.
// This updates the internal value and emits the 'update:value' event for v-model.
const handleValueChange = (values: number[]) => {
  internalValue.value = values;
  emit('update:value', values); // For v-model:value
  if (props.onValueChange) {
    props.onValueChange(values); // For explicit onValueChange prop
  }
};
</script>

<template>
  <SliderRoot
    data-slot="slider"
    :default-value="props.defaultValue"
    :value="internalValue"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :orientation="props.orientation"
    :disabled="props.disabled"
    @update:value="handleValueChange"
    :class="cn(
      'relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
      props.className,
    )"
    v-bind="$attrs"
  >
    <SliderTrack
      data-slot="slider-track"
      :class="cn(
        'bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-4 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
      )"
    >
      <SliderRange
        data-slot="slider-range"
        :class="cn(
          'bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full',
        )"
      />
    </SliderTrack>

    <!-- Render thumbs dynamically based on thumbCount -->
    <SliderThumb
      v-for="(_, index) in thumbCount"
      :key="index"
      data-slot="slider-thumb"
      class="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
    />
  </SliderRoot>
</template>