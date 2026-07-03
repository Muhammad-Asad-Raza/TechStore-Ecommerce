import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-violet-500/20 text-slate-800 dark:text-white/80 transition-all rounded-xl relative overflow-hidden group w-10 h-10 flex ml-2"
    >
      {/* Light mode icon (Sun) */}
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 group-hover:text-yellow-400" />
      {/* Dark mode icon (Moon) */}
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 group-hover:text-violet-400" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
