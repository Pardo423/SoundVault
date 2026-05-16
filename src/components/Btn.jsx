import { useTheme } from "../context/ThemeContext";

// Componente Btn — usa children, spread operator (...rest) y callbacks
function Btn({ children, onClick, variant = "primary", ...rest }) {
  const { theme } = useTheme();

  const styles = {
    primary: {
      background: "linear-gradient(135deg, #7c3aed, #be123c)",
      color: "#fff",
      border: "none",
    },
    ghost: {
      background: "transparent",
      color: theme === "dark" ? "#e2e8f0" : "#1e293b",
      border: `1px solid ${theme === "dark" ? "#334155" : "#cbd5e1"}`,
    },
    danger: {
      background: "#be123c22",
      color: "#be123c",
      border: "1px solid #be123c44",
    },
  };

  return (
    <button
      onClick={onClick}
      {...rest}
      style={{
        ...styles[variant],
        padding: "8px 18px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: 600,
        cursor: "pointer",
        transition: "opacity .2s, transform .15s",
        fontFamily: "inherit",
        ...rest.style,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}

export default Btn;
