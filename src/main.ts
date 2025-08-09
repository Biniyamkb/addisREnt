// src/main.ts
import { createApp } from "vue";
import App from "./App.vue";

// This line is CRUCIAL for connecting your Tailwind CSS
import "./assets/tailwind.css"; // Path must be correct relative to main.ts

const app = createApp(App);
app.mount("#app");
