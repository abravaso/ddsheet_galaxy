
// ════════════════════════════════════════════════════
//   STATE
// ════════════════════════════════════════════════════
var state = {
  charName: '', charClass: '', charSubclass: '', charSpecies: '',
  charBackground: '', charAlignment: '', charPlayer: '',
  level: 1, speed: '30 ft', hitDice: '1d8',
  hitDiceUsed: 0,
  hpCurrent: 8, hpMax: 8, tempHp: 0, ac: 10,
  abilities: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
  skillProf: {
    Athletics:'none', Acrobatics:'none', SleightOfHand:'none', Stealth:'none',
    Arcana:'none', History:'none', Investigation:'none', Nature:'none', Religion:'none',
    AnimalHandling:'none', Insight:'none', Medicine:'none', Perception:'none', Survival:'none',
    Deception:'none', Intimidation:'none', Performance:'none', Persuasion:'none'
  },
  savingThrowProf: { STR:false, DEX:false, CON:false, INT:false, WIS:false, CHA:false },
  conditions: {},
  arrows: 20, arrowsMax: 20, inspiration: 0,
  sneakUsed: false, masteryNick: false, masteryVex: false,
  weapons: [],
  inventory: [], // Each item: {name, qty, isAmmo, ammoMax, ammoModifier}
  packs: [],     // Each pack: {name, expanded}
  coins: { cp:0, sp:0, ep:0, gp:0, pp:0 },
  // Features - generic per type
  features: { class:[], subclass:[], species:[], feat:[], background:[] },
  // Proficiency fields
  profWeapons: '', profArmor: '',
  // Armor
  selectedArmor: '', shieldEquipped: false,
  // Spells
  spellAbility: 'none',
  spellSlots: {
    1:{max:0,used:0}, 2:{max:0,used:0}, 3:{max:0,used:0}, 4:{max:0,used:0},
    5:{max:0,used:0}, 6:{max:0,used:0}, 7:{max:0,used:0}, 8:{max:0,used:0}, 9:{max:0,used:0}
  },
  spells: [],
  concentrating: false, concentrationSpell: '',
  spellNotes: '',
  // Notes
  notesSession: '', notesCampaign: '', notesTodo: '',
  languages: '', personality: '', tools: '',
  chosenLanguages: [], // Talen gekozen tijdens character creation
  bgAbilityBonus: null, // { primary: 'STR', secondary: 'DEX' } of null voor vrije keuze
  // Settings
  theme: 'light', levelupChoices: {},
  showExhaustion: true,
  // Exhaustion tracker (2024 PHB)
  exhaustionLevel: 0,
  // Active Effects
  showActiveEffects: true,
  activeEffects: [],
  // Class resource tracker
  classResources: {},
  // Death saving throws
  deathSaves: { successes: 0, failures: 0 },
  // Actie-economie tracker
  actionEconomy: { action: false, bonusAction: false, reaction: false, movement: false },
  // Beginner-modus
  beginnerMode: false,
};

// ════════════════════════════════════════════════════
//   2024 PHB DATA
// ════════════════════════════════════════════════════
const CLASSES_2024 = ["Barbarian", "Bard", "Cleric", "Druid", "Fighter", "Monk", "Paladin", "Ranger", "Rogue", "Sorcerer", "Warlock", "Wizard"];
const SUBCLASSES_2024 = {
  'Barbarian': ["Path of the Berserker", "Path of the Wild Heart", "Path of the World Tree", "Path of the Zealot"],
  'Bard': ["College of Dance", "College of Glamour", "College of Lore", "College of Valor"],
  'Cleric': ["Life Domain", "Light Domain", "Trickery Domain", "War Domain"],
  'Druid': ["Circle of the Land", "Circle of the Moon", "Circle of the Sea", "Circle of the Stars"],
  'Fighter': ["Battle Master", "Champion", "Eldritch Knight", "Psi Warrior"],
  'Monk': ["Warrior of Mercy", "Warrior of Shadow", "Warrior of the Elements", "Warrior of the Open Hand"],
  'Paladin': ["Oath of Devotion", "Oath of Glory", "Oath of the Ancients", "Oath of Vengeance"],
  'Ranger': ["Beast Master", "Fey Wanderer", "Gloom Stalker", "Hunter"],
  'Rogue': ["Arcane Trickster", "Assassin", "Soulknife", "Thief"],
  'Sorcerer': ["Aberrant Sorcery", "Clockwork Sorcery", "Draconic Sorcery", "Wild Magic Sorcery"],
  'Warlock': ["Archfey Patron", "Celestial Patron", "Fiend Patron", "Great Old One Patron"],
  'Wizard': ["Abjurer", "Diviner", "Evoker", "Illusionist"],
};
const SPECIES_2024 = ["Aasimar", "Dragonborn", "Dwarf", "Elf", "Gnome", "Goliath", "Halfling", "Human", "Orc", "Tiefling"];
const BACKGROUNDS_2024 = ["Acolyte", "Artisan", "Charlatan", "Criminal", "Entertainer", "Farmer", "Guard", "Guide", "Hermit", "Merchant", "Noble", "Sage", "Sailor", "Scribe", "Soldier", "Wayfarer"];

// ════════════════════════════════════════════════════
//   SPECIES FEATURES (2024 PHB)
// ════════════════════════════════════════════════════
const SPECIES_FEATURES_2024 = {
  'Aasimar': [
    {name: 'Celestial Resistance', desc: 'Resistance tegen necrotic en radiant damage.', maxUses: 0},
    {name: 'Darkvision', desc: '60 ft darkvision (zie in dim light alsof bright light, in darkness alsof dim light, alleen grijstinten).', maxUses: 0},
    {name: 'Healing Hands', desc: 'Actie: raak creature aan om HP te herstellen gelijk aan je Proficiency Bonus. Long Rest om te herladen.', maxUses: 1, recharge: 'long'},
    {name: 'Light Bearer', desc: 'Je kent de Light cantrip. CHA is je spellcasting ability.', maxUses: 0}
  ],
  'Dragonborn': [
    {name: 'Draconic Ancestry', desc: 'Kies een draconic ancestry type (bepaalt breath weapon damage type en resistance).', maxUses: 0},
    {name: 'Breath Weapon', desc: 'Actie: 15 ft cone, DEX save (DC 8 + CON mod + Prof Bonus), 1d10 damage type van ancestry. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long'},
    {name: 'Damage Resistance', desc: 'Resistance tegen damage type van je draconic ancestry.', maxUses: 0},
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0}
  ],
  'Dwarf': [
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0},
    {name: 'Dwarven Resilience', desc: 'Advantage op saving throws tegen poison. Resistance tegen poison damage.', maxUses: 0},
    {name: 'Dwarven Toughness', desc: 'HP maximum stijgt met 1. Elke keer als je een level omhoog gaat, stijgt je HP met nog eens 1.', maxUses: 0},
    {name: 'Stonecunning', desc: 'Als je INT (History) check maakt over stonework origin, krijg je dubbele Proficiency Bonus.', maxUses: 0}
  ],
  'Elf': [
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0},
    {name: 'Elven Lineage', desc: 'Kies een lineage: High Elf (cantrip), Wood Elf (snelheid), of Drow (extra darkvision + cantrip).', maxUses: 0},
    {name: 'Fey Ancestry', desc: 'Advantage op saving throws tegen Charmed. Magie kan je niet in slaap brengen.', maxUses: 0},
    {name: 'Keen Senses', desc: 'Proficiency in Perception skill.', maxUses: 0},
    {name: 'Trance', desc: '4 uur meditatie = 8 uur slaap voor een Long Rest.', maxUses: 0}
  ],
  'Gnome': [
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0},
    {name: 'Gnome Cunning', desc: 'Advantage op INT, WIS, en CHA saving throws tegen magie.', maxUses: 0},
    {name: 'Gnomish Lineage', desc: 'Kies Forest Gnome (speak with small beasts) of Rock Gnome (Tinker trait).', maxUses: 0}
  ],
  'Goliath': [
    {name: 'Giant Ancestry', desc: 'Kies Cloud, Fire, Frost, Hill, Stone, of Storm giant ancestry (bepaalt je Strikes power).', maxUses: 0},
    {name: 'Large Form', desc: 'Starting bij level 5: Bonus Action om groter te worden (1 min), Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long'},
    {name: 'Powerful Build', desc: 'Count als 1 size groter voor carry/push/drag/lift capacity.', maxUses: 0},
    {name: "Stone\'s Endurance", desc: 'Reaction als je damage neemt: verlaag damage met 1d12 + CON mod. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long'}
  ],
  'Halfling': [
    {name: 'Brave', desc: 'Advantage op saving throws tegen Frightened condition.', maxUses: 0},
    {name: 'Halfling Luck', desc: 'Wanneer je een 1 rolt op een d20 voor attack roll, ability check, of saving throw, mag je opnieuw rollen (moet nieuwe result gebruiken).', maxUses: 0},
    {name: 'Naturally Stealthy', desc: 'Je kan proberen te Hide zelfs als je alleen obscured bent door een creature dat minstens 1 size groter is dan jij.', maxUses: 0},
    {name: 'Nimble', desc: 'Je kan door de space bewegen van creatures die 1+ size groter zijn (kan niet eindigen in hun space).', maxUses: 0}
  ],
  'Human': [
    {name: 'Resourceful', desc: 'Je krijgt Heroic Inspiration wanneer je een Long Rest voltooit.', maxUses: 0},
    {name: 'Skillful', desc: 'Proficiency in 1 skill naar keuze.', maxUses: 0},
    {name: 'Versatile', desc: 'Kies 1 Origin feat (Level 1 feat).', maxUses: 0}
  ],
  'Orc': [
    {name: 'Adrenaline Rush', desc: 'Bonus Action: neem Dash actie + tijdelijke HP = Proficiency Bonus. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long'},
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0},
    {name: 'Powerful Build', desc: 'Count als 1 size groter voor carry/push/drag/lift capacity.', maxUses: 0},
    {name: 'Relentless Endurance', desc: 'Wanneer je HP 0 bereikt maar niet direct dood gaat, drop je naar 1 HP in plaats daarvan. 1× per Long Rest.', maxUses: 1, recharge: 'long'}
  ],
  'Tiefling': [
    {name: 'Darkvision', desc: '60 ft darkvision.', maxUses: 0},
    {name: 'Fiendish Legacy', desc: 'Kies Abyssal (Poison resistance + Poison Spray cantrip) of Infernal (Fire resistance + Fire Bolt cantrip). CHA is spellcasting ability voor cantrips.', maxUses: 0},
    {name: 'Otherworldly Presence', desc: 'Je kent Thaumaturgy cantrip. CHA is je spellcasting ability.', maxUses: 0}
  ]
};


