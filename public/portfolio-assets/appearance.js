(() => {
  const storage = "gradient-app-theme";
  const attribute = "class";
  const defaultTheme = "system";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const preference = () => {
    try {
      const mode = localStorage.getItem(storage);
      if (mode === "light" || mode === "dark") return mode;
    } catch {}
    return defaultTheme;
  };
  function apply(mode) {
    const theme = mode === "system" ? (system.matches ? "dark" : "light") : mode;
    if (attribute === "class") {
      root.classList.toggle("dark", theme === "dark");
      root.classList.toggle("light", theme === "light");
    } else {
      root.setAttribute(attribute, theme);
    }
    const select = document.querySelector("[data-portfolio-appearance]");
    if (select) select.value = mode;
  }

  apply(preference());
  document.addEventListener("DOMContentLoaded", () => apply(preference()), { once: true });
  system.addEventListener("change", () => apply(preference()));
  document.addEventListener("change", (event) => {
    if (!event.target.matches("[data-portfolio-appearance]")) return;
    const mode = event.target.value;
    if (!["light", "dark", "system"].includes(mode)) return;
    try {
      localStorage.setItem(storage, mode);
    } catch {}
    apply(mode);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storage || event.key === null) apply(preference());
  });
})();
