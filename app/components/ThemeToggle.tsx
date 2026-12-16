"use client";

export function ThemeToggle({ korean }: { korean: boolean }) {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    root.style.colorScheme = next;
    window.localStorage.setItem("planetx-theme", next);
  }
  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}
      aria-label={korean ? "밝은 테마와 어두운 테마 전환" : "Toggle light and dark mode"}>
      <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
      </svg>
    </button>
  );
}