// ════════════════════════════════════════════════════
//   CLASS FEATURES (2024 PHB) - Levels 1-5
// ════════════════════════════════════════════════════
const CLASS_FEATURES_2024 = {
  'Rogue': {
    1: [
      {name: 'Expertise', desc: 'Kies 2 skills voor dubbele Proficiency Bonus (expert). Nog 2 extra bij level 9.', maxUses: 0},
      {name: 'Sneak Attack', desc: '1d6 extra damage met Finesse/Ranged wapen bij advantage of ally binnen 5 ft. 1×/beurt. Schaalt per 2 levels.', maxUses: 0},
      {name: 'Thieves\' Cant', desc: 'Geheime taal van dieven voor verborgen berichten.', maxUses: 0},
      {name: 'Weapon Mastery', desc: 'Kies 2 wapens voor mastery properties. Wissel per Long Rest.', maxUses: 0}
    ],
    2: [
      {name: 'Cunning Action', desc: 'Bonus Action: Dash, Disengage, of Hide.', maxUses: 0}
    ],
    3: [
      {name: 'Steady Aim', desc: 'Bonus Action (als je niet beweegt): krijg advantage op attack deze beurt.', maxUses: 0}
    ],
    5: [
      {name: 'Cunning Strike', desc: 'Bij Sneak Attack damage: voeg een effect toe (kost 1d6 Sneak Attack dice). Poison (1d6): CON save of Poisoned 1 min. Trip (1d6): DEX save of Prone (Large of kleiner). Withdraw (1d6): beweeg halve Speed zonder Opportunity Attacks. Save DC = 8 + DEX mod + Prof Bonus.', maxUses: 0},
      {name: 'Uncanny Dodge', desc: 'Reaction: halve damage van een attack die je kan zien.', maxUses: 0}
    ],
    6: [
      {name: 'Expertise', desc: 'Kies 2 extra skill proficiencies voor dubbele Proficiency Bonus (Expertise). Dit is je tweede Expertise na level 1.', maxUses: 0}
    ],
    7: [
      {name: 'Evasion', desc: 'Als je een DEX saving throw mag maken voor halve schade: succes = geen schade, faal = halve schade. Werkt niet als je Incapacitated bent.', maxUses: 0},
      {name: 'Reliable Talent', desc: 'Bij ability checks met skill of tool proficiency: behandel een d20 roll van 9 of lager als een 10.', maxUses: 0}
    ]
  },
  
  'Fighter': {
    1: [
      {name: 'Fighting Style', desc: 'Kies een vechtstijl (Archery, Defense, Dueling, Great Weapon Fighting, Protection, Two-Weapon Fighting).', maxUses: 0},
      {name: 'Second Wind', desc: 'Bonus Action: herstel 1d10 + Fighter level HP. Uses schalen: 2 (lvl 1-4), 3 (lvl 5-9), 4 (lvl 10+). Herstel 1 use per Short Rest, alle bij Long Rest.', maxUses: 2, recharge: 'short'},
      {name: 'Weapon Mastery', desc: 'Kies 3 wapens voor mastery properties. Wissel per Long Rest.', maxUses: 0}
    ],
    2: [
      {name: 'Action Surge', desc: 'Extra actie op je beurt. 1× per Short/Long Rest (2× vanaf lvl 17).', maxUses: 1, recharge: 'short'},
      {name: 'Tactical Mind', desc: 'Bij Initiative roll die je niet bevalt: add Initiative (INT) check als bonus.', maxUses: 0}
    ],
    4: [
      {name: 'Tactical Shift', desc: 'Als Action Surge gebruikt: beweeg tot halve speed als Bonus Action (geen Opportunity Attacks).', maxUses: 0}
    ],
    5: [
      {name: 'Extra Attack', desc: 'Attack actie: 2 attacks in plaats van 1.', maxUses: 0}
    ],
    9: [
      {name: 'Indomitable', desc: 'Als je een saving throw faalt: reroll met een bonus gelijk aan je Fighter level. Je moet de nieuwe roll gebruiken. 1x per Long Rest (2x vanaf lvl 13, 3x vanaf lvl 17).', maxUses: 1, recharge: 'long'},
      {name: 'Tactical Master', desc: 'Bij een attack met een wapen waarvan je de mastery property gebruikt: je kunt die property vervangen door Push, Sap of Slow voor die aanval.', maxUses: 0}
    ]
  },
  
  'Wizard': {
    1: [
      {name: 'Spellcasting', desc: 'INT spellcasting. Spellbook: 6 level 1 spells + 2 per level. Prepare INT mod + level spells.', maxUses: 0},
      {name: 'Arcane Recovery', desc: 'Bij Short Rest: herstel spell slots tot max level = ceil(Wizard lvl / 2). 1× per Long Rest.', maxUses: 1, recharge: 'long'},
      {name: 'Ritual Casting', desc: 'Cast Ritual spells uit je spellbook zonder slot, +10 min cast time.', maxUses: 0}
    ],
    2: [],
    3: [], // Subclass keuze
    5: [
      {name: 'Memorize Spell', desc: 'Na elke Short Rest: bestudeer je spellbook en vervang 1 prepared Wizard spell (level 1+) door een andere spell uit je spellbook.', maxUses: 0}
    ]
  },
  
  'Cleric': {
    1: [
      {name: 'Spellcasting', desc: 'WIS spellcasting. Prepare WIS mod + level spells.', maxUses: 0},
      {name: 'Divine Order', desc: 'Kies Protector (martial weapon + Heavy armor) of Thaumaturge (cantrip + Arcana prof).', maxUses: 0}
    ],
    2: [
      {name: 'Channel Divinity', desc: 'Divine Spark (aura heal/damage) of domain power. Prof Bonus × per Long Rest.', maxUses: 2, recharge: 'long'}
    ],
    5: [
      {name: 'Sear Undead', desc: 'Wanneer je Turn Undead gebruikt: gooi WIS mod × d8 radiant damage (min 1d8). Elke undead die de saving throw mislukt neemt deze extra radiant schade. Dit beëindigt de Turn niet.', maxUses: 0}
    ],
    7: [
      {name: 'Blessed Strikes', desc: 'Kies een optie: Divine Strike - 1x per beurt +1d8 Necrotic of Radiant damage bij weapon hit (jij kiest type). Of Potent Spellcasting - voeg WIS modifier toe aan schade van Cleric cantrips.', maxUses: 0}
    ],
    10: [
      {name: 'Divine Intervention', desc: 'Magic action: cast een Cleric spell van level 5 of lager zonder spell slot en zonder Material components. 1x per Long Rest.', maxUses: 1, recharge: 'long'}
    ]
  },
  
  'Paladin': {
    1: [
      {name: 'Spellcasting', desc: 'CHA spellcasting. Prepare CHA mod + half Paladin level spells.', maxUses: 0},
      {name: 'Lay on Hands', desc: 'Bonus Action: raak een creature en herstel HP uit je healing pool (Paladin level × 5 HP totaal). Ook: 5 HP uitgeven om Poisoned te genezen. Restore bij Long Rest.', maxUses: 0},
      {name: 'Weapon Mastery', desc: 'Kies 2 wapens voor mastery. Wissel per Long Rest.', maxUses: 0}
    ],
    2: [
      {name: 'Fighting Style', desc: 'Kies Blessed Warrior, Defense, Dueling, Great Weapon Fighting, of Protection.', maxUses: 0},
      {name: 'Paladin Spells', desc: 'Smite spells altijd prepared, tellen niet mee voor prepared limit.', maxUses: 0}
    ],
    3: [
      {name: 'Channel Divinity', desc: 'Divine Sense (detect Celestial/Fiend/Undead binnen 60 ft). Prof Bonus × per Long Rest.', maxUses: 2, recharge: 'long'}
    ],
    5: [
      {name: 'Extra Attack', desc: 'Attack actie: 2 attacks.', maxUses: 0},
      {name: 'Faithful Steed', desc: 'Cast Find Steed als Ritual zonder material component.', maxUses: 0}
    ],
    6: [
      {name: 'Aura of Protection', desc: 'Jij en bondgenoten binnen 10 ft krijgen +CHA modifier op alle saving throws (min +1). Inactief als Incapacitated.', maxUses: 0}
    ],
    9: [
      {name: 'Abjure Foes', desc: 'Magic action: besteed 1 Channel Divinity. Kies CHA mod x creatures (min 1) binnen 60 ft. WIS save of Frightened 1 min (of tot ze schade nemen). Frightened: kunnen per beurt bewegen, actie OF bonus action nemen.', maxUses: 0}
    ],
    10: [
      {name: 'Aura of Courage', desc: 'Jij en bondgenoten in jouw Aura of Protection zijn immuun voor de Frightened condition.', maxUses: 0}
    ]
  },
  
  'Ranger': {
    1: [
      {name: 'Spellcasting', desc: 'WIS spellcasting. Prepare WIS mod + half Ranger level spells.', maxUses: 0},
      {name: 'Favored Enemy', desc: 'Bonus Action: mark een creature binnen 120 ft. Advantage op attack tegen marked (1 min). Prof Bonus × per Long Rest.', maxUses: 2, recharge: 'long'},
      {name: 'Weapon Mastery', desc: 'Kies 2 wapens voor mastery. Wissel per Long Rest.', maxUses: 0}
    ],
    2: [
      {name: 'Fighting Style', desc: 'Kies Archery, Defense, Dueling, ou Two-Weapon Fighting.', maxUses: 0},
      {name: 'Deft Explorer', desc: 'Kies Canny (expertise in 1 skill) of Roving (+5 ft speed).', maxUses: 0}
    ],
    3: [
      {name: 'Primal Awareness', desc: 'Bepaalde spells altijd prepared (Speak with Animals, Beast Sense, etc).', maxUses: 0}
    ],
    5: [
      {name: 'Extra Attack', desc: 'Attack actie: 2 attacks.', maxUses: 0}
    ],
    6: [
      {name: 'Roving', desc: 'Je Speed stijgt met 10 ft zolang je geen Heavy armor draagt. Je krijgt ook een Climb Speed en Swim Speed gelijk aan je Speed.', maxUses: 0}
    ],
    9: [
      {name: 'Expertise', desc: 'Kies 2 skill proficiencies voor Expertise (dubbele Proficiency Bonus).', maxUses: 0}
    ],
    10: [
      {name: 'Tireless', desc: 'Magic action: geef jezelf 1d8 + WIS modifier Temporary HP (WIS modifier x per Long Rest, min 1x). Bij Short Rest: Exhaustion level -1.', maxUses: 0}
    ]
  },
  
  'Barbarian': {
    1: [
      {name: 'Rage', desc: 'Bonus Action: activeer Rage (1 min). Voordelen: +2 schade (stijgt: +3 op lvl 9, +4 op lvl 16), resistance bludgeoning/piercing/slashing, advantage op STR checks/saves. Uses: 2 (lvl 1-2), 3 (lvl 3-5), 4 (lvl 6-11), 5 (lvl 12-16), 6 (lvl 17-19), onbeperkt (lvl 20). Schaling wordt bijgehouden in Combat tab.', maxUses: 2, recharge: 'long'},
      {name: 'Unarmored Defense', desc: 'AC = 10 + DEX mod + CON mod (geen armor).', maxUses: 0},
      {name: 'Weapon Mastery', desc: 'Kies 2 wapens voor mastery. Wissel per Long Rest.', maxUses: 0}
    ],
    2: [
      {name: 'Danger Sense', desc: 'Advantage op DEX saves die je kan zien (niet Blinded/Deafened/Incapacitated).', maxUses: 0},
      {name: 'Reckless Attack', desc: 'Bij eerste attack op beurt: advantage op alle melee attacks met STR, enemies krijgen advantage tegen jou tot je volgende beurt.', maxUses: 0}
    ],
    3: [
      {name: 'Primal Knowledge', desc: 'Proficiency in Animal Handling, Athletics, Intimidation, Nature, Perception, of Survival.', maxUses: 0}
    ],
    5: [
      {name: 'Extra Attack', desc: 'Attack actie: 2 attacks.', maxUses: 0},
      {name: 'Fast Movement', desc: '+10 ft speed (geen Heavy armor).', maxUses: 0}
    ],
    7: [
      {name: 'Feral Instinct', desc: 'Je instincten zijn zo haarscherp dat je Advantage hebt op Initiative rolls.', maxUses: 0},
      {name: 'Instinctive Pounce', desc: 'Als onderdeel van de Bonus Action om Rage te activeren: beweeg tot halve Speed.', maxUses: 0}
    ],
    9: [
      {name: 'Brutal Strike', desc: 'Bij Reckless Attack: forgo Advantage op 1 STR-based attack roll. Bij treffer: +1d10 extra schade (zelfde type) + kies effect: Forceful Blow (push target 15 ft, jij beweegt 15 ft mee zonder Opportunity Attacks) of Hamstring Blow (target Speed -15 ft tot start jouw volgende beurt).', maxUses: 0}
    ]
  },
  
  'Bard': {
    1: [
      {name: 'Spellcasting', desc: 'CHA spellcasting. Aantal spells known volgens tabel.', maxUses: 0},
      {name: 'Bardic Inspiration', desc: 'Bonus Action: geef 1 creature binnen 60 ft Bardic Inspiration die (d6). Prof Bonus × per Long Rest.', maxUses: 2, recharge: 'long'}
    ],
    2: [
      {name: 'Expertise', desc: 'Kies 2 skills voor dubbele Prof Bonus.', maxUses: 0},
      {name: 'Jack of All Trades', desc: 'Add half Prof Bonus (afronden naar beneden) op ability checks zonder proficiency.', maxUses: 0}
    ],
    3: [], // Subclass
    5: [
      {name: 'Font of Inspiration', desc: 'Bardic Inspiration nu Short of Long Rest recovery. Besteed een spell slot (geen actie) om 1 gebruikte Bardic Inspiration terug te krijgen.', maxUses: 0}
    ],
    7: [
      {name: 'Countercharm', desc: 'Reaction: als jij of een bondgenoot binnen 30 ft een saving throw faalt voor Charmed of Frightened: hergooi die saving throw met Advantage.', maxUses: 0}
    ],
    9: [
      {name: 'Expertise', desc: 'Kies 2 extra skill proficiencies voor Expertise (dubbele Proficiency Bonus). Dit is je tweede Expertise na level 2.', maxUses: 0}
    ],
    10: [
      {name: 'Magical Secrets', desc: 'Wanneer je Bard level stijgt en je Prepared Spells toenemen: nieuwe spells mogen gekozen worden uit de Bard, Cleric, Druid of Wizard lijsten. Ze tellen als Bard spells.', maxUses: 0}
    ]
  },
  
  'Druid': {
    1: [
      {name: 'Spellcasting', desc: 'WIS spellcasting. Prepare WIS mod + level spells.', maxUses: 0},
      {name: 'Druidic', desc: 'Geheime taal van druids.', maxUses: 0},
      {name: 'Primal Order', desc: 'Kies Magician (cantrip + Arcana prof) of Warden (martial weapon + heavy armor + STR/CON save prof).', maxUses: 0}
    ],
    2: [
      {name: 'Wild Shape', desc: 'Bonus Action: transform in Beast (CR ≤ 1, max 1 uur). Prof Bonus × per Long Rest.', maxUses: 2, recharge: 'long'},
      {name: 'Wild Companion', desc: 'Cast Find Familiar als Ritual zonder material component.', maxUses: 0}
    ],
    5: [
      {name: 'Wild Resurgence', desc: 'Geen Wild Shape meer over? Besteed een spell slot (geen actie) om 1 Wild Shape use te krijgen. Of: besteed 1 Wild Shape (geen actie) voor een level 1 spell slot (1x per Long Rest).', maxUses: 0}
    ],
    7: [
      {name: 'Elemental Fury', desc: 'Kies een optie: Potent Spellcasting - voeg WIS modifier toe aan schade van Druid cantrips. Of Primal Strike - 1x per beurt bij weapon hit of Wild Shape Beast-aanval: +1d8 Cold, Fire, Lightning of Thunder schade (kies type bij treffer).', maxUses: 0}
    ]
  },
  
  'Monk': {
    1: [
      {name: 'Martial Arts', desc: 'Unarmed strikes/Monk weapons: gebruik DEX voor attack/damage. Damage die = 1d6 (schaalt). Bonus Action: unarmed strike na Attack actie.', maxUses: 0},
      {name: 'Unarmored Defense', desc: 'AC = 10 + DEX mod + WIS mod (geen armor/shield).', maxUses: 0}
    ],
    2: [
      {name: "Monk's Focus (Focus Points)", desc: 'Focus Points = Monk level. Besteed voor: Flurry of Blows (1 punt, Bonus Action: 2 Unarmed Strikes), Patient Defense (1 punt, Bonus Action: Disengage + Dodge), Step of the Wind (1 punt, Bonus Action: Disengage + Dash, jump distance ×2). Save DC = 8 + Prof + WIS. Herstellen na Short of Long Rest.', maxUses: 2, recharge: 'short'},
      {name: 'Unarmored Movement', desc: '+10 ft speed (geen armor/shield). Schaalt.', maxUses: 0}
    ],
    3: [
      {name: 'Deflect Attacks', desc: 'Reaction bij hit: verlaag damage met 1d10 + DEX mod + Monk level. Gratis als unarmed/Monk weapon. Anders 1 Ki.', maxUses: 0}
    ],
    4: [
      {name: 'Slow Fall', desc: 'Reaction bij falling: verlaag fall damage met Monk level × 5.', maxUses: 0}
    ],
    5: [
      {name: 'Extra Attack', desc: 'Attack actie: 2 attacks.', maxUses: 0},
      {name: 'Stunning Strike', desc: 'Bij hit met Monk weapon of Unarmed Strike: spend 1 Focus Point. CON save (DC 8 + Prof + WIS) of Stunned tot start jouw volgende beurt.', maxUses: 0}
    ],
    6: [
      {name: 'Empowered Strikes', desc: 'Je Unarmed Strikes doen Force damage of hun normale damage type — jij kiest bij elke treffer.', maxUses: 0}
    ],
    7: [
      {name: 'Evasion', desc: 'Als je een DEX saving throw mag maken voor halve schade: succes = geen schade, faal = halve schade. Werkt niet als je Incapacitated bent.', maxUses: 0}
    ],
    9: [
      {name: 'Acrobatic Movement', desc: 'Zolang je geen armor draagt of shield vasthoudt: je kunt op je beurt over verticale oppervlakken en vloeistoffen lopen zonder te vallen.', maxUses: 0}
    ],
    10: [
      {name: 'Heightened Focus', desc: 'Verbeteringen op Focus Point abilities: Flurry of Blows — 3 Unarmed Strikes i.p.v. 2. Patient Defense — ontvang Temporary HP gelijk aan 2× Martial Arts die rolls. Step of the Wind — neem een willing creature binnen 5 ft mee (Large of kleiner), geen Opportunity Attacks voor jou of dat creature.', maxUses: 0},
      {name: 'Self-Restoration', desc: 'Aan het einde van elk van je beurten: verwijder één van de volgende condities van jezelf: Charmed, Frightened of Poisoned. Bovendien lijd je niet langer aan Exhaustion door gebrek aan voedsel of water.', maxUses: 0}
    ]
  },
  
  'Sorcerer': {
    1: [
      {name: 'Spellcasting', desc: 'CHA spellcasting. Spells known volgens tabel.', maxUses: 0},
      {name: 'Innate Sorcery', desc: 'Bonus Action: activeer 1 minuut. Effect: Advantage op spell attack rolls én je spell save DC stijgt met +1. 2× per Long Rest. (Niet +1 AC — dat is fout; de juiste bonussen zijn advantage op spell attacks en +1 spell save DC.)', maxUses: 2, recharge: 'long'}
    ],
    2: [
      {name: 'Font of Magic', desc: 'Sorcery Points = Sorcerer level. Restore bij Long Rest. Spend voor Metamagic.', maxUses: 0},
      {name: 'Metamagic', desc: 'Kies 2: Careful Spell, Distant Spell, Empowered Spell, Extended Spell, Heightened Spell, Quickened Spell, Seeking Spell, Subtle Spell, Twinned Spell.', maxUses: 0}
    ],
    3: [], // Subclass
    5: [
      {name: 'Sorcerous Restoration', desc: 'Bij Short Rest: herstel Sorcery Points = half Sorcerer level (afgerond naar beneden). 1× per Long Rest.', maxUses: 1, recharge: 'long'}
    ],
    7: [
      {name: 'Sorcery Incarnate', desc: 'Geen Innate Sorcery meer over? Je kunt het alsnog activeren voor 2 Sorcery Points (Bonus Action). Bovendien: terwijl Innate Sorcery actief is, mag je 2 Metamagic opties tegelijk toepassen op dezelfde spell.', maxUses: 0}
    ],
    10: [
      {name: 'Metamagic', desc: 'Leer 2 extra Metamagic opties naar keuze. Totaal nu 4 Metamagic opties.', maxUses: 0}
    ]
  },
  
  'Warlock': {
    1: [
      {name: 'Pact Magic', desc: 'CHA spellcasting. Spell slots = alle zelfde level. Restore bij Short of Long Rest.', maxUses: 0},
      {name: 'Eldritch Invocations', desc: 'Kies 2 invocations. Meer bij higher levels. Vervang 1 invocation bij elk Warlock level omhoog.', maxUses: 0}
    ],
    2: [
      {name: 'Magical Cunning', desc: 'Actie: herstel alle Pact Magic spell slots (max: helft van max slots, afgerond naar boven). 1× per Long Rest.', maxUses: 1, recharge: 'long'}
    ],
    3: [], // Subclass + Pact Boon
    5: [
      {name: 'Deepened Pact', desc: 'Pact Boon verbeteringen (afhankelijk van Pact of the Blade/Chain/Tome).', maxUses: 0}
    ],
    9: [
      {name: 'Contact Patron', desc: 'Contact Other Plane is altijd prepared. Je kunt het 1× per Long Rest casten zonder spell slot om direct contact te leggen met je patroon — de saving throw slaagt automatisch.', maxUses: 1, recharge: 'long'}
    ]
  }
};


