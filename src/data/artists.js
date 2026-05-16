const INITIAL_ARTISTS = [
  {
    id: 1,
    name: "Tame Impala",
    genre: "Rock Psicodélico",
    country: "Australia",
    emoji: "🌀",
    color: "#7c3aed",
    description:
      "Proyecto psicodélico de Kevin Parker. Conocido por sus sintetizadores soñadores, producción envolvente y letras introspectivas.",
    albums: ["Innerspeaker", "Lonerism", "Currents", "The Slow Rush"],
    founded: 2007,
  },
  {
    id: 2,
    name: "Billie Eilish",
    genre: "Pop Alternativo",
    country: "Estados Unidos",
    emoji: "🖤",
    color: "#16a34a",
    description:
      "Ícono de la Generación Z que redefinió el pop con voces suaves, estética oscura y éxitos producidos desde casa.",
    albums: ["When We All Fall Asleep", "Happier Than Ever", "Hit Me Hard and Soft"],
    founded: 2015,
  },
  {
    id: 3,
    name: "Kendrick Lamar",
    genre: "Hip-Hop",
    country: "Estados Unidos",
    emoji: "🎤",
    color: "#b45309",
    description:
      "Rapper ganador del Premio Pulitzer originario de Compton. Destaca por su narrativa, crítica social y técnica lírica.",
    albums: ["good kid, m.A.A.d city", "To Pimp a Butterfly", "DAMN.", "Mr. Morale"],
    founded: 2003,
  },
  {
    id: 4,
    name: "FKA Twigs",
    genre: "Art Pop / R&B",
    country: "Reino Unido",
    emoji: "🌹",
    color: "#be123c",
    description:
      "Artista vanguardista que mezcla R&B, música electrónica y arte visual. Cada proyecto es un universo multimedia.",
    albums: ["LP1", "M3LL155X", "Magdalene", "CAPRISONGS"],
    founded: 2012,
  },
  {
    id: 5,
    name: "Radiohead",
    genre: "Rock Alternativo",
    country: "Reino Unido",
    emoji: "📡",
    color: "#0369a1",
    description:
      "Legendaria banda de Oxford que reinventó el rock durante décadas. OK Computer cambió la música para siempre.",
    albums: ["The Bends", "OK Computer", "Kid A", "In Rainbows", "A Moon Shaped Pool"],
    founded: 1985,
  },
  {
    id: 6,
    name: "Bad Bunny",
    genre: "Reggaeton / Trap Latino",
    country: "Puerto Rico",
    emoji: "🐰",
    color: "#eab308",
    description:
      "El Conejo Malo rompió récords de streaming y llevó la música latina al escenario mundial.",
    albums: ["X 100pre", "YHLQMDLG", "El Último Tour del Mundo", "Un Verano Sin Ti"],
    founded: 2016,
  },
  {
    id: 7,
    name: "Lana Del Rey",
    genre: "Dream Pop",
    country: "Estados Unidos",
    emoji: "🌙",
    color: "#7e22ce",
    description:
      "Americana cinematográfica y romanticismo trágico. Su música se siente como una película nostálgica que nunca has visto.",
    albums: [
      "Born to Die",
      "Ultraviolence",
      "Norman Fucking Rockwell",
      "Did You Know That There's a Tunnel Under Ocean Blvd",
    ],
    founded: 2011,
  },
  {
    id: 8,
    name: "Tyler, the Creator",
    genre: "Neo Soul / Hip-Hop",
    country: "Estados Unidos",
    emoji: "🌺",
    color: "#ea580c",
    description:
      "Visionario creativo que se reinventó álbum tras álbum. Pasó del shock rap a un soul con influencias de jazz.",
    albums: ["Goblin", "Wolf", "Flower Boy", "Igor", "Call Me If You Get Lost"],
    founded: 2007,
  },
];

export const GENRES = ["Todos", ...new Set(INITIAL_ARTISTS.map((a) => a.genre))];

export default INITIAL_ARTISTS;