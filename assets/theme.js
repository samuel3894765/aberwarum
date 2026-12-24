(function () {
  const root = document.documentElement;

  let savedTheme;

  try {
    savedTheme = localStorage.getItem("weltklar-theme");
  } catch (error) {}

  const initialTheme =
    savedTheme === "dark" ? "dark" : "light";

  root.setAttribute("data-theme", initialTheme);

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("theme-toggle");

    if (!button) return;

    button.setAttribute(
      "aria-pressed",
      String(initialTheme === "dark")
    );

    button.addEventListener("click", function () {
      const nextTheme =
        root.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";

      root.setAttribute("data-theme", nextTheme);

      button.setAttribute(
        "aria-pressed",
        String(nextTheme === "dark")
      );

      try {
        localStorage.setItem("weltklar-theme", nextTheme);
      } catch (error) {}
    });
  });
})();