// ════════════════════════════════════════════════════
//   FEATS (2024 PHB) — Origin Feats + General Feats
// ════════════════════════════════════════════════════
const FEATS_2024 = [
  // ── Origin Feats (beschikbaar bij character creation via achtergrond of Human) ──
  { name: 'Alert',            origin: true,  desc: 'Je kan niet Surprised worden. +5 Initiative. Anderen krijgen geen voordeel van Unseen tegen jou.', maxUses: 0, recharge: 'long' },
  { name: 'Crafter',          origin: true,  desc: 'Proficiency in 3 extra Artisan\'s Tools. Items kosten 20% minder. Na Long Rest: Fast Craft een item ter waarde van je level × 5 gp (tijdelijk tot volgende Long Rest).', maxUses: 0, recharge: 'long' },
  { name: 'Healer',           origin: true,  desc: 'Healer\'s Kit: stabiliseer op 1 HP (geen check). Bonus Action: herstel 1d6 + 4 + aantal HD HP (1× per creature per Short/Long Rest).', maxUses: 0, recharge: 'long' },
  { name: 'Lucky',            origin: true,  desc: 'Luck Points = 3. Spend om extra d20 te gooien bij attack, ability check of saving throw (jij kiest welke te gebruiken). Of dwing vijand om laagste van 2d20 te nemen. Herstelt na Long Rest.', maxUses: 3, recharge: 'long' },
  { name: 'Magic Initiate',   origin: true,  desc: 'Kies een klasse. Leer 2 cantrips en 1 level-1 spell (1× per dag zonder slot). Als je kiest voor je eigen klasse, gebruik je daarvoor je spellcasting ability.', maxUses: 1, recharge: 'long' },
  { name: 'Musician',         origin: true,  desc: 'Proficiency in 3 Musical Instruments. Rustige muziek spelen na Short/Long Rest: 6 vriendelijke creatures herstellen maximale HP van één Hit Die.', maxUses: 0, recharge: 'long' },
  { name: 'Savage Attacker',  origin: true,  desc: '1× per beurt, bij weapon damage rollen: gooi twee keer en neem het hoogste resultaat.', maxUses: 0, recharge: 'long' },
  { name: 'Skilled',          origin: true,  desc: 'Proficiency in 3 skills of tools naar keuze.', maxUses: 0, recharge: 'long' },
  { name: 'Tavern Brawler',   origin: true,  desc: 'Unarmed strikes: 1d4 bludgeoning. Na unarmed hit: Bonus Action voor Grapple. Push/Shove verplaatst target 5 ft meer.', maxUses: 0, recharge: 'long' },
  { name: 'Tough',            origin: true,  desc: 'HP max stijgt met 2× je level. Elke volgende level: +2 HP max bovenop normale Hit Die roll.', maxUses: 0, recharge: 'long' },

  // ── General Feats (via Ability Score Improvement) ──
  { name: 'Ability Score Improvement', origin: false, desc: 'Verhoog één ability score met 2, of twee ability scores elk met 1. Max 20.', maxUses: 0, recharge: 'long' },
  { name: 'Actor',            origin: false, desc: '+1 CHA (max 20). Voordeel op Deception en Performance. Kan de stem/mannerismen van een persoon imiteren die je 1+ uur hebt bestudeerd.', maxUses: 0, recharge: 'long' },
  { name: 'Athlete',         origin: false, desc: '+1 STR of DEX (max 20). Prone staan kost 5 ft. Klimmen kost geen extra movement. Running jump vereist slechts 5 ft aanloop.', maxUses: 0, recharge: 'long' },
  { name: 'Charger',         origin: false, desc: '+1 STR of CON (max 20). Aanval na Dash (10+ ft rechte lijn): +1d8 schade of 10 ft push. Stoot aanval: target maakt STR save of valt.', maxUses: 0, recharge: 'long' },
  { name: 'Chef',            origin: false, desc: '+1 CON of WIS (max 20). Proficiency: Cook\'s Utensils. Kook treats na Short/Long Rest (proficiency bonus × items, elk herstelt 1d8 HP). Speciale maaltijd per Long Rest herstelt exhaustion.', maxUses: 0, recharge: 'long' },
  { name: 'Crossbow Expert', origin: false, desc: '+1 DEX (max 20). Negeer loading property bij crossbows. Ranged attacks hebben geen disadvantage bij naburige vijanden. Hand crossbow: bonus action extra shot.', maxUses: 0, recharge: 'long' },
  { name: 'Crusher',         origin: false, desc: '+1 STR of CON (max 20). Bludgeoning hit: push 5 ft. 1× per beurt als bludgeoning crit: allies krijgen advantage tegen dat target t/m je volgende beurt.', maxUses: 0, recharge: 'long' },
  { name: 'Dual Wielder',    origin: false, desc: '+1 STR of DEX (max 20). Twee wapens houden = +1 AC. Light vereiste voor two-weapon fighting vervalt. Beide wapens mogen hand-and-half zijn.', maxUses: 0, recharge: 'long' },
  { name: 'Durable',         origin: false, desc: '+1 CON (max 20). Bij HP rollen voor Hit Die recovery: minimum roll = CON mod (min 1).', maxUses: 0, recharge: 'long' },
  { name: 'Elemental Adept', origin: false, desc: 'Kies een energy type (Acid, Cold, Fire, Lightning, Thunder). Spells negeren resistance. Minimum 2 op elke damage die van dat type.', maxUses: 0, recharge: 'long' },
  { name: 'Fey-Touched',     origin: false, desc: '+1 INT, WIS of CHA (max 20). Leer Misty Step + 1 level-1 Divination of Enchantment spell. Elk 1× per Long Rest (of met spell slot).', maxUses: 2, recharge: 'long' },
  { name: 'Fighting Initiate', origin: false, desc: 'Leer 1 Fighting Style optie van Fighter. Vervang bij Ability Score Improvement.', maxUses: 0, recharge: 'long' },
  { name: 'Grappler',        origin: false, desc: '+1 STR of DEX (max 20). Voordeel op attack rolls tegen een Grappled creature. Grapple een size Huge of kleiner creature. Bij Grapple crit: target ook Restrained tot Grapple eindigt.', maxUses: 0, recharge: 'long' },
  { name: 'Great Weapon Master', origin: false, desc: '+1 STR (max 20). Bij aanval met Heavy weapon: voeg Prof Bonus toe aan schade. Heavy Weapon crit of kill: Bonus Action melee attack.', maxUses: 0, recharge: 'long' },
  { name: 'Heavily Armored', origin: false, desc: '+1 STR (max 20). Proficiency in Heavy Armor. Vereist: Medium Armor proficiency.', maxUses: 0, recharge: 'long' },
  { name: 'Heavy Armor Master', origin: false, desc: '+1 STR (max 20). Non-magical bludgeoning/piercing/slashing schade verlaagt met 3 (bij heavy armor).', maxUses: 0, recharge: 'long' },
  { name: 'Inspiring Leader', origin: false, desc: '+1 WIS of CHA (max 20). 10 min speech na Short/Long Rest: 6 vriendelijke creatures krijgen tijdelijke HP = je level + CHA mod.', maxUses: 0, recharge: 'long' },
  { name: 'Keen Mind',       origin: false, desc: '+1 INT (max 20). Altijd weten welk richting noorden is. Altijd weten hoeveel uur tot zonsopgang/-ondergang. Onthoud alles tot 1 maand terug perfect.', maxUses: 0, recharge: 'long' },
  { name: 'Lightly Armored', origin: false, desc: '+1 STR of DEX (max 20). Proficiency in Light Armor.', maxUses: 0, recharge: 'long' },
  { name: 'Linguist',        origin: false, desc: '+1 INT (max 20). Leer 3 extra talen. Kan ciphers maken (INT check DC = jouw INT om te lezen).', maxUses: 0, recharge: 'long' },
  { name: 'Mage Slayer',     origin: false, desc: '+1 STR of CON (max 20). Als creature binnen 5 ft een spell cast: reaction attack. Voordeel op saving throws against spells van creatures binnen 5 ft.', maxUses: 0, recharge: 'long' },
  { name: 'Medium Armor Master', origin: false, desc: '+1 STR of DEX (max 20). Medium armor: max DEX bonus +3 (was +2). Medium armor geeft geen disadvantage op Stealth.', maxUses: 0, recharge: 'long' },
  { name: 'Moderately Armored', origin: false, desc: '+1 STR of DEX (max 20). Proficiency in Medium Armor en Shields. Vereist: Light Armor proficiency.', maxUses: 0, recharge: 'long' },
  { name: 'Mounted Combatant', origin: false, desc: '+1 STR, DEX of WIS (max 20). Voordeel op attacks tegen unmounted creatures kleiner dan mount. Gedwongen mount-fall: monteer opnieuw als reactie. Mount neemt geen damage bij geslaagde DEX save (half = nul).', maxUses: 0, recharge: 'long' },
  { name: 'Observant',       origin: false, desc: '+1 INT of WIS (max 20). +5 op Passive Perception en Passive Investigation. Kan liplezen.', maxUses: 0, recharge: 'long' },
  { name: 'Piercer',         origin: false, desc: '+1 STR of DEX (max 20). Piercing hit: 1× per beurt extra damage die opnieuw gooien. Piercing crit: extra damage die.', maxUses: 0, recharge: 'long' },
  { name: 'Poisoner',        origin: false, desc: '+1 DEX of INT (max 20). Proficiency: Poisoner\'s Kit. Negeer resistance tegen poison damage. Bonus Action: smeer Contact Poison (DC 14 CON save of Poisoned 1 min).', maxUses: 0, recharge: 'long' },
  { name: 'Polearm Master',  origin: false, desc: '+1 STR of DEX (max 20). Bonus Action: butt-end attack (1d4 + STR, bludgeoning). Reaction attack als creature jouw reach betreedt.', maxUses: 0, recharge: 'long' },
  { name: 'Resilient',       origin: false, desc: 'Kies 1 ability: +1 op die ability (max 20) + proficiency op saving throws daarvoor.', maxUses: 0, recharge: 'long' },
  { name: 'Ritual Caster',   origin: false, desc: '+1 INT of WIS (max 20). Ritual book met 2 level-1 ritual spells. Kan rituals casten. Kan rituals toevoegen (any class).', maxUses: 0, recharge: 'long' },
  { name: 'Sentinel',        origin: false, desc: '+1 STR of DEX (max 20). Opportunity attack hit: target speed = 0. Opportunity attacks ook op Disengage. Reaction attack als creature naast jou een ander aanvalt.', maxUses: 0, recharge: 'long' },
  { name: 'Shadow-Touched',  origin: false, desc: '+1 INT, WIS of CHA (max 20). Leer Invisibility + 1 level-1 Illusion of Necromancy spell. Elk 1× per Long Rest (of met slot).', maxUses: 2, recharge: 'long' },
  { name: 'Sharpshooter',    origin: false, desc: '+1 DEX (max 20). Ranged attacks negeren half/three-quarters cover. Geen disadvantage op long range. Voeg Prof Bonus toe aan ranged weapon damage.', maxUses: 0, recharge: 'long' },
  { name: 'Shield Master',   origin: false, desc: '+1 STR (max 20). Bonus Action: Push 5 ft na Attack action. Voeg shield AC toe aan DEX saves. Geslaagde DEX save: neem nul schade (normaal half).', maxUses: 0, recharge: 'long' },
  { name: 'Skill Expert',    origin: false, desc: '+1 ability naar keuze (max 20). Proficiency in 1 skill. Expertise in 1 skill (waar je al proficient in bent).', maxUses: 0, recharge: 'long' },
  { name: 'Skulker',         origin: false, desc: '+1 DEX (max 20). Hide in lightly obscured areas. Miss met ranged attack terwijl hidden: niet reveal. Dim light geeft geen disadvantage op Perception.', maxUses: 0, recharge: 'long' },
  { name: 'Slasher',         origin: false, desc: '+1 STR of DEX (max 20). Slashing hit: target speed -10 ft (t/m jouw volgende beurt). Slashing crit: target heeft disadvantage op attacks t/m jouw volgende beurt.', maxUses: 0, recharge: 'long' },
  { name: 'Speedy',          origin: false, desc: '+1 DEX of CON (max 20). +10 ft speed. Dash action: geen opportunity attacks t/m einde beurt. Dash: 1 bonus action attack of object use.', maxUses: 0, recharge: 'long' },
  { name: 'Spell Sniper',    origin: false, desc: '+1 INT, WIS of CHA (max 20). Doubled range van ranged spell attacks. Negeer half/three-quarters cover bij ranged spell attacks. Leer 1 attack-rol cantrip.', maxUses: 0, recharge: 'long' },
  { name: 'Telekinetic',     origin: false, desc: '+1 INT, WIS of CHA (max 20). Leer Mage Hand (invisible, extra 30 ft range). Bonus Action: Push/Pull een creature 5 ft (STR save DC = 8 + spellcasting ability + Prof).', maxUses: 0, recharge: 'long' },
  { name: 'Telepathic',      origin: false, desc: '+1 INT, WIS of CHA (max 20). Telepathisch spreken (60 ft). Leer Detect Thoughts 1× per Long Rest.', maxUses: 1, recharge: 'long' },
  { name: 'War Caster',      origin: false, desc: '+1 INT, WIS of CHA (max 20). Voordeel op CON saves voor Concentration bij schade. Kan somatic components uitvoeren met wapens/shield. Opportunity attack: cast spell in plaats van aanval (één target, cast time = 1 action).', maxUses: 0, recharge: 'long' },
  { name: 'Weapon Master',   origin: false, desc: '+1 STR of DEX (max 20). Proficiency in 4 weapons naar keuze. Kies 1 mastery property voor elk van die wapens.', maxUses: 0, recharge: 'long' },
];

