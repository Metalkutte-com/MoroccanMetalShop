export const GENRE_TREE = {
  "Black Metal": [
    "Atmospheric Black Metal", "Melodic Black Metal", "Symphonic Black Metal",
    "Raw Black Metal", "Post-Black Metal / Blackgaze", "Blackened Death Metal",
    "Black / Thrash Metal", "Black / Speed Metal", "Pagan / Folk Black Metal",
    "Depressive / Suicidal Black Metal", "Industrial / Avant-Garde Black Metal",
    "Black / Doom Metal", "Norwegian / Swedish Black Metal",
    "Black 'n' Roll", "War Metal / Bestial Black Metal"
  ],
  "Death Metal & Grindcore": [
    "Old School Death Metal", "Melodic Death Metal", "Technical Death Metal",
    "Brutal / Slamming Death Metal", "Progressive Death Metal", "Death / Doom Metal",
    "Death / Thrash Metal", "Blackened Death Metal", "Symphonic Death Metal",
    "Grindcore / Deathgrind / Goregrind", "Deathcore"
  ],
  "Thrash & Speed Metal": [
    "Thrash Metal", "Old School Thrash Metal", "Technical / Progressive Thrash Metal",
    "Melodic Thrash Metal", "Speed Metal", "Crossover Thrash", "Groove Thrash Metal"
  ],
  "Heavy, Power & Symphonic Metal": [
    "Heavy Metal", "NWOBHM", "Power Metal", "Melodic Power Metal",
    "Symphonic Metal", "Epic Heavy / Power Metal", "Progressive Power Metal",
    "Pirate / Fantasy Metal", "Oriental Metal"
  ],
  "Doom, Stoner & Sludge": [
    "Doom Metal", "Traditional / Epic Doom Metal", "Funeral Doom Metal",
    "Gothic Doom Metal", "Stoner Metal / Stoner Rock", "Desert Rock / Psychedelic Stoner",
    "Sludge Metal", "Drone Metal"
  ],
  "Modern Metal & Metalcore": [
    "Metalcore", "Melodic Metalcore", "Progressive Metalcore / Djent",
    "Groove Metal", "Nu Metal / Alternative Metal", "Modern Metal", "Mathcore"
  ],
  "Progressive Rock & Prog Metal": [
    "Progressive Metal", "Progressive Rock", "Atmospheric Progressive Metal",
    "Psychedelic / Space Rock", "Art Rock / Krautrock"
  ],
  "Post-Metal & Post-Rock": [
    "Post-Metal", "Post-Rock", "Atmospheric Post-Metal",
    "Shoegaze / Heavy Shoegaze", "Post-Hardcore"
  ],
  "Pagan, Folk & Viking Metal": [
    "Viking Metal", "Pagan Metal", "Folk Metal", "Celtic Metal",
    "Medieval Folk / Dark Folk", "Neofolk"
  ],
  "Hardcore & Punk": [
    "Hardcore", "Punk Rock", "Crust Punk / D-Beat", "Metalpunk / Blackened Crust",
    "Beatdown Hardcore", "Horror Punk / Psychobilly", "Post-Punk", "Pop Punk / Skate Punk"
  ],
  "Gothic, Industrial & Dark Ambient": [
    "Gothic Metal", "Gothic Rock / Deathrock", "Industrial Metal",
    "Neue Deutsche Härte (NDH)", "Darkwave / Coldwave / EBM",
    "Dungeon Synth", "Dark Ambient / Neoclassical", "Synthwave / Dark Synth"
  ],
  "Rock, Hard Rock & Classic Rock": [
    "Hard Rock", "Classic Rock", "Glam Rock / Sleaze Rock", "AOR / Melodic Rock",
    "Grunge / Alternative Rock", "Southern Rock / Blues Rock", "Garage Rock / Rock 'n' Roll"
  ]
};

export const MAIN_GENRES = Object.keys(GENRE_TREE);

export const SUBGENRE_OPTIONS = Object.entries(GENRE_TREE).flatMap(([genre, subs]) =>
  subs.map((sub) => ({ value: sub, tab: genre }))
);
