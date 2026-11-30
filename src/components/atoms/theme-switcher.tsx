"use client";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Lightbulb, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeSwitcher() {
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);
  const toggleTheme = () => {
    theme.setTheme(theme.resolvedTheme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" className="size-10 rounded-full p-0">
        <div className="size-4 animate-spin rounded-full border-b-2 border-black dark:border-white" />
      </Button>
    );
  }

  return (
    <>
      <Button
        onClick={() => toggleTheme()}
        variant={"ghost"}
        className="size-10 rounded-full p-0"
        name="Toggle Theme"
        title="Toggle Theme"
        aria-label="Toggle Theme"
      >
        {theme?.resolvedTheme === "dark" ? (
          <Lightbulb size={18} />
        ) : (
          <Moon size={18} />
        )}
      </Button>
    </>
  );
}
