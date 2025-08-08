import { ref, onMounted, onUnmounted } from "vue";

const MOBILE_BREAKPOINT = 768;

/**
 * A Vue 3 composable that returns a reactive boolean indicating if the
 * current viewport width is considered mobile.
 *
 * @returns A reactive reference (`Ref<boolean>`) which is `true` if the viewport is mobile-sized.
 */
export function useIsMobile() {
  // Create a reactive reference. Initialize with `false` as a safe default
  // for Server-Side Rendering (SSR). The correct value is set once the
  // component mounts on the client.
  const isMobile = ref(false);

  // Declare the Media Query List variable.
  let mediaQueryList: MediaQueryList;

  // The handler function that will be called when the viewport size changes.
  // It updates the reactive `isMobile` ref with the match status.
  const onResize = (event: MediaQueryListEvent) => {
    isMobile.value = event.matches;
  };

  // The `onMounted` hook runs only on the client-side, after the component
  // has been added to the DOM. This is the perfect place to interact with
  // browser-only APIs like `window`.
  onMounted(() => {
    // Create the media query to check for screen width.
    mediaQueryList = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT - 1}px)`
    );

    // Set the initial value correctly as soon as the component is mounted.
    isMobile.value = mediaQueryList.matches;

    // Add the event listener to watch for changes.
    mediaQueryList.addEventListener("change", onResize);
  });

  // The `onUnmounted` hook runs just before the component is removed from the DOM.
  // This is where we must clean up our event listener to prevent memory leaks.
  onUnmounted(() => {
    if (mediaQueryList) {
      mediaQueryList.removeEventListener("change", onResize);
    }
  });

  // Return the reactive reference. Components using this composable
  // can access its value with `isMobile.value`.
  return isMobile;
}
