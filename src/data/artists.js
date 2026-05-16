const INITIAL_ARTISTS = [
  {
    id: 1,
    name: "Tame Impala",
    genre: "Psychedelic Rock",
    country: "Australia",
    emoji: "🌀",
    color: "#7c3aed",
    description:
      "Kevin Parker's one-man psychedelic project. Known for dreamy synths, lush production and introspective lyrics.",
    albums: ["Innerspeaker", "Lonerism", "Currents", "The Slow Rush"],
    founded: 2007,
  },
  {
    id: 2,
    name: "Billie Eilish",
    genre: "Alt Pop",
    country: "USA",
    emoji: "🖤",
    color: "#16a34a",
    description:
      "Gen-Z icon who redefined pop music with whisper vocals, dark aesthetics and bedroom-produced hits.",
    albums: ["When We All Fall Asleep", "Happier Than Ever", "Hit Me Hard and Soft"],
    founded: 2015,
  },
  {
    id: 3,
    name: "Kendrick Lamar",
    genre: "Hip-Hop",
    country: "USA",
    emoji: "🎤",
    color: "#b45309",
    description:
      "Pulitzer Prize-winning rapper from Compton. Storytelling, social commentary and technical lyricism at its peak.",
    albums: ["good kid, m.A.A.d city", "To Pimp a Butterfly", "DAMN.", "Mr. Morale"],
    founded: 2003,
  },
  {
    id: 4,
    name: "FKA Twigs",
    genre: "Art Pop / R&B",
    country: "UK",
    emoji: "🌹",
    color: "#be123c",
    description:
      "Avant-garde artist merging R&B, electronic and visual art. Every project is a multimedia universe.",
    albums: ["LP1", "M3LL155X", "Magdalene", "CAPRISONGS"],
    founded: 2012,
  },
  {
    id: 5,
    name: "Radiohead",
    genre: "Art Rock",
    country: "UK",
    emoji: "📡",
    color: "#0369a1",
    description:
      "Legendary Oxford band that reinvented rock across decades. OK Computer changed music forever.",
    albums: ["The Bends", "OK Computer", "Kid A", "In Rainbows", "A Moon Shaped Pool"],
    founded: 1985,
  },
  {
    id: 6,
    name: "Bad Bunny",
    genre: "Reggaeton / Latin Trap",
    country: "Puerto Rico",
    emoji: "🐰",
    color: "#eab308",
    description:
      "El Conejo Malo broke every streaming record and brought Latin music to the global mainstream.",
    albums: ["X 100pre", "YHLQMDLG", "El Último Tour del Mundo", "Un Verano Sin Ti"],
    founded: 2016,
  },
  {
    id: 7,
    name: "Lana Del Rey",
    genre: "Dream Pop",
    country: "USA",
    emoji: "🌙",
    color: "#7e22ce",
    description:
      "Cinematic Americana and tragic romanticism. Her music feels like a nostalgic film you've never seen.",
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
    country: "USA",
    emoji: "🌺",
    color: "#ea580c",
    description:
      "Creative visionary who reinvented himself album by album. From shock rap to lush jazz-infused soul.",
    albums: ["Goblin", "Wolf", "Flower Boy", "Igor", "Call Me If You Get Lost"],
    founded: 2007,
  },
];

export const GENRES = ["All", ...new Set(INITIAL_ARTISTS.map((a) => a.genre))];

export default INITIAL_ARTISTS;
