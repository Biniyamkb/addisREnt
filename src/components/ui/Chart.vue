<script setup lang="ts">
import {
  h,
  defineComponent,
  useAttrs,
  computed,
  provide,
  inject,
  getCurrentInstance,
  PropType,
  VNode,
  Component,
} from "vue";
import { Check, ChevronRight, Circle } from "lucide-vue-next"; // For icons in ChartTooltip/Legend if needed

// Assuming 'cn' is your utility function for merging Tailwind classes.
// This needs to be available at './utils'.
import { cn } from "./utils";

// Helper for passing attributes to allow flexible usage.
// This is important because defineProps explicitly defines accepted props,
// while useAttrs catches all others (like native HTML attributes).
// It also ensures that 'class' is handled by `cn` and not duplicated.
const usePassedAttrs = () => {
  const attrs = useAttrs();
  return computed(() => {
    const { class: _, style: __, ...rest } = attrs; // Exclude 'class' and 'style' as we handle them separately
    return rest;
  });
};

// Simple unique ID generator for component instances (Vue's equivalent of React.useId)
function useUniqueComponentId(prefix: string = "vue-id") {
  const instance = getCurrentInstance();
  if (!instance) {
    // Fallback if not called within setup (unlikely for these components)
    return computed(
      () => `${prefix}-${Math.random().toString(36).slice(2, 11)}`
    );
  }
  // Vue's instance.uid is unique per component instance
  return computed(() => `${prefix}-${instance.uid}`);
}

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k: string]: {
    label?: string | VNode; // ReactNode can be string or React element, Vue VNode for elements
    icon?: Component; // Vue component for icon
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  );
};

interface ChartContextProps {
  config: ChartConfig;
}

const ChartContextKey = Symbol("ChartContext");

