import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Home from "./pages/Home";
import ArtistDetail from "./pages/ArtistDetail";

// Routing manual — simula navegación entre páginas con useState
// En un proyecto real usarías react-router-dom (BrowserRouter, Routes, Route)
function Router() {
  const [currentArtist, setCurrentArtist] = useState(null);

  // "Navega" al detalle del artista seleccionado
  const handleSelectArtist = (artist) => {
    setCurrentArtist(artist);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // "Regresa" a la página principal
  const handleBack = () => {
    setCurrentArtist(null);
  };

  // Decide qué página renderizar según el estado
  if (currentArtist) {
    return <ArtistDetail artist={currentArtist} onBack={handleBack} />;
  }

  return <Home onSelectArtist={handleSelectArtist} />;
}

// Componente raíz — envuelve todo con el proveedor de tema
function App() {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}

export default App;
