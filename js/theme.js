(function () {
    const STORAGE_KEY = "theme";

    function getPreferredTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "dark" || saved === "light") return saved;
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
        return "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem(STORAGE_KEY, theme);

        document.querySelectorAll(".theme-toggle").forEach((btn) => {
            const isDark = theme === "dark";
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute("title", isDark ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish");

            const icon = btn.querySelector(".theme-toggle__icon");
            const label = btn.querySelector(".theme-toggle__label");
            if (icon) icon.textContent = isDark ? "☀️" : "🌙";
            if (label) label.textContent = isDark ? "Kunduzgi" : "Tungi";
        });
    }

    function initThemeToggle() {
        applyTheme(getPreferredTheme());

        document.querySelectorAll(".theme-toggle").forEach((btn) => {
            btn.addEventListener("click", () => {
                const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
                applyTheme(current === "dark" ? "light" : "dark");
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initThemeToggle);
    } else {
        initThemeToggle();
    }
})();
