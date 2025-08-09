// vue.config.js - This is the CORRECT content for this file

const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  // This 'define' plugin configuration is for the Vue Prod Hydration Mismatch warning.
  // Keep it if you want to resolve that warning, otherwise you can remove it.
  chainWebpack: (config) => {
    config.plugin("define").tap((args) => {
      args[0].__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = JSON.stringify(false);
      return args;
    });
  },
  // IMPORTANT: No 'content', 'theme', or 'plugins' properties related to Tailwind CSS here!
  // Tailwind's PostCSS plugin will automatically read tailwind.config.js.
});
