document.addEventListener("DOMContentLoaded", function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  if (!themeToggle) {
    return;
  }

  // แก้ไข: ข้อความบนปุ่มสลับโหมดสว่างและมืด
  const labels = {
    light: "โหมดมืด",
    dark: "โหมดสว่าง"
  };

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    const isDark = theme === "dark";
    themeToggle.textContent = isDark ? labels.dark : labels.light;
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  applyTheme(root.getAttribute("data-bs-theme") === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", function () {
    const currentTheme = root.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
});
