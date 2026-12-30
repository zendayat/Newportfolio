import { useLayoutEffect, useState } from "react";

type Theme = "cream" | "navy";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    return savedTheme === "navy" ? "navy" : "cream";
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "cream" ? "navy" : "cream"));
  }

  return {
    theme,
    toggleTheme,
  };
}
