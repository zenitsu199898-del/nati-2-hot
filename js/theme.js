/* ============================================================
   Nati-2-Hot - js/theme.js
   Dark/light mode toggle for all 7 pages of the website.

   How it works in short:
   - Light mode is the default theme, so a first-time visitor
     sees light mode. The CSS in css/style.css keeps the dark
     colours in :root and the light colours in body.light-mode.
   - When the visitor clicks the #theme-toggle button, this
     script adds or removes the "light-mode" class on <body>.
   - The chosen theme is saved in localStorage, so it stays
     selected when the visitor moves to another page or
     refreshes the browser.
   - Vanilla JavaScript only - no libraries or frameworks.
   ============================================================ */


/* The key name used to store the theme in localStorage.
   Using one shared key means every page reads/writes the
   same saved choice, so the theme is consistent site-wide. */
const STORAGE_KEY = "nati2hot-theme";


/* ------------------------------------------------------------
   Function: applyTheme(theme)
   Applies the given theme ("dark" or "light") to the page:
   - "light" -> add the .light-mode class to <body>
                (css/style.css then uses the light colours)
   - "dark"  -> remove the .light-mode class
                (css/style.css then uses the default dark colours)
   It also updates the button text to tell the visitor what
   will happen when they click it:
   - In dark mode the button shows "Light Mode"
     (clicking it switches TO light mode)
   - In light mode the button shows "Dark Mode"
     (clicking it switches TO dark mode)
   ------------------------------------------------------------ */
function applyTheme(theme) {
    // Find the <body> element of the current page
    const body = document.body;

    if (theme === "light") {
        // Switch ON light mode by adding the class to <body>
        body.classList.add("light-mode");
    } else {
        // Switch ON dark mode (default) by removing the class
        body.classList.remove("light-mode");
    }

    // Find the toggle button and update its text
    const toggleButton = document.getElementById("theme-toggle");
    if (toggleButton) {
        toggleButton.textContent = (theme === "light") ? "Dark Mode" : "Light Mode";
    }
}


/* ------------------------------------------------------------
   Function: getSavedTheme()
   Reads the theme saved in localStorage.
   - If the saved theme is "dark", return "dark".
   - In every other case (nothing saved yet, or "light" saved),
     return "light", because light mode is the default theme.

   The try/catch protects the script if localStorage is not
   available in the browser (for example, if it is disabled).
   In that case the page simply falls back to light mode.
   ------------------------------------------------------------ */
function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        if (savedTheme === "dark") {
            return "dark";
        }
        return "light";
    } catch (error) {
        return "light";
    }
}


/* ------------------------------------------------------------
   Function: saveTheme(theme)
   Saves the chosen theme ("dark" or "light") in localStorage
   so it survives page refreshes and navigation to other pages.
   The try/catch is here for the same reason as above: if
   localStorage is unavailable, the script should not break.
   ------------------------------------------------------------ */
function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
        // The choice simply will not be remembered on this browser.
    }
}


/* ------------------------------------------------------------
   Step 1: Apply the saved theme as soon as the page loads.
   Every page includes this script with:
       <script src="js/theme.js"></script>
   at the end of <body>, so this runs on all 7 pages.
   If the visitor previously chose light mode, this page
   starts in light mode; otherwise it starts in dark mode.
   ------------------------------------------------------------ */
applyTheme(getSavedTheme());


/* ------------------------------------------------------------
   Step 2: React when the visitor clicks the toggle button.
   - Check the current theme from the <body> class.
   - Switch to the opposite theme and apply it.
   - Save the new choice in localStorage.
   ------------------------------------------------------------ */
const themeToggleButton = document.getElementById("theme-toggle");

if (themeToggleButton) {
    themeToggleButton.addEventListener("click", function () {
        // Is light mode currently switched ON?
        const isLightMode = document.body.classList.contains("light-mode");

        // Choose the opposite theme
        const newTheme = isLightMode ? "dark" : "light";

        // Apply the new theme (class on <body> + button text)
        applyTheme(newTheme);

        // Remember the choice for the next page visit / refresh
        saveTheme(newTheme);
    });
}
