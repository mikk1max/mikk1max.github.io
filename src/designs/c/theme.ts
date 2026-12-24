export type ThemeChoice = "light" | "dark" | "system";

export function applyTheme(choice: ThemeChoice) {
  const root = document.documentElement;
  try {
    if (choice === "system") {
      localStorage.removeItem("theme");
      delete root.dataset.theme;
    } else {
      localStorage.setItem("theme", choice);
      root.dataset.theme = choice;
    }
  } catch {}
}
