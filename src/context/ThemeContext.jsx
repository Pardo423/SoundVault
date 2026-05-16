import { createContext, useState, useContext } from "react";

// Creamos el contexto global del tema
export const ThemeContext = createContext();

// Hook personalizado para consumir el contexto fácilmente
export function useTheme() {
  return useContext(ThemeContext);
}

// Proveedor que envuelve toda la app
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
