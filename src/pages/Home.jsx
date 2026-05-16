import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import INITIAL_ARTISTS, { GENRES } from "../data/artists";
import ArtistCard from "../components/ArtistCard";
import AddArtistForm from "../components/AddArtistForm";
import Btn from "../components/Btn";

// Página principal — demuestra useState, useEffect, callbacks, filtros y formulario
function Home({ onSelectArtist }) {
  const { theme, toggleTheme } = useTheme();

  // ── useState ──────────────────────────────────────────
  const [artists, setArtists]       = useState(INITIAL_ARTISTS);
  const [search, setSearch]         = useState("");
  const [activeGenre, setActiveGenre] = useState("Todos");
  const [isLoading, setIsLoading]   = useState(true);
  const [showForm, setShowForm]     = useState(false);

  // ── useEffect — simula carga de datos (montaje) ───────
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    // Limpieza: cancela el timer si el componente se desmonta antes
    return () => clearTimeout(timer);
  }, []); // [] = solo se ejecuta al montar

  // ── useEffect — actualiza el título según cantidad ────
  useEffect(() => {
    document.title = `🎵 SoundVault · ${artists.length} artistas`;
  }, [artists.length]); // se ejecuta cada vez que cambia artists.length

  // ── Filtrado reactivo ─────────────────────────────────
  const filteredArtists = artists.filter((artist) => {
    const matchSearch =
      artist.name.toLowerCase().includes(search.toLowerCase()) ||
      artist.genre.toLowerCase().includes(search.toLowerCase()) ||
      artist.country.toLowerCase().includes(search.toLowerCase());
    const matchGenre = activeGenre === "Todos" || artist.genre === activeGenre;
    return matchSearch && matchGenre;
  });

  // ── Callbacks ─────────────────────────────────────────
  // Recibe el nuevo artista desde el componente hijo (AddArtistForm)
  const handleAddArtist = (newArtist) => {
    setArtists((prev) => [newArtist, ...prev]);
  };

  // Elimina un artista por id
  const handleDeleteArtist = (id) => {
    setArtists((prev) => prev.filter((a) => a.id !== id));
  };

  // Limpia los filtros activos
  const handleClearFilters = () => {
    setSearch("");
    setActiveGenre("Todos");
  };

  // ── Estilos dinámicos por tema ────────────────────────
  const bg      = theme === "dark" ? "#0f172a" : "#f1f5f9";
  const text    = theme === "dark" ? "#f1f5f9" : "#0f172a";
  const subtext = theme === "dark" ? "#94a3b8" : "#64748b";
  const border  = theme === "dark" ? "#1e293b" : "#e2e8f0";
  const inputBg = theme === "dark" ? "#1e293b" : "#fff";
  const chipBg  = theme === "dark" ? "#1e293b" : "#e2e8f0";

  return (
    <div style={{ background: bg, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Header ─────────────────────────────────── */}
      <header
        style={{
          background: theme === "dark" ? "#0f172acc" : "#ffffffcc",
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${border}`,
          position: "sticky",
          top: 0,
          zIndex: 100,
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: 900,
              fontFamily: "'Playfair Display', Georgia, serif",
              background: "linear-gradient(135deg, #7c3aed, #be123c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            🎵 SoundVault
          </h1>
          <p style={{ margin: 0, fontSize: "11px", color: subtext }}>
            {artists.length} artistas en el catálogo
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          {/* Toggle tema — llama a toggleTheme del contexto */}
          <Btn variant="ghost" onClick={toggleTheme} style={{ fontSize: "18px", padding: "6px 12px" }}>
            {theme === "dark" ? "☀️" : "🌙"}
          </Btn>
          <Btn onClick={() => setShowForm(true)}>+ Agregar</Btn>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────── */}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px" }}>

        {/* Buscador */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Busca artistas, géneros o países..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "14px 20px",
              borderRadius: "14px",
              border: `1px solid ${border}`,
              background: inputBg,
              color: text,
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "inherit",
              boxShadow: "0 4px 20px rgba(0,0,0,.06)",
            }}
          />
        </div>

        {/* Filtros por género */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              style={{
                padding: "6px 16px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "inherit",
                transition: "all .2s",
                background: activeGenre === genre
                  ? "linear-gradient(135deg, #7c3aed, #be123c)"
                  : chipBg,
                color: activeGenre === genre ? "#fff" : subtext,
              }}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* ── Estados condicionales ── */}

        {/* Cargando */}
        {isLoading && (
          <div style={{ textAlign: "center", padding: "80px 0", color: subtext }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎵</div>
            <p style={{ fontSize: "16px" }}>Cargando catálogo...</p>
          </div>
        )}

        {/* Sin resultados */}
        {!isLoading && filteredArtists.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: subtext }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>😶</div>
            <p style={{ fontSize: "16px" }}>
              No se encontraron artistas{search ? ` con "${search}"` : ""}
            </p>
            <Btn variant="ghost" onClick={handleClearFilters}>
              Limpiar filtros
            </Btn>
          </div>
        )}

        {/* Grid de artistas */}
        {!isLoading && filteredArtists.length > 0 && (
          <>
            <p style={{ color: subtext, fontSize: "13px", marginBottom: "16px" }}>
              Mostrando {filteredArtists.length} de {artists.length} artistas
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "20px",
              }}
            >
              {filteredArtists.map((artist) => (
                // Spread operator — pasamos el objeto artista completo
                <ArtistCard
                  key={artist.id}
                  artist={artist}
                  onSelect={onSelectArtist}
                  onDelete={handleDeleteArtist}
                  isUserAdded={!!artist.isUserAdded}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Modal formulario — se muestra condicionalmente */}
      {showForm && (
        <AddArtistForm
          onAdd={handleAddArtist}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Home;
