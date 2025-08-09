// tailwind.config.js - USE THIS EXACT CONTENT

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // This glob pattern is CRUCIAL. It tells Tailwind where to find your utility classes.
    // Ensure it correctly covers all your .vue, .js, .ts, .jsx, .tsx files in 'src/'.
    "./public/index.html", // Keep if your Vue app mounts in public/index.html
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- ALL THESE MUST REFERENCE YOUR CSS VARIABLES ---
        // These names must match your CSS variables defined in src/assets/tailwind.css
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        // Specific colors for components like Switch and Input (if they use these directly)
        "switch-background": "hsl(var(--switch-background))",
        "input-background": "hsl(var(--input-background))", // Added based on your CSS

        // Chart colors
        "chart-1": "hsl(var(--chart-1))",
        "chart-2": "hsl(var(--chart-2))",
        "chart-3": "hsl(var(--chart-3))",
        "chart-4": "hsl(var(--chart-4))",
        "chart-5": "hsl(var(--chart-5))",

        // Sidebar colors (make sure these exist in your src/assets/tailwind.css)
        sidebar: {
          DEFAULT: "hsl(var(--sidebar))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: {
            DEFAULT: "hsl(var(--sidebar-primary))",
            foreground: "hsl(var(--sidebar-primary-foreground))",
          },
          accent: {
            DEFAULT: "hsl(var(--sidebar-accent))",
            foreground: "hsl(var(--sidebar-accent-foreground))",
          },
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        // Match your CSS variable definitions for radius
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        // If you had 'xs' in your CSS variables:
        // xs: 'calc(var(--radius) - 6px)', // Uncomment if you define --radius-xs etc.
      },
      spacing: {
        // If you have `--spacing-4` in your CSS (e.g., from sidebar.vue)
        // You might need to add it here, or ensure your CSS variable is actually defined.
        // Tailwind usually provides `p-4` directly, so check if this is truly needed.
        // Example: '4': '1rem', if you mapped it to a CSS var.
      },
    },
  },
  plugins: [
    // IMPORTANT: Ensure you have all necessary Tailwind plugins
    require("tailwindcss-animate"), // Essential for animations like fade-in, slide-in
    // If you're using specific `@theme inline` or `@custom-variant dark`
    // (which are not standard Tailwind but often part of shadcn/ui setups),
    // and they require a special plugin, it would go here.
    // However, the `hsl(var(--...))` approach for colors is standard and usually sufficient.
  ],
};
