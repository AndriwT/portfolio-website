const S = "/lyrenal/sprites";
const SHOTS = "/lyrenal/shots";

export const frames = (name, count) =>
  Array.from({ length: count }, (_, i) => `${S}/${name}/${i}.png`);

export const sprite = (name) => `${S}/${name}.png`;
export const shot = (name, ext = "jpg") => `${SHOTS}/${name}.${ext}`;

export const stats = [
  { value: "1", label: "developer" },
  { value: "62", label: "save points (commits)" },
  { value: "8", label: "professions" },
  { value: "10 min", label: "per in-game day" },
  { value: "8", label: "chambers in the newest dungeon" },
];

export const loop = [
  {
    step: "Wander",
    text: "A world that restarted itself. Cliffs, rivers, ruins and a lot of wolves.",
    img: frames("player-walk", 4),
    size: 76,
  },
  {
    step: "Find",
    text: "Its people were scattered. Each one has a voice, a trade and a reason to be out here.",
    img: frames("gronak-idle", 4),
    size: 76,
  },
  {
    step: "Recruit",
    text: "Talk them round and they follow you. A party of four is enough to start over.",
    img: frames("spor-idle", 4),
    size: 60,
  },
  {
    step: "Settle",
    text: "Light a campfire, pitch the camp tent on it, and a village is born.",
    img: frames("campfire", 7),
    size: 48,
  },
  {
    step: "Grow",
    text: "Leave, let the days pass, come back to gold, gossip and new buildings.",
    still: sprite("forge_lvl4"),
    size: 128,
  },
];

export const cast = [
  {
    name: "The Adventurer",
    role: "You",
    blurb: "Chops, mines, swims, swings a sword and carries a lantern after dark.",
    size: 76,
    anims: {
      walk: frames("player-walk", 4),
      sword: frames("player-sword", 7),
      swim: frames("player-swim", 6),
    },
  },
  {
    name: "Gronak",
    role: "Blacksmith",
    blurb: "First of the founding four. Gruff, practical, will build you a forge.",
    size: 76,
    anims: { idle: frames("gronak-idle", 4) },
  },
  {
    name: "Spor",
    role: "Mycorian",
    blurb: "The Mycorians are mushroom folk who wear their own caps as clothes.",
    size: 60,
    anims: { idle: frames("spor-idle", 4) },
  },
  {
    name: "Wolf",
    role: "10 HP · bites for 5",
    blurb: "Hunts in packs. Champions lead them, and beating one starts an arena.",
    size: 92,
    anims: { walk: frames("wolf-walk", 4) },
  },
  {
    name: "Armored Skeleton",
    role: "20 HP · hits for 10",
    blurb: "Twice the wolf, in every way. Guards the deeper rooms.",
    size: 54,
    anims: { walk: frames("skeleton-walk", 6), rise: frames("skeleton-rise", 9) },
  },
  {
    name: "Necromancer Willinham",
    role: "Boss · 220 HP",
    blurb:
      "Throws fireballs you can swat back, raises the dead at every quarter of his health, and curses you on the way out.",
    size: 64,
    boss: true,
    anims: {
      idle: frames("willinham-idle", 4),
      cast: frames("willinham-cast", 6),
      dissolve: frames("willinham-dissolve", 9),
    },
  },
];

export const dayNight = [
  { id: "day", label: "Midday", img: shot("day") },
  { id: "sunset", label: "Sunset", img: shot("sunset") },
  { id: "dusk", label: "Dusk", img: shot("dusk") },
  { id: "night", label: "Night", img: shot("night") },
];

export const chambers = [
  { name: "Entry Gallery", text: "Where you come in. Remember the iron gate in the east wall." },
  { name: "Wolf Den", text: "Three wolves and a cache chest they are not going to share." },
  { name: "Spike Run", text: "Six rows of floor spikes rolling in a wave. Learn the rhythm." },
  {
    name: "Hall of the Hunt",
    text: "Four creature plates and a verse on a scroll. Step them in the right order.",
  },
  { name: "Gauntlet", text: "These spikes don't keep time. They fire when you step on them." },
  { name: "Vault", text: "Three armored skeletons. The gate stays shut until they're all down." },
  { name: "Reliquary", text: "The Huntmaster's chest: 250 gold, iron ingots, potions, and a book." },
  {
    name: "Bone Road",
    text: "The long way back, with a journal page and a lever that opens a shortcut home.",
  },
];

