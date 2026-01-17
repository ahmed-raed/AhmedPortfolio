# Bolt's Journal

## 2026-01-17 - jQuery Version Dependency
**Learning:** The application relies on jQuery's `.animate()` function (used in `script.js` for scroll effects and skill bars), which is excluded from the "slim" build.
**Action:** Always ensure the full (minified) version of jQuery is loaded. Do not use the slim version unless confirmed that effects and ajax are unused.
