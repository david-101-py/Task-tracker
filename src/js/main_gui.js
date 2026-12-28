(function () {
  "use strict";

  var THEME_KEY = "task_tracker_theme";
  var LEGACY_THEME_KEY = "deberes_theme";
  var themeButton = document.getElementById("btn-theme");

  function isValidTheme(theme) {
    return theme === "dark" || theme === "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeButton.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
    themeButton.setAttribute(
      "aria-label",
      "Cambiar a modo " + (theme === "dark" ? "claro" : "oscuro")
    );
  }

  function readTheme() {
    var theme = null;
    try {
      theme = localStorage.getItem(THEME_KEY);
      if (!isValidTheme(theme)) {
        theme = localStorage.getItem(LEGACY_THEME_KEY);
        if (!isValidTheme(theme)) theme = "dark";
        localStorage.setItem(THEME_KEY, theme);
      }
    } catch (error) {
      console.error("No se pudo leer o guardar el tema compartido.", error);
    }
    return isValidTheme(theme) ? theme : "dark";
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      console.error("No se pudo guardar el tema compartido.", error);
    }
  }

  applyTheme(readTheme());
  themeButton.addEventListener("click", toggleTheme);
})();
