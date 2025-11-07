// Mock Alert Function (Replaces alert() and confirm())
function showMockAlert(message) {
  const mockAlert = document.getElementById("mock-alert");
  document.getElementById("mock-alert-message").textContent = message;
  mockAlert.classList.add("flex");
  mockAlert.classList.remove("hidden");
}

// Initialize Lucide Icons
lucide.createIcons();

// --- Theme Toggle Logic ---
const htmlElement = document.documentElement;

// Desktop elements
const themeToggleDesktop = document.getElementById("theme-toggle");
const sunIconDesktop = document.getElementById("sun-icon");
const moonIconDesktop = document.getElementById("moon-icon");

// Mobile elements (new)
const themeToggleMobile = document.getElementById("mobile-theme-toggle");
const sunIconMobile = document.getElementById("mobile-sun-icon");
const moonIconMobile = document.getElementById("mobile-moon-icon");

// Helper to convert hex to RGB for the header background opacity
function hexToRgb(hex) {
  let r = 0,
    g = 0,
    b = 0;
  if (hex.length === 7) {
    // #RRGGBB
    r = parseInt(hex.substring(1, 3), 16);
    g = parseInt(hex.substring(3, 5), 16);
    b = parseInt(hex.substring(5, 7), 16);
  }
  return `${r}, ${g}, ${b}`;
}

// Function to set the theme and update both desktop and mobile icons
function setTheme(isDark) {
  if (isDark) {
    htmlElement.classList.remove("light");
    htmlElement.classList.add("dark");

    // Desktop
    sunIconDesktop.classList.add("hidden");
    moonIconDesktop.classList.remove("hidden");

    // Mobile
    sunIconMobile.classList.add("hidden");
    moonIconMobile.classList.remove("hidden");

    localStorage.setItem("theme", "dark");
  } else {
    htmlElement.classList.remove("dark");
    htmlElement.classList.add("light");

    // Desktop
    moonIconDesktop.classList.add("hidden");
    sunIconDesktop.classList.remove("hidden");

    // Mobile
    moonIconMobile.classList.add("hidden");
    sunIconMobile.classList.remove("hidden");

    localStorage.setItem("theme", "light");
  }
  // Update the header and bottom nav background color property for smoother transition
  const bgColor = getComputedStyle(document.body).getPropertyValue(
    "--bg-primary"
  );
  const rgbColor = hexToRgb(bgColor);
  document
    .querySelector("header")
    .style.setProperty("--bg-primary-rgb", rgbColor);
  document
    .getElementById("bottom-nav")
    .style.setProperty("--bg-primary-rgb", rgbColor);
}

// Check stored preference or system preference on load
const storedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
  setTheme(true);
} else {
  setTheme(false);
}

// Toggle handler for Desktop
if (themeToggleDesktop) {
  themeToggleDesktop.addEventListener("click", () => {
    const isDark = htmlElement.classList.contains("dark");
    setTheme(!isDark);
  });
}

// Toggle handler for Mobile (new)
if (themeToggleMobile) {
  themeToggleMobile.addEventListener("click", () => {
    const isDark = htmlElement.classList.contains("dark");
    setTheme(!isDark);
  });
}

// --- End Theme Toggle Logic ---

// 2. Mobile Menu Toggle Logic (REMOVED: The hamburger menu system is replaced by the bottom bar)

// 3. Set Current Year in Footer
document.getElementById("current-year").textContent = new Date().getFullYear();

// 4. Update Header on Scroll (Only affects the desktop header, which is hidden on mobile/tablet)
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 10) {
    header.classList.remove("shadow-md");
    header.classList.add("shadow-xl");
  } else {
    header.classList.remove("shadow-xl");
    header.classList.add("shadow-md");
  }
});
