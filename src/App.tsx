import { Moon, Sun } from "lucide-react";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
      <h1 className="text-5xl sm:text-7xl font-heading font-bold tracking-tight text-center">
        Software Developer.
      </h1>

      <p className="text-muted font-body text-lg text-center">
        Building purposeful digital experiences.
      </p>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "cream" ? "navy" : "cream"} theme`}
        className="bg-primary text-primary-foreground rounded-full px-6 py-3 flex items-center gap-2 font-medium transition-transform hover:scale-105"
      >
        {theme === "cream" ? <Moon size={18} /> : <Sun size={18} />}
        Switch theme
      </button>
    </main>
  );
}

export default App;
