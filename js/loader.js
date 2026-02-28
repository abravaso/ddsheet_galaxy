// ════════════════════════════════════════════════════
//   LOADER — laadt JSON-data en start de app
// ════════════════════════════════════════════════════

// Globale data die geladen wordt uit JSON
let SPELLS_DATA = [];
let CLASSES_DATA = {};
let CONFIG_DATA = {};

async function loadGameData() {
  // Data is inline beschikbaar via gamedata.js — geen fetch() nodig, werkt via file://
  SPELLS_DATA  = typeof SPELLS_JSON  !== 'undefined' ? SPELLS_JSON  : [];
  CLASSES_DATA = typeof CLASSES_JSON !== 'undefined' ? CLASSES_JSON : buildClassesDataFromHardcoded();
  CONFIG_DATA  = typeof CONFIG_JSON  !== 'undefined' ? CONFIG_JSON  : {};
  console.log(`✅ Data geladen: ${SPELLS_DATA.length} spells, ${Object.keys(CLASSES_DATA).length} klassen`);
}

// Fallback: bouw CLASSES_DATA uit de bestaande hardcoded constanten
function buildClassesDataFromHardcoded() {
  const spellAbilities = {
    Bard:'CHA', Cleric:'WIS', Druid:'WIS', Paladin:'CHA',
    Ranger:'WIS', Sorcerer:'CHA', Warlock:'CHA', Wizard:'INT'
  };
  const hitDice = {
    Barbarian:'d12', Bard:'d8', Cleric:'d8', Druid:'d8', Fighter:'d10',
    Monk:'d8', Paladin:'d10', Ranger:'d10', Rogue:'d8',
    Sorcerer:'d6', Warlock:'d8', Wizard:'d6'
  };
  const casterTypes = {
    Bard:'full', Cleric:'full', Druid:'full', Sorcerer:'full', Wizard:'full',
    Paladin:'half', Ranger:'half', Warlock:'pact'
  };

  const result = {};
  CLASSES_2024.forEach(cls => {
    result[cls] = {
      hitDie: hitDice[cls] || 'd8',
      spellcasting: spellAbilities[cls]
        ? { type: casterTypes[cls] || 'full', ability: spellAbilities[cls] }
        : null,
      subclasses: SUBCLASSES_2024[cls] || []
    };
  });
  return result;
}

// ─── Spell zoekfunctie ───────────────────────────────
function getSpellsForClass(className, level = null) {
  let spells = SPELLS_DATA.filter(s => s.classes && s.classes.includes(className));
  if (level !== null) spells = spells.filter(s => s.level === level);
  return spells;
}

function searchSpells(query) {
  const q = query.toLowerCase();
  return SPELLS_DATA.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.school.toLowerCase().includes(q) ||
    (s.desc && s.desc.toLowerCase().includes(q))
  );
}

function getSpellByName(name) {
  return SPELLS_DATA.find(s => s.name.toLowerCase() === name.toLowerCase());
}

// ─── Klasse hulpfuncties ────────────────────────────
function getClassData(className) {
  return CLASSES_DATA[className] || null;
}

function getSpellcastingAbility(className) {
  const data = getClassData(className);
  return data?.spellcasting?.ability || null;
}

function getHitDie(className) {
  const data = getClassData(className);
  return data?.hitDie || '1d8';
}

// ─── Config hulpfuncties ─────────────────────────────
function getEnabledClasses() {
  const enabled = CONFIG_DATA.enabledClasses || [];
  if (enabled.length === 0) return CLASSES_2024; // lege array = alles
  return CLASSES_2024.filter(c => enabled.includes(c));
}

function getEnabledSpecies() {
  const enabled = CONFIG_DATA.enabledSpecies || [];
  if (enabled.length === 0) return SPECIES_2024;
  return SPECIES_2024.filter(s => enabled.includes(s));
}

function getEnabledBackgrounds() {
  const enabled = CONFIG_DATA.enabledBackgrounds || [];
  if (enabled.length === 0) return BACKGROUNDS_2024;
  return BACKGROUNDS_2024.filter(b => enabled.includes(b));
}
