import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext.jsx";

function readColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    planet: styles.getPropertyValue("--planet").trim(),
    ring: styles.getPropertyValue("--planet-ring").trim(),
    moon: styles.getPropertyValue("--moon").trim(),
  };
}

export function useThemeColors() {
  const { theme } = useTheme();
  const [colors, setColors] = useState(readColors);

  useEffect(() => {
    setColors(readColors());
  }, [theme]);

  return colors;
}
