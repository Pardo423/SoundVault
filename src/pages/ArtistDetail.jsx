import { useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import Badge from "../components/Badge";
import Btn from "../components/Btn";

// Página de detalle — recibe el artista como prop desde App (routing)
// Demuestra: useEffect con limpieza (desmontaje), useContext, props
function ArtistDetail({ artist, onBack }) {
  const { theme } = useTheme();

  // useEffect — ciclo de vida: montaje y desmontaje
  // Al montar cambia el título de la pestaña, al desmontar lo restaura
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `🎵 ${artist.name} — SoundVault`;

    return () => {
      // Función de limpieza: se ejecuta al desmontar el componente
      document.title = previousTitle;
    };
  }, [artist.name]);

  const bg = theme === "dark" ? "#0f172a" : "#f8fafc";
  const cardBg = theme === "dark" ? "#1e293b" : "#fff";
  const descColor = theme === "dark" ? "#cbd5e1" : "#475569";
  const titleColor = theme === "dark" ? "#f1f5f9" : "#0f172a";

  return (
    <div style={{ background: bg, minHeight: "100vh", padding: "24px", fontFamily: "'DM Sans', sans-serif" }}>

      {/* Botón volver — callback hacia App para cambiar de "página" */}
      <Btn variant="ghost" onClick={onBack} style={{ marginBottom: "24px" }}>
        ← Volver al catálogo
      </Btn>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: cardBg,
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: `0 20px 60px ${artist.color}33`,
        }}
      >
        {/* Header con gradiente del color del artista */}
        <div
          style={{
            background: `linear-gradient(135deg, ${artist.color}cc, ${artist.color}44)`,
            padding: "48px 32px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "80px", marginBottom: "16px" }}>{artist.emoji}</div>
          <h1
            style={{
              margin: 0,
              fontSize: "40px",
              fontWeight: 900,
              color: "#fff",
              fontFamily: "'Playfair Display', Georgia, serif",
              textShadow: "0 2px 20px rgba(0,0,0,.4)",
            }}
          >
            {artist.name}
          </h1>
          <p style={{ color: "rgba(255,255,255,.8)", margin: "10px 0 0", fontSize: "14px" }}>
            🌍 {artist.country} &nbsp;·&nbsp; {artist.genre} &nbsp;·&nbsp; Desde {artist.founded}
          </p>
        </div>

        {/* Cuerpo de la tarjeta */}
        <div style={{ padding: "32px" }}>
          <p style={{ fontSize: "16px", lineHeight: 1.7, color: descColor, marginTop: 0 }}>
            {artist.description}
          </p>

          {/* Discografía — solo si tiene álbumes */}
          {artist.albums && artist.albums.length > 0 && (
            <>
              <h3
                style={{
                  color: titleColor,
                  marginBottom: "14px",
                  fontFamily: "'Playfair Display', Georgia, serif",
                }}
              >
                💿 Discografía
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {artist.albums.map((album) => (
                  <Badge key={album} color={artist.color}>
                    {album}
                  </Badge>
                ))}
              </div>
            </>
          )}

          {/* Si el usuario lo agregó y no tiene álbumes */}
          {artist.isUserAdded && artist.albums.length === 0 && (
            <p style={{ color: "#94a3b8", fontSize: "13px", fontStyle: "italic" }}>
              Este artista fue agregado por ti. ¡Edítalo para agregar álbumes!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ArtistDetail;
