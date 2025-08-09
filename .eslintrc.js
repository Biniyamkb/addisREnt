// .eslintrc.js

module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    "plugin:vue/vue3-essential",
    "eslint:recommended",
    "@vue/typescript/recommended",
  ],
  parserOptions: {
    ecmaVersion: 2020,
  },
  rules: {
    "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off",
    // You can add this rule to disable the multi-word component name error if you like
    "vue/multi-word-component-names": "off",
  },
  // --- THIS IS THE CRITICAL PART THAT FIXES THE no-undef ERRORS ---
  globals: {
    defineProps: "readonly",
    defineEmits: "readonly",
    withDefaults: "readonly",
    defineExpose: "readonly",
  },
};