export const plates = [
  { id: "eagle", label: "Eagle" },
  { id: "sword", label: "Sword" },
  { id: "deer", label: "Deer" },
  { id: "bow", label: "Bow" },
];
export const plateOrder = ["deer", "eagle", "bow", "sword"];

export const forgeLevels = [1, 2, 3, 4].map((n) => sprite(`forge_lvl${n}`));

export const shelf = [
  { img: "aura_crystal", label: "Aura Crystal" },
  { img: "barrow_chest_closed", label: "Huntmaster's chest" },
  { img: "dungeon_gold_coins", label: "Gold coins" },
  { img: "dungeon_lever", label: "Lever" },
  { img: "dungeon_wall_torch", label: "Wall torch (unlit)" },
  { img: "dungeon_hanging_lantern", label: "Lantern" },
  { img: "dungeon_iron_key", label: "Iron key" },
  { img: "dungeon_wolf_shield", label: "Wolf shield" },
  { img: "dungeon_skull_bones_pile", label: "Bones" },
  { img: "dungeon_mushrooms", label: "Mushrooms" },
  { img: "forbidden_book", label: "Forbidden book" },
  { img: "scroll", label: "The Huntmaster's Verse" },
  { img: "camp_building_kit", label: "Camp kit" },
  { img: "hay", label: "Hay" },
  { img: "sunflower", label: "Sunflower" },
  { img: "foxglove", label: "Foxglove" },
  { img: "red_rose", label: "Rose" },
  { img: "deathbell", label: "Deathbell" },
];

export const bigShelf = [
  { img: "village_tent", label: "Camp tent" },
  { img: "sawmill_lvl4", label: "Sawmill" },
  { img: "apothecary_lvl4", label: "Apothecary" },
  { img: "watchtower_lvl4", label: "Watchtower" },
  { img: "church_lvl4", label: "Church" },
  { img: "abandoned_inn", label: "Abandoned inn" },
  { img: "rocky_cave", label: "Rocky cave" },
  { img: "ruin_statue", label: "Ruined statue" },
];

export const gallery = [
  { img: shot("village"), caption: "A village with a few buildings up and the campfire still going." },
  { img: shot("willinham-cave"), caption: "Willinham's Cave: torches, creature plates and something red." },
  { img: shot("barrow-den"), caption: "Huntmaster's Barrow: the Wolf Den, the Entry Gallery and the shortcut lever." },
  { img: shot("barrow-vault"), caption: "The Vault and, behind the gate, the Reliquary." },
  { img: shot("journal"), caption: "The quest journal, open on a starry night." },
  { img: shot("night"), caption: "Night: your lantern is the only light for a while." },
];