// Koppeling: achtergrond → standaard Origin Feat (2024 PHB)
const BACKGROUND_FEATS_2024 = {
  'Acolyte':    'Magic Initiate',
  'Artisan':    'Crafter',
  'Charlatan':  'Skilled',
  'Criminal':   'Alert',
  'Entertainer':'Musician',
  'Farmer':     'Tough',
  'Guard':      'Alert',
  'Guide':      'Magic Initiate',
  'Hermit':     'Magic Initiate',
  'Merchant':   'Lucky',
  'Noble':      'Skilled',
  'Sage':       'Magic Initiate',
  'Sailor':     'Tavern Brawler',
  'Scribe':     'Skilled',
  'Soldier':    'Savage Attacker',
  'Wayfarer':   'Lucky',
};

// ════════════════════════════════════════════════════
//   BACKGROUND ABILITY SCORE BONUSSEN — PHB 2024
//   Elke background geeft 3 abilities; de speler kiest:
//   optie A: +2 op één, +1 op een andere
//   optie B: +1 op alle drie
//   (PHB 2024 p.38: "increase one of those scores by 2
//    and a different one by 1, or increase all three by 1")
// ════════════════════════════════════════════════════
const BACKGROUND_ABILITIES_2024 = {
  'Acolyte':     ['INT', 'WIS', 'CHA'],
  'Artisan':     ['STR', 'DEX', 'INT'],
  'Charlatan':   ['DEX', 'CON', 'CHA'],
  'Criminal':    ['DEX', 'CON', 'INT'],
  'Entertainer': ['STR', 'DEX', 'CHA'],
  'Farmer':      ['STR', 'CON', 'WIS'],
  'Guard':       ['STR', 'INT', 'WIS'],
  'Guide':       ['DEX', 'CON', 'WIS'],
  'Hermit':      ['CON', 'WIS', 'CHA'],
  'Merchant':    ['CON', 'INT', 'CHA'],
  'Noble':       ['INT', 'WIS', 'CHA'],
  'Sage':        ['CON', 'INT', 'WIS'],
  'Sailor':      ['STR', 'DEX', 'WIS'],
  'Scribe':      ['DEX', 'INT', 'WIS'],
  'Soldier':     ['STR', 'DEX', 'CON'],
  'Wayfarer':    ['DEX', 'WIS', 'CHA'],
};

// ════════════════════════════════════════════════════
//   BACKGROUND SKILL PROFICIENCIES — PHB 2024
//   Elke background geeft 2 vaste skill proficiencies
// ════════════════════════════════════════════════════
const BACKGROUND_SKILLS_2024 = {
  'Acolyte':     ['Insight', 'Religion'],
  'Artisan':     ['Investigation', 'Persuasion'],
  'Charlatan':   ['Deception', 'SleightOfHand'],
  'Criminal':    ['Deception', 'Stealth'],
  'Entertainer': ['Acrobatics', 'Performance'],
  'Farmer':      ['AnimalHandling', 'Nature'],
  'Guard':       ['Athletics', 'Perception'],
  'Guide':       ['Stealth', 'Survival'],
  'Hermit':      ['Medicine', 'Religion'],
  'Merchant':    ['Insight', 'Persuasion'],
  'Noble':       ['History', 'Persuasion'],
  'Sage':        ['Arcana', 'History'],
  'Sailor':      ['Athletics', 'Perception'],
  'Scribe':      ['Investigation', 'Perception'],
  'Soldier':     ['Athletics', 'Intimidation'],
  'Wayfarer':    ['Insight', 'Stealth'],
};

// ════════════════════════════════════════════════════
//   BACKGROUND LANGUAGES — PHB 2024
//   Elke background geeft 2 extra talen
//   (Common is altijd beschikbaar, species bepaalt extra taal)
// ════════════════════════════════════════════════════
const STANDARD_LANGUAGES_2024 = [
  'Common', 'Common Sign Language', 'Draconic', 'Dwarvish', 'Elvish',
  'Giant', 'Gnomish', 'Goblin', 'Halfling', 'Orc', 'Celestial',
  'Deep Speech', 'Infernal', 'Primordial', 'Sylvan', 'Undercommon'
];

// Tool proficiencies per achtergrond (PHB 2024)
// null = keuze door speler (wordt bijgehouden in state.backgroundTools)
const BACKGROUND_TOOLS_2024 = {
  'Acolyte':    { fixed: ["Calligrapher's Supplies"], choice: null },
  'Artisan':    { fixed: [], choice: { label: "Artisan's Tools (keuze)", options: 'artisan_tools' } },
  'Charlatan':  { fixed: ['Forgery Kit'], choice: null },
  'Criminal':   { fixed: ["Thieves' Tools"], choice: null },
  'Entertainer':{ fixed: [], choice: { label: 'Muziekinstrument (keuze)', options: 'musical_instruments' } },
  'Farmer':     { fixed: ["Carpenter's Tools"], choice: null },
  'Guard':      { fixed: [], choice: { label: 'Gaming Set (keuze)', options: 'gaming_sets' } },
  'Guide':      { fixed: ["Cartographer's Tools"], choice: null },
  'Hermit':     { fixed: ['Herbalism Kit'], choice: null },
  'Merchant':   { fixed: ["Navigator's Tools"], choice: null },
  'Noble':      { fixed: [], choice: { label: 'Gaming Set (keuze)', options: 'gaming_sets' } },
  'Sage':       { fixed: ["Calligrapher's Supplies"], choice: null },
  'Sailor':     { fixed: ["Navigator's Tools"], choice: null },
  'Scribe':     { fixed: ["Calligrapher's Supplies"], choice: null },
  'Soldier':    { fixed: [], choice: { label: 'Gaming Set (keuze)', options: 'gaming_sets' } },
  'Wayfarer':   { fixed: ["Thieves' Tools"], choice: null },
};

function searchFeats(query){
  if(!query) return FEATS_2024;
  const q = query.toLowerCase();
  return FEATS_2024.filter(f =>
    f.name.toLowerCase().includes(q) ||
    f.desc.toLowerCase().includes(q)
  );
}

