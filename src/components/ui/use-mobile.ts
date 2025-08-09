import { ref, onMounted, onUnmounted, type Ref } from "vue";

const MOBILE_BREAKPOINT = 768; // Corresponds to Tailwind's 'md' breakpoint

/**
 * Vue Composable to detect if the current viewport width is considered mobile.
 * It reactively updates the mobile status based on window resizing.
 *
 * @returns {Ref<boolean>} A ref that is `true` if the screen is mobile, `false` otherwise.
 */
export function useIsMobile(): Ref<boolean> {
  const isMobile = ref(false); // Initialize with false, will be updated on mount

  const checkMobile = () => {
    // Determine if the current window width is less than the mobile breakpoint
    isMobile.value = window.innerWidth < MOBILE_BREAKPOINT;
  };

  onMounted(() => {
    // Set initial state on component mount
    checkMobile();

    // Set up a media query listener for more efficient updates than raw resize
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    mql.addEventListener("change", checkMobile);

    // Clean up the event listener when the component is unmounted
    onUnmounted(() => {
      mql.removeEventListener("change", checkMobile);
    });
  });

  return isMobile;
}