/* Newest first. Written for players, not for the codebase. */
export const devlog = [
  {
    date: "2026-12-05",
    title: "Huntmaster's Barrow opens",
    tag: "dungeon",
    items: [
      "The rocky cave east of Willinham's Cave now leads into Huntmaster's Barrow, an eight-chamber dungeon with timed spikes, step-triggered spikes, a creature-plate puzzle, a kill gate, a treasure chest and a shortcut lever.",
      "Scattered gold coins in dungeons can now be picked up: walk over them for 3 to 18 gold.",
      "Everything you open, pull, solve or kill in the barrow stays that way after you save and load.",
      "A day is now 10 minutes: 7 of daylight and 3 of night.",
      "Willinham's uppercut is gentler, but you can't interrupt the wind-up anymore. His skeletons now fade in before they rise.",
      "The Aura Crystal is picked up with F instead of grabbed as you walk past.",
      "Wolves, skeletons and villagers now steer around trees and bushes instead of walking into them.",
    ],
  },
  {
    date: "2026-12-04",
    title: "The Necromancer and his curse",
    tag: "boss",
    items: [
      "Necromancer Willinham waits in his cave: 220 HP, fireballs you can knock back with your sword, an uppercut that sends you flying, and skeletons raised at 75, 50 and 25 percent health.",
      "Killing him lays a curse on you. Ulric the priest knows what to do about it.",
      "New quest, \"The soul of a Hero\": eight steps from a dusty note to the crystal at the end.",
    ],
  },
  {
    date: "2026-12-01",
    title: "A main menu, and death that stings",
    tag: "systems",
    items: [
      "Lyrenal has a main menu.",
      "Saves now remember dungeons and anything you dropped on the ground.",
      "Dying no longer restarts the world. You get back up and lose 10% of your gold.",
    ],
  },
  {
    date: "2026-11-30",
    title: "Real nights",
    tag: "look",
    items: [
      "The day/night cycle got a full colour grade: warm afternoons, orange sunsets and properly blue nights.",
      "You carry a lantern after dark, and torches, campfires, candles and forges actually glow.",
      "Props cast soft, dithered pixel shadows.",
    ],
  },
  {
    date: "2026-11-29",
    title: "Combat overhaul",
    tag: "combat",
    items: [
      "Stamina, dodges, hit-stop and screen shake.",
      "Arenas: beat a pack leader, or fight anything at night, and the world closes in around you while echoes of your enemy join the fight.",
      "Enemy spawners keep the wilds busy.",
      "The village newspaper was redesigned, cutting foliage feels better, and the game got a big sound pass.",
      "Crafting stations at the forge now work with the mouse.",
    ],
  },
  {
    date: "2026-11-28",
    title: "You can save now",
    tag: "systems",
    items: [
      "A save system with a book-style save menu.",
      "A new medieval UI font, Lyrenal Grenze.",
      "The journal's village pages were redesigned.",
    ],
  },
  {
    date: "2026-10-31",
    title: "Dungeon traps and puzzles",
    tag: "dungeon",
    items: ["The first floor gates, pressure plates and traps went into the dungeons."],
  },
  {
    date: "2026-10-17",
    title: "Fast travel",
    tag: "world",
    items: ["Travel between villages you've founded.", "A help menu for when you forget the keys."],
  },
  {
    date: "2026-10-11",
    title: "Breakable crates",
    tag: "world",
    items: ["Crates can be smashed open.", "More tutorial hints for new players."],
  },
  {
    date: "2026-08-29",
    title: "The Mycorians",
    tag: "people",
    items: ["A second people joins the world: the mushroom-bodied Mycorians, with their own dialogue."],
  },
  {
    date: "2026-08-26",
    title: "Ruins and dungeons",
    tag: "world",
    items: ["Abandoned buildings appear in the wild, and the first dungeons start to take shape."],
  },
  {
    date: "2026-08-16",
    title: "Quests",
    tag: "systems",
    items: ["The first three quests.", "Pause menu and a controls screen."],
  },
  {
    date: "2026-08-12",
    title: "People with something to say",
    tag: "people",
    items: [
      "Branching conversations: NPCs remember where you left off and you choose what to say back.",
      "Gronak the blacksmith gets his full set of dialogue.",
    ],
  },
  {
    date: "2026-08-04",
    title: "Cliffs with layers",
    tag: "world",
    items: ["Multi-level terrain with rocky cliffs and ramps between the levels."],
  },
  {
    date: "2026-07-31",
    title: "Farming and doves",
    tag: "world",
    items: ["Farm plots you can plant and harvest.", "Doves peck around the fields."],
  },
  {
    date: "2026-07-29",
    title: "New neighbours",
    tag: "people",
    items: ["Frella, Minna and Lendar join the cast."],
  },
  {
    date: "2026-07-24",
    title: "Rivers and furniture",
    tag: "world",
    items: [
      "Rivers flow and water ripples around you.",
      "The sawmill crafts planks, barrels and furniture you can place in the world.",
    ],
  },
  {
    date: "2026-07-21",
    title: "A minimap",
    tag: "systems",
    items: ["A round minimap in a hand-drawn frame."],
  },
  {
    date: "2026-07-17",
    title: "Swimming and a bigger cast",
    tag: "people",
    items: ["You can swim.", "Four new villagers, each with a building of their own to unlock."],
  },
  {
    date: "2026-07-10",
    title: "First playable",
    tag: "milestone",
    items: [
      "Chop trees, mine iron, smelt it in the furnace, forge it at the anvil, fight, level up.",
    ],
  },
  {
    date: "2026-07-05",
    title: "Wolves",
    tag: "combat",
    items: ["The first enemy. You can take hits now, and you can die."],
  },
  {
    date: "2026-06-29",
    title: "Day one",
    tag: "milestone",
    items: ["A square on a green field, walking around."],
  },
];