// ════════════════════════════════════════════════════
//   ACTIVE EFFECTS CATALOGUE
// ════════════════════════════════════════════════════
const EFFECT_CATALOGUE = {
  general: [
    { id: 'bless',        name: 'Bless',              bonus: '+1d4',   targets: ['reminder_saves_all','reminder_attack'],                   note: 'Gooi +1d4 bij attack rolls en saving throws' },
    { id: 'bane',         name: 'Bane',               bonus: '-1d4',   targets: ['reminder_saves_all','reminder_attack'],                   note: 'Vijanden gooien -1d4 bij attack rolls en saving throws' },
    { id: 'guidance',     name: 'Guidance',           bonus: '+1d4',   targets: ['reminder_skill'],                                         note: 'Gooi +1d4 bij één ability check' },
    { id: 'bardic_insp',  name: 'Bardic Inspiration', bonus: '+1d6',   targets: ['reminder_attack','reminder_skill','reminder_saves_all'],   note: 'Gooi +1d6 bij één attack roll, ability check of saving throw (ontvangen van Bard)' },
    { id: 'aura_prot',    name: 'Aura of Protection', bonus: '+CHA',   targets: ['reminder_saves_all'],                                     note: '✦ Gooi +CHA modifier (van de Paladin) extra bij saving throws (binnen 10 ft)' },
    { id: 'magic_wpn1',   name: 'Magic Weapon +1',    bonus: '+1',     targets: ['attack','damage'],                                        note: '+1 op attack rolls en damage' },
    { id: 'magic_wpn2',   name: 'Magic Weapon +2',    bonus: '+2',     targets: ['attack','damage'],                                        note: '+2 op attack rolls en damage' },
  ],
  Barbarian: [
    { id: 'rage',         name: 'Rage',            bonus: '+2',    targets: ['damage','reminder_str_checks'],          note: '+2 damage, advantage op STR checks, resistance bludgeoning/piercing/slashing' },
  ],
  Paladin: [
    { id: 'aura_prot',    name: 'Aura of Protection', bonus: 'CHA', targets: ['saves_all'],                           note: '+CHA modifier op alle saving throws (binnen 10 ft)' },
    { id: 'divine_favor', name: 'Divine Favor',    bonus: '+1d4',  targets: ['reminder_attack'],                      note: 'Gooi +1d4 radiant damage bij weapon hits' },
  ],
  Bard: [
    { id: 'bardic_insp',  name: 'Bardic Inspiration', bonus: '+1d6', targets: ['reminder_attack','reminder_skill','reminder_saves_all'], note: 'Gooi +1d6 bij één attack roll, ability check of saving throw' },
  ],
  Ranger: [
    { id: 'hunters_mark', name: "Hunter's Mark",   bonus: '+1d6',  targets: ['reminder_damage'],                      note: 'Gooi +1d6 extra schade op gemarkeerd target' },
  ],
  Warlock: [
    { id: 'hex',          name: 'Hex',             bonus: '+1d6',  targets: ['reminder_damage'],                      note: '+1d6 necrotic damage, disadvantage op gekozen ability checks' },
  ],
  Druid: [
    { id: 'shillelagh',   name: 'Shillelagh',      bonus: 'WIS',   targets: ['reminder_attack'],                      note: 'Gebruik WIS voor attack/damage met club of quarterstaff' },
  ],
  Wizard: [
    { id: 'mage_armor',   name: 'Mage Armor',      bonus: '13+DEX', targets: ['ac_override'],                         note: 'AC = 13 + DEX modifier (geen armor)' },
  ],
  Sorcerer: [
    { id: 'mage_armor',   name: 'Mage Armor',      bonus: '13+DEX', targets: ['ac_override'],                         note: 'AC = 13 + DEX modifier (geen armor)' },
  ],
  Cleric: [
    { id: 'shield_faith', name: 'Shield of Faith', bonus: '+2',    targets: ['ac'],                                   note: '+2 AC' },
  ],
};

// Build the ordered effect list for the current class:
// class-specific first, then general, deduped by id
function getEffectCatalogue(){
  const cls = state.charClass || '';
  const classEffects = EFFECT_CATALOGUE[cls] || [];
  const general = EFFECT_CATALOGUE.general;
  // Dedupe: class effects first, then general ones not already present
  const seen = new Set(classEffects.map(e => e.id));
  return [...classEffects, ...general.filter(e => !seen.has(e.id))];
}

// Merge catalogue with saved activeEffects state (preserve active flags)
function getSyncedEffects(){
  const catalogue = getEffectCatalogue();
  const saved = state.activeEffects || [];
  const savedMap = Object.fromEntries(saved.map(e => [e.id, e]));
  return catalogue.map(e => ({
    ...e,
    active: savedMap[e.id]?.active || false,
  }));
}


