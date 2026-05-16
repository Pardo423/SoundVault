import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import Btn from "./Btn";

const COLORS = ["#7c3aed", "#be123c", "#0369a1", "#16a34a", "#b45309", "#ea580c"];
const EMOJIS = ["🎸", "🎹", "🎺", "🥁", "🎻", "🎷", "🎙️", "🌟"];

// Formulario controlado — cada campo está conectado a un estado con useState
function AddArtistForm({ onAdd, onClose }) {
  const { theme } = useTheme();

  // Estado del formulario — un objeto con todos los campos
  const [form, setForm] = useState({
    name: "",
    genre: "",
    country: "",
    description: "",
    founded: "",
  });

  // Estado de errores de validación
  const [errors, setErrors] = useState({});

  // Manejador genérico — actualiza el campo que cambió
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Limpia el error del campo al escribir
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validación antes de enviar
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!form.genre.trim()) newErrors.genre = "El género es obligatorio";
    if (!form.country.trim()) newErrors.country = "El país es obligatorio";
    if (!form.description.trim()) newErrors.description = "Escribe una descripción";
    return newErrors;
  };

  // Callback hacia el padre — sube el nuevo artista
  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newArtist = {
      ...form,
      id: Date.now(),
      founded: form.founded || new Date().getFullYear(),
      albums: [],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      isUserAdded: true,
    };

    onAdd(newArtist); // callback al padre (Home)
    onClose();
  };

  const inputStyle = (field) => ({
    width: "100%",
    padding: "10px 14px",
    borderRadius: "10px",
    border: `1px solid ${errors[field] ? "#be123c" : theme === "dark" ? "#334155" : "#e2e8f0"}`,
    background: theme === "dark" ? "#0f172a" : "#f8fafc",
    color: theme === "dark" ? "#f1f5f9" : "#0f172a",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  });

  const labelStyle = {
    display: "block",
    marginBottom: "6px",
    fontSize: "12px",
    fontWeight: 700,
    color: theme === "dark" ? "#94a3b8" : "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  const fields = [
    { field: "name",    label: "Nombre del artista", placeholder: "Ej: Arctic Monkeys", type: "text" },
    { field: "genre",   label: "Género musical",      placeholder: "Ej: Indie Rock",     type: "text" },
    { field: "country", label: "País de origen",      placeholder: "Ej: UK",             type: "text" },
    { field: "founded", label: "Año de inicio (opcional)", placeholder: "Ej: 2002",       type: "number" },
  ];

  return (
    // Overlay oscuro — clic fuera cierra el modal
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        padding: "16px",
      }}
    >
      {/* Contenido del modal — stopPropagation evita que cierre al hacer clic adentro */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: theme === "dark" ? "#1e293b" : "#fff",
          borderRadius: "20px",
          padding: "32px",
          width: "100%",
          maxWidth: "480px",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <h2
          style={{
            margin: "0 0 24px",
            fontFamily: "'Playfair Display', Georgia, serif",
            color: theme === "dark" ? "#f1f5f9" : "#0f172a",
          }}
        >
          ➕ Agregar Artista
        </h2>

        {/* Campos del formulario */}
        {fields.map(({ field, label, placeholder, type }) => (
          <div key={field} style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>{label}</label>
            <input
              type={type}
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={placeholder}
              style={inputStyle(field)}
            />
            {errors[field] && (
              <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#be123c" }}>
                {errors[field]}
              </p>
            )}
          </div>
        ))}

        {/* Textarea descripción */}
        <div style={{ marginBottom: "24px" }}>
          <label style={labelStyle}>Descripción</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe al artista..."
            rows={3}
            style={{ ...inputStyle("description"), resize: "vertical" }}
          />
          {errors.description && (
            <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#be123c" }}>
              {errors.description}
            </p>
          )}
        </div>

        {/* Botones */}
        <div style={{ display: "flex", gap: "10px" }}>
          <Btn onClick={handleSubmit}>Agregar ✓</Btn>
          <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        </div>
      </div>
    </div>
  );
}

export default AddArtistForm;
