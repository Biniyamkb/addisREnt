import { provide, defineComponent, h, InjectionKey, Ref, ref } from "vue";

// 1. Define the shape of the data to be provided
export interface TooltipContextValue {
  delayDuration: Ref<number>;
}

// 2. Create a unique InjectionKey for type safety
export const TooltipContextKey: InjectionKey<TooltipContextValue> =
  Symbol("TooltipContext");

// 3. Create the TooltipProvider component
export const TooltipProvider = defineComponent({
  name: "TooltipProvider",
  props: {
    delayDuration: {
      type: Number,
      default: 0,
    },
  },
  setup(props, { slots }) {
    // Provide the delay duration to all child components
    provide(TooltipContextKey, {
      delayDuration: ref(props.delayDuration),
    });

    // Render its children
    return () => (slots.default ? slots.default() : null);
  },
});