function useChart() {
  const context = inject<ChartContextProps>(ChartContextKey);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

// --- ChartContainer Component ---
// Equivalent to: React.ComponentProps<"div"> & { config: ChartConfig; children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"]; }
const ChartContainer = defineComponent({
  name: "ChartContainer",
  inheritAttrs: false,
  props: {
    id: { type: String, required: false },
    class: { type: String, required: false },
    config: { type: Object as PropType<ChartConfig>, required: true },
    // children prop is implicitly handled by slots.default()
    // The content for RechartsPrimitive.ResponsiveContainer in React will now be the default slot.
    // You will place your chosen Vue charting library component here.
  },
  setup(props, { slots }) {
    const uniqueComponentId = useUniqueComponentId();
    const chartId = computed(
      () => `chart-${props.id || uniqueComponentId.value.replace(/:/g, "")}`
    );

    provide(ChartContextKey, { config: props.config });

    const passedAttrs = usePassedAttrs();

    return () =>
      h(
        "div",
        {
          "data-slot": "chart",
          "data-chart": chartId.value,
          class: cn(
            // These classes are for styling the container itself and apply to direct descendants.
            // The Recharts-specific classes will only apply if you have a Vue Recharts-like component
            // that mimics Recharts' internal structure and class names.
            // If using a different library (like ECharts), these classes might not have direct effect
            // on the chart's internal elements, but will style the wrapping div.
            "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
            props.class
          ),
          ...passedAttrs.value,
        },
        [
          h(ChartStyle, { id: chartId.value, config: props.config }),
          // This is the crucial part: Render the default slot.
          // Your actual Vue charting component will be passed into this slot.
          slots.default?.(),
        ]
      );
  },
});

// --- ChartStyle Component ---
const ChartStyle = defineComponent({
  name: "ChartStyle",
  props: {
    id: { type: String, required: true },
    config: { type: Object as PropType<ChartConfig>, required: true },
  },
  setup(props) {
    const colorConfig = computed(() =>
      Object.entries(props.config).filter(
        ([, config]) => (config as any).theme || (config as any).color
      )
    );

    const styleContent = computed(() => {
      if (!colorConfig.value.length) {
        return "";
      }

      return Object.entries(THEMES)
        .map(
          ([theme, prefix]) => `
${prefix} [data-chart=${props.id}] {
${colorConfig.value
  .map(([key, itemConfig]) => {
    const color =
      (itemConfig as any).theme?.[theme as keyof typeof THEMES] ||
      (itemConfig as any).color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .filter(Boolean) // Remove null entries
  .join("\n")}
}
`
        )
        .join("\n");
    });

    return () =>
      styleContent.value ? h("style", { innerHTML: styleContent.value }) : null;
  },
});

// NOTE: ChartTooltip and ChartLegend cannot be directly converted as they are Recharts components.
// You will need to use the Tooltip/Legend components provided by your chosen Vue charting library.
// The following `ChartTooltipContent` and `ChartLegendContent` components convert the *rendering logic*
// of the content that would appear inside those Recharts components.

// --- ChartTooltipContent Component ---
// Equivalent to: React.ComponentProps<typeof RechartsPrimitive.Tooltip> & React.ComponentProps<"div"> & { hideLabel?: boolean; hideIndicator?: boolean; indicator?: "line" | "dot" | "dashed"; nameKey?: string; labelKey?: string; }
// This component provides the *content* structure. How it receives `active`, `payload`, etc.
// depends on how your chosen Vue charting library exposes tooltip formatting.
const ChartTooltipContent = defineComponent({
  name: "ChartTooltipContent",
  inheritAttrs: false,
  props: {
    active: { type: Boolean, required: false },
    payload: { type: Array as PropType<any[]>, required: false }, // Recharts payload type structure expectation
    class: { type: String, required: false },
    indicator: {
      type: String as PropType<"line" | "dot" | "dashed">,
      default: "dot",
    },
    hideLabel: { type: Boolean, default: false },
    hideIndicator: { type: Boolean, default: false },
    label: {
      type: [String, Number] as PropType<string | number>,
      required: false,
    },
    labelFormatter: {
      type: Function as PropType<
        (value: any, payload: any[]) => string | VNode
      >,
      required: false,
    },
    labelClassName: { type: String, required: false },
    formatter: {
      type: Function as PropType<
        (
          value: any,
          name: string,
          entry: any,
          index: number,
          payload: any
        ) => string | VNode
      >,
      required: false,
    },
    color: { type: String, required: false },
    nameKey: { type: String, required: false },
    labelKey: { type: String, required: false },
  },
  setup(props) {
    const { config } = useChart();
    const passedAttrs = usePassedAttrs();

    const tooltipLabel = computed(() => {
      if (props.hideLabel || !props.payload?.length) {
        return null;
      }

      const [item] = props.payload;
      const key = `${props.labelKey || item?.dataKey || item?.name || "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      const value =
        !props.labelKey && typeof props.label === "string"
          ? config[props.label as keyof typeof config]?.label || props.label
          : itemConfig?.label;

      if (props.labelFormatter) {
        return h(
          "div",
          { class: cn("font-medium", props.labelClassName) },
          props.labelFormatter(value, props.payload)
        );
      }

      if (!value) {
        return null;
      }

      return h(
        "div",
        { class: cn("font-medium", props.labelClassName) },
        value
      );
    });

    const nestLabel = computed(
      () => props.payload?.length === 1 && props.indicator !== "dot"
    );

    return () => {
      if (!props.active || !props.payload?.length) {
        return null;
      }

      return h(
        "div",
        {
          class: cn(
            "border-border/50 bg-background grid min-w-[8rem] items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl",
            props.class
          ),
          ...passedAttrs.value,
        },
        [
          !nestLabel.value ? tooltipLabel.value : null,
          h(
            "div",
            { class: "grid gap-1.5" },
            props.payload.map((item: any, index: number) => {
              const key = `${
                props.nameKey || item.name || item.dataKey || "value"
              }`;
              const itemConfig = getPayloadConfigFromPayload(config, item, key);
              const indicatorColor =
                props.color || item.payload?.fill || item.color;

              return h(
                "div",
                {
                  key: item.dataKey || item.name || index, // Use a reliable key
                  class: cn(
                    "[&>svg]:text-muted-foreground flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5",
                    props.indicator === "dot" && "items-center"
                  ),
                },
                props.formatter && item?.value !== undefined && item.name
                  ? props.formatter(
                      item.value,
                      item.name,
                      item,
                      index,
                      item.payload
                    )
                  : [
                      itemConfig?.icon
                        ? h(itemConfig.icon)
                        : !props.hideIndicator &&
                          h("div", {
                            class: cn("shrink-0 rounded-[2px]", {
                              "h-2.5 w-2.5": props.indicator === "dot",
                              "w-1": props.indicator === "line",
                              "w-0 border-[1.5px] border-dashed bg-transparent":
                                props.indicator === "dashed",
                              "my-0.5":
                                nestLabel.value && props.indicator === "dashed",
                            }),
                            style: {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                              backgroundColor: indicatorColor,
                              borderColor: indicatorColor,
                            },
                          }),
                      h(
                        "div",
                        {
                          class: cn(
                            "flex flex-1 justify-between leading-none",
                            nestLabel.value ? "items-end" : "items-center"
                          ),
                        },
                        [
                          h("div", { class: "grid gap-1.5" }, [
                            nestLabel.value ? tooltipLabel.value : null,
                            h(
                              "span",
                              { class: "text-muted-foreground" },
                              itemConfig?.label || item.name
                            ),
                          ]),
                          item.value !== undefined &&
                            h(
                              "span",
                              {
                                class:
                                  "text-foreground font-mono font-medium tabular-nums",
                              },
                              item.value.toLocaleString()
                            ),
                        ]
                      ),
                    ]
              );
            })
          ),
        ]
      );
    };
  },
});

// --- ChartLegendContent Component ---
// Equivalent to: React.ComponentProps<"div"> & Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & { hideIcon?: boolean; nameKey?: string; }
// Similar to TooltipContent, this provides the *content* structure.
const ChartLegendContent = defineComponent({
  name: "ChartLegendContent",
  inheritAttrs: false,
  props: {
    class: { type: String, required: false },
    hideIcon: { type: Boolean, default: false },
    payload: { type: Array as PropType<any[]>, required: false }, // Recharts payload type structure expectation
    verticalAlign: {
      type: String as PropType<"top" | "middle" | "bottom">,
      default: "bottom",
    },
    nameKey: { type: String, required: false },
  },
  setup(props) {
    const { config } = useChart();
    const passedAttrs = usePassedAttrs();

    return () => {
      if (!props.payload?.length) {
        return null;
      }

      return h(
        "div",
        {
          class: cn(
            "flex items-center justify-center gap-4",
            props.verticalAlign === "top" ? "pb-3" : "pt-3",
            props.class
          ),
          ...passedAttrs.value,
        },
        props.payload.map((item: any, index: number) => {
          const key = `${props.nameKey || item.dataKey || "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);

          return h(
            "div",
            {
              key: item.value || item.dataKey || item.name || index, // Use a reliable key
              class: cn(
                "[&>svg]:text-muted-foreground flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3"
              ),
            },
            [
              itemConfig?.icon && !props.hideIcon
                ? h(itemConfig.icon)
                : h("div", {
                    class: "h-2 w-2 shrink-0 rounded-[2px]",
                    style: { backgroundColor: item.color },
                  }),
              itemConfig?.label,
            ]
          );
        })
      );
    };
  },
});

// Helper to extract item config from a payload.
// This function remains largely the same as it operates on data structures,
// assuming your new charting library provides a compatible payload.
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: any, // Using 'any' as payload structure varies by charting lib
  key: string
): ChartConfig[string] | undefined {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined;

  let configLabelKey: string = key;

  if (key in payload && typeof payload[key] === "string") {
    configLabelKey = payload[key] as string;
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key] === "string"
  ) {
    configLabelKey = payloadPayload[key] as string;
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config];
}

export {
  ChartContainer,
  // ChartTooltip, // Cannot be directly converted from Recharts - use your chart lib's tooltip
  ChartTooltipContent,
  // ChartLegend, // Cannot be directly converted from Recharts - use your chart lib's legend
  ChartLegendContent,
  ChartStyle,
};
</script>

<template>
  <!-- This template is intentionally left empty.
       The components are created programmatically using the `h` function in the script section. -->
  <div></div>
</template>