// ════════════════════════════════════════════════════
//   SUBCLASS FEATURES (2024 PHB) — 12 starter subklasses
//   Structuur per subklasse: levels waarop features vrijkomen
//   Elke entry: { name, desc, maxUses, recharge }
//   recharge: 'short' | 'long' | 'turn' | null
// ════════════════════════════════════════════════════
const SUBCLASS_FEATURES_2024 = {

  // ── BARBARIAN ─────────────────────────────────────
  'Path of the Berserker': {
    3: [
      { name: 'Frenzy', desc: 'Als je Reckless Attack gebruikt terwijl je Rage actief is: de eerste keer dat je een creature raakt op je beurt met een STR-gebaseerde aanval, deal je extra schade. Rol een aantal d6\'s gelijk aan je Rage Damage bonus. Zelfde damage type als het wapen.', maxUses: 0 },
    ],
    6: [
      { name: 'Mindless Rage', desc: 'Tijdens Rage ben je immuun voor Charmed en Frightened condition.', maxUses: 0 },
    ],
  },

  // ── BARD ──────────────────────────────────────────
  'College of Lore': {
    3: [
      { name: 'Bonus Proficiencies', desc: 'Proficiency in 3 extra skills naar keuze.', maxUses: 0 },
      { name: 'Cutting Words', desc: 'Reactie: gebruik Bardic Inspiration om een attack roll, ability check of damage roll van een vijand te verlagen met 1d6+. Range 60 ft.', maxUses: 0 },
    ],
    6: [
      { name: 'Magical Discoveries', desc: 'Leer 2 spells van elke spellijst (niet alleen Bard). Tellen als Bard spells.', maxUses: 0 },
    ],
  },

  // ── CLERIC ────────────────────────────────────────
  'Life Domain': {
    3: [
      { name: 'Life Domain Spells', desc: 'Altijd prepared: Bless, Cure Wounds (3), Lesser Restoration (5), Revivify (5). Kosten geen Prepared slot.', maxUses: 0 },
      { name: 'Disciple of Life', desc: 'Als je een healing spell cast: het doelwit herstelt extra HP gelijk aan 2 + het spell level.', maxUses: 0 },
      { name: 'Preserve Life', desc: 'Channel Divinity: verdeel HP over creatures binnen 30 ft. Elke creature max tot halve HP maximum. Totale HP = 5 x Cleric level.', maxUses: 0 },
    ],
    6: [
      { name: 'Blessed Healer', desc: 'Als je een healing spell cast op een ander: herstel ook zelf 2 + spell level HP.', maxUses: 0 },
    ],
  },

  // ── DRUID ─────────────────────────────────────────
  'Circle of the Moon': {
    2: [
      { name: 'Circle Forms', desc: 'Wild Shape: kan combat forms gebruiken. CR max = Druid level / 3 (afgerond omhoog). Kan ook elementals worden vanaf level 10.', maxUses: 0 },
      { name: 'Combat Wild Shape', desc: 'Bonus Action: gebruik Wild Shape in combat. Terwijl in Wild Shape: gebruik Bonus Action om spell slot te verbruiken voor 1d8 HP per level van het slot.', maxUses: 0 },
    ],
    6: [
      { name: 'Elemental Wild Shape', desc: 'Gebruik 2 Wild Shape charges om te transformeren in een Air, Earth, Fire of Water Elemental.', maxUses: 0 },
    ],
  },

  // ── FIGHTER ──────────────────────────────────────
  'Battle Master': {
    3: [
      { name: 'Combat Superiority', desc: 'Superiority Dice: start met 4d8 (stijgt naar 5d10 op level 7, 6d10 op level 15). Herstel na Short of Long Rest.', maxUses: 0 },
      { name: 'Student of War', desc: 'Proficiency in 1 Artisan\'s Tools naar keuze.', maxUses: 0 },
      { name: 'Know Your Enemy', desc: 'Na 1 minuut observeren: weet of vijand beter/slechter/gelijk is in STR, DEX, CON, AC, HP, Fighter levels en/of Superiority Dice.', maxUses: 0 },
    ],
    7: [
      { name: 'Relentless', desc: 'Als je geen Superiority Dice meer hebt bij het gooien van initiatief: herstel 1 Superiority Die.', maxUses: 0 },
    ],
  },

  // ── MONK ─────────────────────────────────────────
  'Warrior of the Open Hand': {
    3: [
      { name: 'Open Hand Technique', desc: 'Na Flurry of Blows hit: kies een effect — (1) Doel maakt DEX save of valt prone, (2) Doel maakt STR save of wordt 15 ft weggeduwd, (3) Doel kan geen Reactions meer nemen tot jouw volgende beurt.', maxUses: 0 },
    ],
    6: [
      { name: 'Wholeness of Body', desc: 'Actie: herstel HP gelijk aan 3 × Monk level. 1× per Long Rest.', maxUses: 1, recharge: 'long' },
    ],
  },

  // ── PALADIN ──────────────────────────────────────
  'Oath of Devotion': {
    3: [
      { name: 'Oath of Devotion Spells', desc: 'Altijd prepared: Protection from Evil and Good (3), Shield of Faith (3), Lesser Restoration (5), Zone of Truth (5).', maxUses: 0 },
      { name: 'Sacred Weapon', desc: 'Channel Divinity: Bonus Action — wapen krijgt +CHA modifier op attack rolls (min +1), genereert bright light 20 ft, counts als magical. Duurt 1 minuut of tot je incapacitated bent.', maxUses: 0 },
    ],
    7: [
      { name: 'Aura of Devotion', desc: 'Jij en friendly creatures binnen 10 ft zijn immuun voor de Charmed condition. Breidt uit naar 30 ft op level 18.', maxUses: 0 },
    ],
  },

  // ── RANGER ───────────────────────────────────────
  'Gloom Stalker': {
    3: [
      { name: 'Gloom Stalker Spells', desc: 'Altijd prepared: Disguise Self (lvl 3). Rope Trick (lvl 5). Fear (lvl 9). Greater Invisibility (lvl 13). Seeming (lvl 17). Kosten geen Prepared slot.', maxUses: 0 },
      { name: 'Dread Ambusher', desc: 'Voeg WIS modifier toe aan Initiative. In eerste ronde combat: +10 ft movement, extra attack met +1d8 damage. 1× per Long Rest.', maxUses: 1, recharge: 'long' },
      { name: 'Umbral Sight', desc: 'Darkvision 60 ft (stapelt). In duisternis: onzichtbaar voor creatures die afhankelijk zijn van darkvision.', maxUses: 0 },
    ],
    7: [
      { name: 'Iron Mind', desc: 'Proficiency in WIS saving throws. Als je die al hebt: kies INT of CHA in plaats daarvan.', maxUses: 0 },
    ],
  },

  // ── ROGUE ─────────────────────────────────────────
  'Thief': {
    3: [
      { name: 'Fast Hands', desc: 'Cunning Action uitgebreid: ook voor Use an Object, thieves\' tools check, of sleight of hand check als Bonus Action.', maxUses: 0 },
      { name: 'Second-Story Work', desc: 'Klimmen kost geen extra movement. Als je rent of springt: voeg DEX modifier toe aan de springafstand.', maxUses: 0 },
    ],
    9: [
      { name: 'Supreme Sneak', desc: 'Advantage op DEX (Stealth) checks als je maximaal halve speed beweegt op dezelfde beurt.', maxUses: 0 },
    ],
  },

  // ── SORCERER ─────────────────────────────────────
  'Draconic Sorcery': {
    3: [
      { name: 'Draconic Resilience', desc: 'HP maximum stijgt met 1 per Sorcerer level. Als je geen armor draagt: AC = 13 + DEX modifier.', maxUses: 0 },
      { name: 'Dragon Speech', desc: 'Je spreekt, leest en schrijft Draconic. Kies een drakenkleuring bij level 1 (bepaalt je damage type voor Draconic features).', maxUses: 0 },
    ],
    6: [
      { name: 'Elemental Affinity', desc: 'Als je een spell cast die schade doet van het type van jouw draconic ancestry: voeg CHA modifier toe aan 1 damage roll. Gebruik 1 Sorcery Point voor resistance tegen dat type voor 1 uur.', maxUses: 0 },
    ],
  },

  // ── WARLOCK ───────────────────────────────────────
  'Fiend Patron': {
    3: [
      { name: 'Fiend Spells', desc: 'Altijd prepared: Burning Hands (1), Command (1), Blindness/Deafness (3), Scorching Ray (3). Kosten geen Spell slot.', maxUses: 0 },
      { name: 'Dark One\'s Blessing', desc: 'Als je een vijand doodt: herstel tijdelijke HP gelijk aan CHA modifier + Warlock level (min 1).', maxUses: 0 },
    ],
    6: [
      { name: 'Dark One\'s Own Luck', desc: 'Als je een ability check of saving throw maakt: voeg 1d10 toe aan de roll. 1× per Short of Long Rest.', maxUses: 1, recharge: 'short' },
    ],
  },

  // ── WIZARD ───────────────────────────────────────
  'Evoker': {
    3: [
      { name: 'Evocation Savant', desc: 'Kosten van kopiëren van Evocation spells in spellbook zijn gehalveerd (goud en tijd).', maxUses: 0 },
      { name: 'Sculpt Spells', desc: 'Als je een Evocation spell cast: kies tot 1 + spell level creatures. Die creatures slagen automatisch op hun saving throw en nemen geen schade bij succes.', maxUses: 0 },
    ],
    6: [
      { name: 'Potent Cantrip', desc: 'Saving throw cantrips doen ook bij succes halve schade.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   BARBARIAN (overige 3)
  // ══════════════════════════════════════════════════

  'Path of the Wild Heart': {
    3: [
      { name: 'Animal Speaker', desc: 'Cast Beast Sense en Speak with Animals als rituals (geen spell slot nodig).', maxUses: 0 },
      { name: 'Rage of the Wilds', desc: 'Als je Rage activeert, kies een dierlijke kracht: Bear (resistance B/P/S), Eagle (Dash als Bonus Action, geen Opportunity Attacks), Wolf (alle vijanden naast jou hebben disadvantage als jij Rages).', maxUses: 0 },
    ],
    6: [
      { name: 'Aspect of the Wilds', desc: 'Kies een permanent aspect: Owl (Darkvision 60ft), Panther (klimmen/zwemmen = normale speed), Salmon (kan niet worden surprised).', maxUses: 0 },
    ],
  },

  'Path of the World Tree': {
    3: [
      { name: 'Vitality of the Tree', desc: 'Terwijl je Raget: als je aanvalt, herstel tijdelijke HP gelijk aan je Proficiency Bonus.', maxUses: 0 },
    ],
    6: [
      { name: 'Branches of the Tree', desc: 'Terwijl je Raget: als een creature binnen 30 ft jou of een ander creature raakt, gebruik Reaction om het aanvallende creature teleporteren naar een lege plek binnen 5 ft van jou. CON save (jouw Rage DC) om te weerstaan.', maxUses: 0 },
    ],
  },

  'Path of the Zealot': {
    3: [
      { name: 'Divine Fury', desc: 'Eerste creature dat je raakt per beurt tijdens Rage: +1d6 + halve Barbarian level extra schade (necrotic of radiant, kies bij level 3).', maxUses: 0 },
      { name: 'Warrior of the Gods', desc: 'Je hebt een pool van 4 d12\'s. Bonus Action: besteed dobbelstenen uit de pool, rol ze en herstel HP gelijk aan het totaal. Pool herstelt bij Long Rest. Stijgt naar 5 op lvl 6, 6 op lvl 12, 7 op lvl 17.', maxUses: 0 },
    ],
    6: [
      { name: 'Fanatical Focus', desc: '1× per Rage: als je een saving throw mislukt, mag je opnieuw rollen (met advantage niet van toepassing).', maxUses: 1, recharge: 'long' },
    ],
  },

  // ══════════════════════════════════════════════════
  //   BARD (overige 3)
  // ══════════════════════════════════════════════════

  'College of Dance': {
    3: [
      { name: 'Dazzling Footwork', desc: 'Terwijl je geen armor draagt: AC = 10 + DEX mod + CHA mod. Unarmed Strikes doen 1d6 bludgeoning. Na Unarmed Strike hit: Bonus Action om Shove of Disengage te doen.', maxUses: 0 },
      { name: 'Inspiring Movement', desc: 'Als een creature dat jouw Bardic Inspiration heeft een move maakt: ze kunnen hun inspiration die beurt gebruiken om jou of een ally 5 ft te verplaatsen (geen Opportunity Attack).', maxUses: 0 },
    ],
    6: [
      { name: 'Tandem Footwork', desc: 'Als je Bardic Inspiration gooit: alle vriendelijke creatures binnen 60 ft die jou kunnen zien (niet jijzelf) voegen het resultaat toe aan hun Initiative voor de rest van het gevecht.', maxUses: 0 },
    ],
  },

  'College of Glamour': {
    3: [
      { name: 'Beguiling Magic', desc: 'Na het casten van een Enchantment of Illusion spell: gebruik Bonus Action om Bardic Inspiration te geven aan een creature binnen 60 ft. Dat creature moet een WIS save maken of worden Charmed tot einde van je volgende beurt.', maxUses: 0 },
      { name: 'Mantle of Inspiration', desc: 'Bonus Action: gebruik Bardic Inspiration — geef elke ally binnen 60 ft tijdelijke HP gelijk aan de inspiration roll. Ze mogen ook meteen 1 Reaction gebruiken om tot hun speed te bewegen.', maxUses: 0 },
    ],
    6: [
      { name: 'Mantle of Majesty', desc: '1 minuut concentratie: cast Command als Bonus Action elke beurt (geen slot nodig). Bonus: elke ally die een Bardic Inspiration van jou gebruikt, voegt jouw CHA mod toe aan de roll. 1× per Long Rest.', maxUses: 1, recharge: 'long' },
    ],
  },

  'College of Valor': {
    3: [
      { name: 'Combat Inspiration', desc: 'Bardic Inspiration kan nu ook worden gebruikt voor: +inspiration roll op een wapenattack roll, of als Reaction op een schade roll om schade te verminderen.', maxUses: 0 },
      { name: 'Martial Training', desc: 'Proficiency in medium armor, shields en martial weapons.', maxUses: 0 },
    ],
    6: [
      { name: 'Extra Attack', desc: 'Attack actie: 2 attacks in plaats van 1.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   CLERIC (overige 3)
  // ══════════════════════════════════════════════════

  'Light Domain': {
    3: [
      { name: 'Light Domain Spells', desc: 'Altijd prepared: Burning Hands (1), Faerie Fire (1), Scorching Ray (3), See Invisibility (3).', maxUses: 0 },
      { name: 'Warding Flare', desc: 'Reaction: als een creature binnen 30 ft dat je kan zien jou of iemand anders aanvalt, omhul het met licht — het heeft disadvantage op die attack roll. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
      { name: 'Radiance of the Dawn', desc: 'Channel Divinity: actie — magical darkness binnen 30 ft wordt verdreven. Alle vijanden binnen 30 ft: CON save (jouw Spell Save DC) of 2d10 + Cleric level radiant schade (helft bij succes).', maxUses: 0 },
    ],
    6: [
      { name: 'Improved Flare', desc: 'Warding Flare: je kan nu ook anderen beschermen (niet alleen jezelf) als trigger voor de Reaction.', maxUses: 0 },
    ],
  },

  'Trickery Domain': {
    3: [
      { name: 'Trickery Domain Spells', desc: 'Altijd prepared: Charm Person (1), Disguise Self (1), Mirror Image (3), Pass without Trace (3).', maxUses: 0 },
      { name: 'Blessing of the Trickster', desc: 'Actie: raak een willing creature aan — het heeft advantage op DEX (Stealth) checks voor 1 uur. 1 creature tegelijk.', maxUses: 0 },
      { name: 'Invoke Duplicity', desc: 'Channel Divinity: Bonus Action — schep een illusie van jezelf binnen 30 ft (concentratie, 1 min). Bonus Action om hem 30 ft te verplaatsen. Als jij aanvalt op een creature naast de illusie: advantage. Spells kunnen van zijn locatie worden gecast.', maxUses: 0 },
    ],
    6: [
      { name: 'Cloak of Shadows', desc: 'Channel Divinity: Bonus Action — je wordt Invisible tot einde van je volgende beurt (eindigt als je aanvalt of een spell cast).', maxUses: 0 },
    ],
  },

  'War Domain': {
    3: [
      { name: 'War Domain Spells', desc: 'Altijd prepared: Guiding Bolt, Magic Weapon, Shield of Faith, Spiritual Weapon (lvl 3). Crusader\'s Mantle, Spirit Guardians (lvl 5). Fire Shield, Freedom of Movement (lvl 7). Hold Monster, Steel Wind Strike (lvl 9).', maxUses: 0 },
      { name: 'War Priest', desc: 'Als je de Attack actie gebruikt: maak 1 extra wapenattack als Bonus Action. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
      { name: 'Guided Strike', desc: 'Channel Divinity: als jij of een creature binnen 30 ft een attack roll mist, voeg +10 toe aan de roll. Voor een ander creature\'s aanval: kost je Reaction.', maxUses: 0 },
    ],
    6: [
      { name: "War God\'s Blessing", desc: 'Als een ally binnen 30 ft een attack roll maakt: Reaction om Channel Divinity te gebruiken — geef die ally +10 op de roll.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   DRUID (overige 3)
  // ══════════════════════════════════════════════════

  'Circle of the Land': {
    2: [
      { name: 'Land\'s Aid', desc: 'Bonus Action: kies een punt binnen 60 ft — alle vijanden in 10 ft sphere: CON save of 2d6 necrotic. Alle vrienden in sphere: herstel 2d6 HP. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
      { name: 'Natural Recovery', desc: 'Na Short Rest: herstel spell slots tot totaal max level = ceil(Druid level/2). 1× per Long Rest. Ook: leer 2 extra spells van jouw land-type die altijd prepared zijn.', maxUses: 0 },
    ],
    6: [
      { name: 'Natural Recovery (uitgebreid)', desc: 'Je land-spells (afhankelijk van gekozen terrein bij level 3: Arctic, Coast, Desert, Forest, Grassland, Mountain, Swamp, Underdark) zijn altijd prepared en kosten geen slot.', maxUses: 0 },
    ],
  },

  'Circle of the Sea': {
    3: [
      { name: 'Wrath of the Sea', desc: 'Als je Wild Shape gebruikt: maak een watergolf — alle creatures in een 5 ft straal: CON save of 2d6 thunder + prone. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
      { name: 'Ocean\'s Gift', desc: 'Altijd prepared: Fog Cloud, Thunderwave (3). Ademhalen onder water. Zwemsnelheid = normale speed.', maxUses: 0 },
    ],
    6: [
      { name: 'Aquatic Affinity', desc: 'Je Wild Shape forms krijgen een zwemsnelheid gelijk aan hun normale speed (als ze die niet al hadden). Kan ook aquatische dieren kiezen voor Wild Shape ongeacht hun CR.', maxUses: 0 },
    ],
  },

  'Circle of the Stars': {
    2: [
      { name: 'Star Map', desc: 'Magische ster-kaart (kan niet kwijtraken — herschiep gratis na Short Rest). Mee: altijd prepared Guidance en Guiding Bolt. Guiding Bolt casten: Proficiency Bonus × gratis per Long Rest.', maxUses: 2, recharge: 'long' },
      { name: 'Starry Form', desc: 'Wild Shape alternatief: licht op als constellatie (geen vorm wisseling). Kies Archer (Bonus Action: Radiant 1d8+WIS mod aanval op 60 ft), Chalice (healing spell cast: ook jezelf 1d8+WIS mod HP), of Dragon (INT/WIS saves: add 1d4).', maxUses: 0 },
    ],
    6: [
      { name: 'Cosmic Omen', desc: 'Na Long Rest: gooi d6 — even = Weal, oneven = Woe. Reaction: Weal voegt 1d6 toe aan een ally\'s roll, Woe trekt 1d6 af van een vijand\'s roll. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
    ],
  },

  // ══════════════════════════════════════════════════
  //   FIGHTER (overige 3)
  // ══════════════════════════════════════════════════

  'Champion': {
    3: [
      { name: 'Improved Critical', desc: 'Aanvallen doen een critical hit op een roll van 19 of 20 (in plaats van alleen 20).', maxUses: 0 },
      { name: 'Remarkable Athlete', desc: 'Voeg halve Proficiency Bonus (afgerond omhoog) toe aan STR/DEX/CON checks waarbij je nog geen proficiency hebt. Running jump afstand stijgt met STR mod (in feet).', maxUses: 0 },
    ],
    7: [
      { name: 'Additional Fighting Style', desc: 'Leer een tweede Fighting Style naar keuze.', maxUses: 0 },
    ],
  },

  'Eldritch Knight': {
    3: [
      { name: 'Spellcasting', desc: 'INT spellcasting. Beperkt aantal spells (voornamelijk Abjuration en Evocation). Spell slots schalen langzamer dan een Wizard. Zie PHB tabel voor slots per level.', maxUses: 0 },
      { name: 'Weapon Bond', desc: 'Ritueel (1 uur): bind tot 2 wapens. Gebonden wapen kan nooit worden disarmed. Teleporteer een gebonden wapen naar je hand als Bonus Action (ook over grote afstanden).', maxUses: 0 },
    ],
    7: [
      { name: 'War Magic', desc: 'Als je de Attack actie gebruikt: cast eerst 1 cantrip (als Bonus Action) — daarna maak je de attack als onderdeel van dezelfde beurt.', maxUses: 0 },
    ],
  },

  'Psi Warrior': {
    3: [
      { name: 'Psionic Power', desc: 'Psionic Energy Dice (PED): aantal gelijk aan dubbele Proficiency Bonus, herstel na Long Rest (of 1 gratis na Short Rest). Protections: Reaction — verlaag schade voor jezelf of ally binnen 30 ft met de PED roll. Psionic Strike: na hit, spend 1 PED — extra Force schade = PED + INT mod.', maxUses: 0 },
      { name: 'Telekinetic Movement', desc: 'Actie: verplaats 1 Large of kleiner object of willing creature binnen 30 ft tot 30 ft (geen PED kosten). Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
    ],
    7: [
      { name: 'Telekinetic Adept', desc: 'Psi-Powered Leap: Bonus Action — vlieg tot dubbele speed (1 beurt). Telekinetic Thrust: na Psionic Strike hit — doel maakt STR save of valt prone of wordt 10 ft teruggegooid.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   MONK (overige 3)
  // ══════════════════════════════════════════════════

  'Warrior of Mercy': {
    3: [
      { name: 'Hand of Harm', desc: 'Als je een Unarmed Strike raakt: spend 1 Ki — extra necrotic schade = 1d6 + WIS mod. Doel moet CON save maken of Poisoned zijn tot einde van zijn volgende beurt. 1× per beurt.', maxUses: 0 },
      { name: 'Hand of Healing', desc: 'Bonus Action: raak een creature aan — herstel HP = 1d6 + WIS mod. Kost 1 Ki (Flurry of Blows: gratis als onderdeel van die actie). Kan ook Blinded, Deafened, Paralyzed, Poisoned of Stunned verwijderen.', maxUses: 0 },
      { name: 'Implements of Mercy', desc: 'Proficiency in Insight en Medicine. Je hebt een healer\'s kit. Je draagt een macaber masker — onderdeel van je subklasse-identiteit.', maxUses: 0 },
    ],
    6: [
      { name: 'Physician\'s Touch', desc: 'Hand of Healing: kan nu ook een Curse, Disease, Poison, Blinded of Deafened conditie verwijderen. Hand of Harm: doel is nu ook Poisoned voor 1 minuut (CON save om te weerstaan aan einde van elke beurt).', maxUses: 0 },
    ],
  },

  'Warrior of Shadow': {
    3: [
      { name: 'Shadow Arts', desc: 'Spend 2 Ki: cast Darkness, Darkvision, Pass without Trace of Silence (geen spell slot nodig). Leer ook de Minor Illusion cantrip (gratis, telt niet als een spell known).', maxUses: 0 },
    ],
    6: [
      { name: 'Shadow Step', desc: 'Terwijl je in dim light of darkness staat: Bonus Action — teleporteer tot 60 ft naar een andere plek in dim light/darkness. Eerste Unarmed Strike daarna heeft advantage.', maxUses: 0 },
    ],
  },

  'Warrior of the Elements': {
    3: [
      { name: 'Elemental Attunement', desc: 'Bonus Action (1 Ki): kies Aarde, Lucht, Vuur of Water — voor 10 minuten: je Unarmed Strikes doen het elementaire type schade, je Reach stijgt met 5 ft, en je krijgt een elementaire speciale eigenschap.', maxUses: 0 },
      { name: 'Manipulate Elements', desc: 'Leer de Elementalism cantrip. Spend 1 Ki: cast Burning Hands, Thunderwave, Stone Shape of Fog Cloud (no slot).', maxUses: 0 },
    ],
    6: [
      { name: 'Elemental Burst', desc: 'Spend 2 Ki: alle creatures in een 20 ft cone of 20 ft sphere (kies bij gebruik) moeten DEX save maken — 3d6 elementaire schade bij mislukking, helft bij succes.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   PALADIN (overige 3)
  // ══════════════════════════════════════════════════

  'Oath of Glory': {
    3: [
      { name: 'Oath of Glory Spells', desc: 'Altijd prepared: Guiding Bolt (1), Heroism (1), Enhance Ability (3), Magic Weapon (3).', maxUses: 0 },
      { name: 'Inspiring Smite', desc: 'Na het casten van Divine Smite: verdeel tijdelijke HP gelijk aan 2d8 + Paladin level over jezelf en allies binnen 30 ft (verdeel naar eigen inzicht).', maxUses: 0 },
      { name: 'Peerless Athlete', desc: 'Channel Divinity: Bonus Action — 1 uur advantage op STR (Athletics) en DEX (Acrobatics) checks. Jump afstand verdubbeld. Carry/push/drag/lift vermenigvuldigt met 10.', maxUses: 0 },
    ],
    7: [
      { name: 'Aura of Alacrity', desc: 'Jouw loopsnelheid stijgt met 10 ft. Vriendelijke creatures die naast jou beginnen aan hun beurt stijgen ook 10 ft snelheid die beurt.', maxUses: 0 },
    ],
  },

  'Oath of the Ancients': {
    3: [
      { name: 'Oath of the Ancients Spells', desc: 'Altijd prepared: Ensnaring Strike (1), Speak with Animals (1), Misty Step (3), Moonbeam (3).', maxUses: 0 },
      { name: 'Nature\'s Wrath', desc: 'Channel Divinity: actie — vines rijzen op, een creature binnen 10 ft maakt STR of DEX save of wordt Restrained. Herhaalt save aan einde van elke beurt.', maxUses: 0 },
      { name: 'Turn the Faithless', desc: 'Channel Divinity: actie — fey en fiends binnen 30 ft die jou kunnen horen/zien moeten WIS save maken of worden Turned voor 1 minuut.', maxUses: 0 },
    ],
    7: [
      { name: 'Aura of Warding', desc: 'Jij en vriendelijke creatures binnen 10 ft hebben resistance tegen schade van spells. Breidt uit naar 30 ft op level 18.', maxUses: 0 },
    ],
  },

  'Oath of Vengeance': {
    3: [
      { name: 'Oath of Vengeance Spells', desc: 'Altijd prepared: Bane (1), Hunter\'s Mark (1), Hold Person (3), Misty Step (3).', maxUses: 0 },
      { name: 'Vow of Enmity', desc: 'Channel Divinity: Bonus Action — kies een creature binnen 10 ft. Advantage op alle attack rolls tegen dat creature voor 1 minuut.', maxUses: 0 },
      { name: 'Relentless Avenger', desc: 'Als je een Opportunity Attack raakt: beweeg tot halve speed als Bonus Action (geen Opportunity Attacks).', maxUses: 0 },
    ],
    7: [
      { name: 'Aura of Hate', desc: 'Jij en vriendelijke fiends en undead binnen 10 ft voegen jouw CHA mod toe aan melee weapon attack damage. Breidt uit naar 30 ft op level 18.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   RANGER (overige 3)
  // ══════════════════════════════════════════════════

  'Beast Master': {
    3: [
      { name: 'Primal Companion', desc: 'Bind een Bestial Spirit (Beast of the Land, Sea of Sky — kies per Long Rest). Het handelt op jouw initiatief, jij commando\'s als Bonus Action. HP = 5 × Ranger level. Als het sterft: herstel het na Short of Long Rest.', maxUses: 0 },
    ],
    7: [
      { name: 'Exceptional Training', desc: 'Jouw Primal Companion kan nu de Dash, Disengage, Dodge of Help actie uitvoeren als jij dat als Bonus Action commando\'t (in plaats van altijd Attack). Zijn aanvallen tellen als magical.', maxUses: 0 },
    ],
  },

  'Fey Wanderer': {
    3: [
      { name: 'Fey Wanderer Spells', desc: 'Altijd prepared: Charm Person (1), Misty Step (3). Extra spells per level stijgen mee.', maxUses: 0 },
      { name: 'Dreadful Strikes', desc: 'Melee of ranged weapon attacks: voeg 1d4 psychic schade toe (1× per beurt per creature). Stijgt naar 1d6 op level 11.', maxUses: 0 },
      { name: 'Otherworldly Glamour', desc: 'Voeg WIS mod toe aan CHA checks (als WIS mod hoger is dan CHA mod). Proficiency in Deception, Performance of Persuasion (keuze).', maxUses: 0 },
    ],
    7: [
      { name: 'Beguiling Twist', desc: 'Reactie: als een creature binnen 120 ft slaagt voor een Charmed of Frightened saving throw, redirect die energie naar een ander creature — dat creature maakt WIS save of is Charmed of Frightened voor 1 minuut.', maxUses: 0 },
    ],
  },

  'Hunter': {
    3: [
      { name: 'Hunter\'s Prey', desc: 'Kies één optie: Colossus Slayer (1× per beurt extra 1d8 schade bij al gewond doel), Giant Killer (Reaction: aanval terug als Large+ creature jou aanvalt), Horde Breaker (1× per beurt extra aanval op aanliggend creature naast eerste target).', maxUses: 0 },
    ],
    7: [
      { name: 'Defensive Tactics', desc: 'Kies één optie: Escape the Horde (Opportunity Attacks op jou hebben disadvantage), Multiattack Defense (+4 AC na eerste hit in een ronde), Steel Will (advantage op saves vs Frightened).', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   ROGUE (overige 3)
  // ══════════════════════════════════════════════════

  'Arcane Trickster': {
    3: [
      { name: 'Spellcasting', desc: 'INT spellcasting. Beperkt aantal spells — voornamelijk Enchantment en Illusion (2 vrij te kiezen). Zie PHB tabel voor slots per level.', maxUses: 0 },
      { name: 'Mage Hand Legerdemain', desc: 'Mage Hand cantrip is invisibel. Bonus Action: bestuur de hand om te Sleight of Hand, pick pockets of een object te manipuleren — gebruik jouw Sleight of Hand bonus. Kan ook traps disarmen en sloten openen op afstand.', maxUses: 0 },
    ],
    9: [
      { name: 'Magical Ambush', desc: 'Als je Invisible bent als je een spell cast: het doel heeft disadvantage op de eerste saving throw die beurt.', maxUses: 0 },
    ],
  },

  'Assassin': {
    3: [
      { name: 'Assassinate', desc: 'Advantage op attacks tegen creatures die nog niet aan de beurt zijn geweest. Als je raakt voor iemand zijn eerste beurt: het is een automatic critical hit.', maxUses: 0 },
      { name: 'Assassin\'s Tools', desc: 'Proficiency in Disguise Kit en Poisoner\'s Kit.', maxUses: 0 },
    ],
    9: [
      { name: 'Infiltration Expertise', desc: 'Maak een valse identiteit aan (7 dagen werk). Zolanmg je die identiteit draagt: gaan NPCs standaard uit dat je echt bent (tenzij ze reden hebben om te twijfelen).', maxUses: 0 },
    ],
  },

  'Soulknife': {
    3: [
      { name: 'Psychic Blades', desc: 'Manifest psionic blades als Bonus Action: finesse, thrown (60 ft), 1d6 psychic schade. Verschijnen en verdwijnen per aanval (geen ammo). Twee-weapon fighting werkt ermee (als bonus action tweede aanval).', maxUses: 0 },
      { name: 'Psionic Power', desc: 'Psionic Energy Dice (PED): Proficiency Bonus × d6. Herstel na Long Rest (1 gratis per Short Rest). Psi-Bolstered Knack: voeg PED toe aan een mislukte ability check (na de roll). Psychic Whispers: telepathisch communiceren met aantal creatures = PED roll voor 1 uur.', maxUses: 0 },
    ],
    9: [
      { name: 'Soul Blades', desc: 'Homing Strikes: miss met Psychic Blade — spend 1 PED, voeg het toe aan de attack roll (kan hit veranderen). Psychic Teleportation: Bonus Action — throw Psychic Blade tot 60 ft en teleporteer ernaartoe (spend 1 PED).', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   SORCERER (overige 3)
  // ══════════════════════════════════════════════════

  'Aberrant Sorcery': {
    3: [
      { name: 'Telepathic Speech', desc: 'Bonus Action: verbind mentaal met 1 creature binnen 30 ft voor INT + Sorcerer level minuten. Jullie kunnen telepathisch communiceren zolang ze in dezelfde dimensie zijn.', maxUses: 0 },
      { name: 'Aberrant Spells', desc: 'Altijd prepared: Arms of Hadar (1), Dissonant Whispers (1), Calm Emotions (3), Detect Thoughts (3).', maxUses: 0 },
    ],
    6: [
      { name: 'Psionic Sorcery', desc: 'Als je een Aberrant spell cast: spend Sorcery Points gelijk aan het spell level in plaats van een spell slot. Als je dat doet: geen verbal/somatic components nodig.', maxUses: 0 },
    ],
  },

  'Clockwork Sorcery': {
    3: [
      { name: 'Clockwork Spells', desc: 'Altijd prepared: Alarm (1), Protection from Evil and Good (1), Aid (3), Lesser Restoration (3).', maxUses: 0 },
      { name: 'Restore Balance', desc: 'Reaction: als een creature binnen 60 ft advantage of disadvantage krijgt op een roll, annuleer dat effect. Proficiency Bonus × per Long Rest.', maxUses: 2, recharge: 'long' },
    ],
    6: [
      { name: 'Bastion of Law', desc: 'Spend 1-5 Sorcery Points als actie: geef een creature binnen 30 ft een magisch schild van 1d8 per gespendeerd punt als "ward". Elk punt vervangt 1 schade. Duurt tot Long Rest of ward leeg is.', maxUses: 0 },
    ],
  },

  'Wild Magic Sorcery': {
    3: [
      { name: 'Wild Magic Surge', desc: 'Als je een Sorcerer spell van level 1+ cast: DM kan je vragen een d20 te gooien. Bij een 1: gooi op de Wild Magic Surge tabel (PHB) — onvoorspelbare magische effecten.', maxUses: 0 },
      { name: 'Tides of Chaos', desc: 'Advantage op 1 attack roll, ability check of saving throw. Na gebruik triggert Wild Magic Surge automatisch bij volgende spell. 1× per Long Rest (tenzij surge getriggerd).', maxUses: 1, recharge: 'long' },
    ],
    6: [
      { name: 'Bend Luck', desc: 'Spend 2 Sorcery Points als Reaction: voeg 1d4 toe of trek 1d4 af van een attack roll, ability check of saving throw van een creature dat je kan zien.', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   WARLOCK (overige 3)
  // ══════════════════════════════════════════════════

  'Archfey Patron': {
    3: [
      { name: 'Archfey Spells', desc: 'Altijd prepared: Faerie Fire (1), Sleep (1), Calm Emotions (3), Phantasmal Force (3).', maxUses: 0 },
      { name: 'Steps of the Fey', desc: 'Misty Step gratis Proficiency Bonus × per Long Rest. Na het casten: kies een extra effect: Refreshing Step (jijzelf of iemand die je ziet: 1d10 tijdelijke HP) of Taunting Step (het doel maakt WIS save of heeft disadvantage op attacks die niet jou treffen, 1 beurt).', maxUses: 2, recharge: 'long' },
    ],
    6: [
      { name: 'Misty Escape', desc: 'Reaction als je schade neemt: cast Misty Step (geen slot of gratis gebruik nodig) en word Invisible tot einde van je volgende beurt of tot je aanvalt/een spell cast. 1× per Short of Long Rest.', maxUses: 1, recharge: 'short' },
    ],
  },

  'Celestial Patron': {
    3: [
      { name: 'Celestial Spells', desc: 'Altijd prepared: Cure Wounds (1), Guiding Bolt (1), Lesser Restoration (3), Flaming Sphere (3). Leer ook Light en Sacred Flame cantrips (gratis, tellen niet mee met Warlock cantrip limit).', maxUses: 0 },
      { name: 'Healing Light', desc: 'Pool van d6\'s = 1 + Warlock level. Bonus Action: herstel HP bij een creature binnen 60 ft — spend tot 5d6, herstel dat aantal. Herstel pool na Long Rest.', maxUses: 0 },
    ],
    6: [
      { name: 'Radiant Soul', desc: 'Resistance vs Radiant schade. Als je een spell cast die Fire of Radiant schade doet: voeg CHA mod toe aan 1 damage roll van die spell.', maxUses: 0 },
    ],
  },

  'Great Old One Patron': {
    3: [
      { name: 'Great Old One Spells', desc: 'Altijd prepared: Dissonant Whispers (1), Hideous Laughter (1), Detect Thoughts (3), Phantasmal Force (3).', maxUses: 0 },
      { name: 'Awakened Mind', desc: 'Telepathisch communiceren met elk creature binnen 30 ft dat een taal spreekt. Het hoeft dezelfde taal niet te spreken. Tweerichtingsverkeer als het creature dat wil.', maxUses: 0 },
      { name: 'Psychic Spells', desc: 'Als je een Warlock spell cast: je kan de verbal component vervangen door een telepathische component (geen geluid). Handig bij silence of stealth.', maxUses: 0 },
    ],
    6: [
      { name: 'Clairvoyant Combatant', desc: 'Als je Awakened Mind gebruikt: dat creature heeft disadvantage op saves vs jouw spells. Je leert ook de Detect Thoughts spell (telt niet mee met spells known).', maxUses: 0 },
    ],
  },

  // ══════════════════════════════════════════════════
  //   WIZARD (overige 3)
  // ══════════════════════════════════════════════════

  'Abjurer': {
    3: [
      { name: 'Abjuration Savant', desc: 'Kosten van kopiëren van Abjuration spells in spellbook zijn gehalveerd (goud en tijd).', maxUses: 0 },
      { name: 'Arcane Ward', desc: 'Als je een Abjuration spell van level 1+ cast: creëer/herstel een magisch schild met HP = dubbele Wizard level + INT mod. Als je schade neemt: ward absorbeert eerst. Herstel ward door Abjuration spells te casten (ward HP + 2× spell level). Ward verdwijnt niet bij Long Rest.', maxUses: 0 },
    ],
    6: [
      { name: 'Projected Ward', desc: 'Als jouw Arcane Ward actief is en een ally binnen 30 ft schade neemt: Reaction om de ward die schade te laten absorberen in plaats van de ally.', maxUses: 0 },
    ],
  },

  'Diviner': {
    3: [
      { name: 'Divination Savant', desc: 'Kosten van kopiëren van Divination spells in spellbook zijn gehalveerd (goud en tijd).', maxUses: 0 },
      { name: 'Portent', desc: 'Na Long Rest: gooi 2d20 en noteer de resultaten. Vóór einde van de volgende Long Rest: vervang een attack roll, saving throw of ability check (van jou of een creature dat je kan zien) door één van je Portent rolls. Kies voor of na de werkelijke roll.', maxUses: 2, recharge: 'long' },
    ],
    6: [
      { name: 'Expert Divination', desc: 'Als je een Divination spell van level 2+ cast met een slot: herstel automatisch een gebruikt spell slot van level lager dan de gecastte spell (max level 5).', maxUses: 0 },
    ],
  },

  'Illusionist': {
    3: [
      { name: 'Illusion Savant', desc: 'Kosten van kopiëren van Illusion spells in spellbook zijn gehalveerd (goud en tijd).', maxUses: 0 },
      { name: 'Improved Minor Illusion', desc: 'Leer Minor Illusion cantrip (gratis). Als je hem cast: maak zowel een geluid áls een beeld (normaal één van de twee).', maxUses: 0 },
    ],
    6: [
      { name: 'Malleable Illusions', desc: 'Terwijl je een Illusion spell die concentratie vereist onderhoudt: actie om een instantie van die illusie te wijzigen (bijv. andere locatie, ander uiterlijk) zonder de spell opnieuw te casten.', maxUses: 0 },
    ],
  },


};

// ── ARMOR DATA (PHB 2024) ──────────────────────────
const ARMOR_DATA = [
  // Light armor
  { name:'Padded',          type:'light',  baseAC:11, dexCap:null,  strReq:0,  stealthy:false },
  { name:'Leather',         type:'light',  baseAC:11, dexCap:null,  strReq:0,  stealthy:true  },
  { name:'Studded Leather', type:'light',  baseAC:12, dexCap:null,  strReq:0,  stealthy:true  },
  // Medium armor
  { name:'Hide',            type:'medium', baseAC:12, dexCap:2,     strReq:0,  stealthy:true  },
  { name:'Chain Shirt',     type:'medium', baseAC:13, dexCap:2,     strReq:0,  stealthy:true  },
  { name:'Scale Mail',      type:'medium', baseAC:14, dexCap:2,     strReq:0,  stealthy:false },
  { name:'Breastplate',     type:'medium', baseAC:14, dexCap:2,     strReq:0,  stealthy:true  },
  { name:'Half Plate',      type:'medium', baseAC:15, dexCap:2,     strReq:0,  stealthy:false },
  // Heavy armor
  { name:'Ring Mail',       type:'heavy',  baseAC:14, dexCap:0,     strReq:0,  stealthy:false },
  { name:'Chain Mail',      type:'heavy',  baseAC:16, dexCap:0,     strReq:13, stealthy:false },
  { name:'Splint',          type:'heavy',  baseAC:17, dexCap:0,     strReq:15, stealthy:false },
  { name:'Plate',           type:'heavy',  baseAC:18, dexCap:0,     strReq:15, stealthy:false },
  // Geen armor
  { name:'Ongewapend',      type:'none',   baseAC:10, dexCap:null,  strReq:0,  stealthy:true  },
];

// Armor proficiency per klasse (PHB 2024)
const CLASS_ARMOR_PROF = {
  'Barbarian': ['light','medium','shield'],
  'Bard':      ['light'],
  'Cleric':    ['light','medium','heavy','shield'],
  'Druid':     ['light','medium','shield'],
  'Fighter':   ['light','medium','heavy','shield'],
  'Monk':      [],
  'Paladin':   ['light','medium','heavy','shield'],
  'Ranger':    ['light','medium','shield'],
  'Rogue':     ['light'],
  'Sorcerer':  [],
  'Warlock':   ['light'],
  'Wizard':    [],
};

// ════════════════════════════════════════════════════
//   WEAPON DATA (2024 PHB)
//   name, damage, type (voor GWM/Sharpshooter), mastery
// ════════════════════════════════════════════════════
const WEAPON_DATA = [
  // ── Simple Melee ──
  { name:'Club',           damage:'1d4',  type:'melee',           mastery:'Slow',   group:'Simple Melee' },
  { name:'Dagger',         damage:'1d4',  type:'finesse melee',   mastery:'Nick',   group:'Simple Melee' },
  { name:'Greatclub',      damage:'1d8',  type:'melee',           mastery:'Push',   group:'Simple Melee' },
  { name:'Handaxe',        damage:'1d6',  type:'melee',           mastery:'Vex',    group:'Simple Melee' },
  { name:'Javelin',        damage:'1d6',  type:'melee',           mastery:'Slow',   group:'Simple Melee' },
  { name:'Light Hammer',   damage:'1d4',  type:'melee',           mastery:'Nick',   group:'Simple Melee' },
  { name:'Mace',           damage:'1d6',  type:'melee',           mastery:'Sap',    group:'Simple Melee' },
  { name:'Quarterstaff',   damage:'1d6',  type:'melee',           mastery:'Topple', group:'Simple Melee' },
  { name:'Sickle',         damage:'1d4',  type:'melee',           mastery:'Nick',   group:'Simple Melee' },
  { name:'Spear',          damage:'1d6',  type:'melee',           mastery:'Sap',    group:'Simple Melee' },
  // ── Simple Ranged ──
  { name:'Light Crossbow', damage:'1d8',  type:'ranged',          mastery:'Slow',   group:'Simple Ranged' },
  { name:'Dart',           damage:'1d4',  type:'finesse ranged',  mastery:'Vex',    group:'Simple Ranged' },
  { name:'Shortbow',       damage:'1d6',  type:'ranged',          mastery:'Vex',    group:'Simple Ranged' },
  { name:'Sling',          damage:'1d4',  type:'ranged',          mastery:'Slow',   group:'Simple Ranged' },
  // ── Martial Melee ──
  { name:'Battleaxe',      damage:'1d8',  type:'melee',           mastery:'Topple', group:'Martial Melee' },
  { name:'Flail',          damage:'1d8',  type:'melee',           mastery:'Sap',    group:'Martial Melee' },
  { name:'Glaive',         damage:'1d10', type:'heavy melee',     mastery:'Graze',  group:'Martial Melee' },
  { name:'Greataxe',       damage:'1d12', type:'heavy melee',     mastery:'Cleave', group:'Martial Melee' },
  { name:'Greatsword',     damage:'2d6',  type:'heavy melee',     mastery:'Graze',  group:'Martial Melee' },
  { name:'Halberd',        damage:'1d10', type:'heavy melee',     mastery:'Cleave', group:'Martial Melee' },
  { name:'Lance',          damage:'1d10', type:'melee',           mastery:'Topple', group:'Martial Melee' },
  { name:'Longsword',      damage:'1d8',  type:'melee',           mastery:'Sap',    group:'Martial Melee' },
  { name:'Maul',           damage:'2d6',  type:'heavy melee',     mastery:'Topple', group:'Martial Melee' },
  { name:'Morningstar',    damage:'1d8',  type:'melee',           mastery:'Sap',    group:'Martial Melee' },
  { name:'Pike',           damage:'1d10', type:'heavy melee',     mastery:'Push',   group:'Martial Melee' },
  { name:'Rapier',         damage:'1d8',  type:'finesse melee',   mastery:'Vex',    group:'Martial Melee' },
  { name:'Scimitar',       damage:'1d6',  type:'finesse melee',   mastery:'Nick',   group:'Martial Melee' },
  { name:'Shortsword',     damage:'1d6',  type:'finesse melee',   mastery:'Vex',    group:'Martial Melee' },
  { name:'Trident',        damage:'1d8',  type:'melee',           mastery:'Topple', group:'Martial Melee' },
  { name:'War Pick',       damage:'1d8',  type:'melee',           mastery:'Sap',    group:'Martial Melee' },
  { name:'Warhammer',      damage:'1d8',  type:'melee',           mastery:'Push',   group:'Martial Melee' },
  { name:'Whip',           damage:'1d4',  type:'finesse melee',   mastery:'Slow',   group:'Martial Melee' },
  // ── Martial Ranged ──
  { name:'Blowgun',        damage:'1',    type:'ranged',          mastery:'Vex',    group:'Martial Ranged' },
  { name:'Hand Crossbow',  damage:'1d6',  type:'ranged',          mastery:'Vex',    group:'Martial Ranged' },
  { name:'Heavy Crossbow', damage:'1d10', type:'heavy ranged',    mastery:'Push',   group:'Martial Ranged' },
  { name:'Longbow',        damage:'1d8',  type:'heavy ranged',    mastery:'Slow',   group:'Martial Ranged' },
  { name:'Musket',         damage:'1d12', type:'heavy ranged',    mastery:'Slow',   group:'Martial Ranged' },
  { name:'Pistol',         damage:'1d10', type:'ranged',          mastery:'Vex',    group:'Martial Ranged' },
];

// ════════════════════════════════════════════════════
//   FEAT EFFECTS — automatische doorrekening
//   Koppelt feat-namen aan concrete numerieke bonussen
//   die het Active Effects / berekeningen-systeem kan gebruiken.
//   targets volgt dezelfde conventie als EFFECT_CATALOGUE:
//     initiative, ac, passive_perception, passive_investigation,
//     hp_per_level, speed, damage_heavy, damage_ranged,
//     medium_dex_cap
// ════════════════════════════════════════════════════
const FEAT_EFFECTS = {
  'Alert':                { targets: ['initiative'],              bonus: 5,  note: '+5 Initiative' },
  'Tough':                { targets: ['hp_per_level'],            bonus: 2,  note: '+2 HP per level' },
  'Observant':            { targets: ['passive_perception','passive_investigation'], bonus: 5, note: '+5 Passive Perception & Investigation' },
  'Dual Wielder':         { targets: ['ac_dual_wield'],           bonus: 1,  note: '+1 AC met twee wapens' },
  'Great Weapon Master':  { targets: ['damage_heavy'],            bonus: 'prof', note: '+Prof Bonus schade (heavy weapons)' },
  'Sharpshooter':         { targets: ['damage_ranged'],           bonus: 'prof', note: '+Prof Bonus schade (ranged weapons)' },
  'Heavy Armor Master':   { targets: ['reminder_damage_reduction'], bonus: 3, note: '-3 non-magical bludg/pierc/slash schade (heavy armor)' },
  'Speedy':               { targets: ['speed'],                   bonus: 10, note: '+10 ft speed' },
  'Medium Armor Master':  { targets: ['medium_dex_cap'],          bonus: 1,  note: 'Medium armor DEX cap +3 (ipv +2)' },
};

// Check of een karakter een bepaalde feat heeft (case-insensitive)
function hasFeat(featName){
  const feats = (state.features && state.features.feat) || [];
  const lower = featName.toLowerCase();
  return feats.some(f => (f.name || '').toLowerCase() === lower);
}

// Haal numerieke feat-bonus op voor een specifiek target
function getFeatBonus(target){
  const feats = (state.features && state.features.feat) || [];
  let total = 0;
  feats.forEach(f => {
    const effect = FEAT_EFFECTS[f.name];
    if(!effect) return;
    if(!effect.targets.includes(target)) return;
    if(effect.bonus === 'prof') total += getProfBonus();
    else if(typeof effect.bonus === 'number') total += effect.bonus;
  });
  return total;
}

// Lijst van actieve feat-bonussen voor een target (voor tooltips)
function getFeatBonusLabels(target){
  const feats = (state.features && state.features.feat) || [];
  const labels = [];
  feats.forEach(f => {
    const effect = FEAT_EFFECTS[f.name];
    if(!effect) return;
    if(!effect.targets.includes(target)) return;
    labels.push(f.name + ': ' + effect.note);
  });
  return labels;
}
