<template>
  <div class="space-y-6">
    <!-- Section Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">System Settings</h1>
      <p class="text-gray-500 text-lg">
        Configure platform settings and preferences
      </p>
    </div>

    <!-- Tabs Container -->
    <!-- Equivalent to <Tabs defaultValue="general" className="w-full"> -->
    <div class="w-full">
      <!-- Equivalent to <TabsList> -->
      <div class="flex border-b border-gray-200">
        <!-- Equivalent to <TabsTrigger> -->
        <button
          class="px-4 py-2 text-sm font-medium transition-colors duration-200"
          :class="{
            'text-blue-600 border-b-2 border-blue-600': activeTab === 'general',
            'text-gray-500 hover:text-gray-700': activeTab !== 'general',
          }"
          @click="activeTab = 'general'"
        >
          General
        </button>
        <button
          class="px-4 py-2 text-sm font-medium transition-colors duration-200"
          :class="{
            'text-blue-600 border-b-2 border-blue-600':
              activeTab === 'notifications',
            'text-gray-500 hover:text-gray-700': activeTab !== 'notifications',
          }"
          @click="activeTab = 'notifications'"
        >
          Notifications
        </button>
        <button
          class="px-4 py-2 text-sm font-medium transition-colors duration-200"
          :class="{
            'text-blue-600 border-b-2 border-blue-600':
              activeTab === 'security',
            'text-gray-500 hover:text-gray-700': activeTab !== 'security',
          }"
          @click="activeTab = 'security'"
        >
          Security
        </button>
        <button
          class="px-4 py-2 text-sm font-medium transition-colors duration-200"
          :class="{
            'text-blue-600 border-b-2 border-blue-600':
              activeTab === 'localization',
            'text-gray-500 hover:text-gray-700': activeTab !== 'localization',
          }"
          @click="activeTab = 'localization'"
        >
          Localization
        </button>
      </div>

      <!-- Tabs Content -->
      <div class="pt-6">
        <!-- Tab Content: General -->
        <!-- Equivalent to <TabsContent value="general"> -->
        <div v-if="activeTab === 'general'" class="space-y-6">
          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">
              Platform Settings
            </h3>
            <div class="space-y-6">
              <div class="grid w-full max-w-sm items-center gap-1.5">
                <!-- Equivalent to <Label> -->
                <label
                  for="platform-name"
                  class="text-sm font-medium text-gray-700"
                  >Platform Name</label
                >
                <!-- Equivalent to <Input> -->
                <input
                  type="text"
                  id="platform-name"
                  v-model="platformName"
                  class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div class="grid w-full max-w-sm items-center gap-1.5">
                <label
                  for="support-email"
                  class="text-sm font-medium text-gray-700"
                  >Support Email</label
                >
                <input
                  type="email"
                  id="support-email"
                  v-model="supportEmail"
                  class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div class="flex items-center space-x-2">
                <!-- Equivalent to <Switch> -->
                <button
                  :aria-checked="maintenanceMode"
                  :class="[
                    maintenanceMode ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="maintenanceMode = !maintenanceMode"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      maintenanceMode ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="maintenance-mode"
                  class="text-sm font-medium text-gray-700"
                  >Maintenance Mode</label
                >
              </div>
              <!-- Equivalent to <Button> -->
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <!-- Tab Content: Notifications -->
        <div v-if="activeTab === 'notifications'" class="space-y-6">
          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">
              Notification Settings
            </h3>
            <div class="space-y-6">
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="emailNotifications"
                  :class="[
                    emailNotifications ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="emailNotifications = !emailNotifications"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      emailNotifications ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="email-notifications"
                  class="text-sm font-medium text-gray-700"
                  >Email Notifications</label
                >
              </div>
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="smsNotifications"
                  :class="[
                    smsNotifications ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="smsNotifications = !smsNotifications"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      smsNotifications ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="sms-notifications"
                  class="text-sm font-medium text-gray-700"
                  >SMS Notifications</label
                >
              </div>
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="pushNotifications"
                  :class="[
                    pushNotifications ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="pushNotifications = !pushNotifications"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      pushNotifications ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="push-notifications"
                  class="text-sm font-medium text-gray-700"
                  >Push Notifications</label
                >
              </div>
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>

        <!-- Tab Content: Security -->
        <div v-if="activeTab === 'security'" class="space-y-6">
          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">
              Security Settings
            </h3>
            <div class="space-y-6">
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="twoFactor"
                  :class="[
                    twoFactor ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="twoFactor = !twoFactor"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      twoFactor ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="two-factor"
                  class="text-sm font-medium text-gray-700"
                  >Require Two-Factor Authentication</label
                >
              </div>
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="loginLogging"
                  :class="[
                    loginLogging ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="loginLogging = !loginLogging"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      loginLogging ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="login-logging"
                  class="text-sm font-medium text-gray-700"
                  >Log Login Attempts</label
                >
              </div>
              <div class="grid w-full max-w-sm items-center gap-1.5">
                <label
                  for="session-timeout"
                  class="text-sm font-medium text-gray-700"
                  >Session Timeout (minutes)</label
                >
                <input
                  type="number"
                  id="session-timeout"
                  v-model="sessionTimeout"
                  class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
              >
                Update Security
              </button>
            </div>
          </div>
        </div>

        <!-- Tab Content: Localization -->
        <div v-if="activeTab === 'localization'" class="space-y-6">
          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">
              Language & Localization
            </h3>
            <div class="space-y-6">
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="amharicSupport"
                  :class="[
                    amharicSupport ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="amharicSupport = !amharicSupport"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      amharicSupport ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="amharic-support"
                  class="text-sm font-medium text-gray-700"
                  >Enable Amharic Language Support</label
                >
              </div>
              <div class="flex items-center space-x-2">
                <button
                  :aria-checked="autoTranslate"
                  :class="[
                    autoTranslate ? 'bg-blue-600' : 'bg-gray-200',
                    'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  ]"
                  role="switch"
                  type="button"
                  @click="autoTranslate = !autoTranslate"
                >
                  <span
                    aria-hidden="true"
                    :class="[
                      autoTranslate ? 'translate-x-5' : 'translate-x-0',
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                    ]"
                  />
                </button>
                <label
                  for="auto-translate"
                  class="text-sm font-medium text-gray-700"
                  >Auto-translate Content</label
                >
              </div>
              <div class="grid w-full max-w-sm items-center gap-1.5">
                <label
                  for="default-currency"
                  class="text-sm font-medium text-gray-700"
                  >Default Currency</label
                >
                <input
                  type="text"
                  id="default-currency"
                  v-model="defaultCurrency"
                  class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
              >
                Save Localization
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

// No Lucide icons used directly in this component's original import statement.

// Reactive state for tabs
const activeTab = ref("general"); // Equivalent to Tabs defaultValue

// Reactive state for form inputs and switches
// General Tab
const platformName = ref("AddisRent");
const supportEmail = ref("support@addisrent.com");
const maintenanceMode = ref(false); // defaultChecked was not present in original React for this one

// Notifications Tab
const emailNotifications = ref(true); // defaultChecked
const smsNotifications = ref(false); // No defaultChecked, so default to false
const pushNotifications = ref(true); // defaultChecked

// Security Tab
const twoFactor = ref(true); // defaultChecked
const loginLogging = ref(true); // defaultChecked
const sessionTimeout = ref(30); // defaultValue

// Localization Tab
const amharicSupport = ref(true); // defaultChecked
const autoTranslate = ref(false); // No defaultChecked, so default to false
const defaultCurrency = ref("ETB"); // defaultValue
</script>

<style scoped>
/*
  As with other components using Tailwind CSS, this <style> block is typically
  empty or contains minimal custom CSS if Tailwind utilities don't cover a
  very specific design detail. The 'scoped' attribute keeps styles local.
*/
</style>
