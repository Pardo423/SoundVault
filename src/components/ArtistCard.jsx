import { useTheme } from "../context/ThemeContext";
import Badge from "./Badge";
import Btn from "./Btn";

// ArtistCard — componente reutilizable con props y callbacks
// onSelect y onDelete son funciones que vienen del padre (callbacks)
function ArtistCard({ artist, onSelect, onDelete, isUserAdded }) {
  const { theme } = useTheme();

  const bg = theme === "dark" ? "#1e293b" : "#fff";
  const border = theme === "dark" ? "#334155" : "#e2e8f0";
  const titleColor = theme === "dark" ? "#f1f5f9" : "#0f172a";
  const descColor = theme === "dark" ? "#94a3b8" : "#64748b";

  const handleCardClick = () => onSelect(artist);

  const handleDeleteClick = (e) => {
    e.stopPropagation(); // evita que el click suba a la tarjeta
    onDelete(artist.id);
  };

  const handleDetailClick = (e) => {
    e.stopPropagation();
    onSelect(artist);
  };

  return (
    <div
      onClick={handleCardClick}
      className="artist-card"
      style={{
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: "16px",
        padding: "20px",
        cursor: "pointer",
        transition: "transform .2s, box-shadow .2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Barra de color superior */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, ${artist.color}, transparent)`,
        }}
      />

      {/* Encabezado con emoji y badge */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: "36px", lineHeight: 1 }}>{artist.emoji}</span>
        <Badge color={artist.color}>{artist.genre}</Badge>
      </div>

      {/* Nombre */}
      <h3
        style={{
          margin: "12px 0 4px",
          fontSize: "18px",
          fontWeight: 800,
          color: titleColor,
          fontFamily: "'Playfair Display', Georgia, serif",
        }}
      >
        {artist.name}
      </h3>

      {/* País y año */}
      <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8" }}>
        🌍 {artist.country} · desde {artist.founded}
      </p>

      {/* Descripción con recorte */}
      <p
        style={{
          margin: "10px 0 14px",
          fontSize: "13px",
          color: descColor,
          lineHeight: 1.5,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {artist.description}
      </p>

      {/* Acciones */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <Btn variant="ghost" onClick={handleDetailClick} style={{ fontSize: "12px", padding: "5px 12px" }}>
          Ver más →
        </Btn>

        {/* Solo muestra eliminar si el usuario lo agregó */}
        {isUserAdded && (
          <Btn variant="danger" onClick={handleDeleteClick} style={{ fontSize: "12px", padding: "5px 12px" }}>
            ✕ Eliminar
          </Btn>
        )}
      </div>
    </div>
  );
}

export default ArtistCard;
