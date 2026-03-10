// ════════════════════════════════════════════════════
//   ACTIE DATA — PHB 2024
//   Per klasse: actions / bonus actions / reactions
//   per minimum level waarop ze beschikbaar worden
// ════════════════════════════════════════════════════

// Universele acties (elke klasse, elk level)
// bonusFor: [ { class, minLevel, via } ] — welke klassen dit ook als Bonus Action kunnen
const UNIVERSAL_ACTIONS = [
  { name:'Attack',
    desc:'Aanval met wapen of Unarmed Strike.' },
  { name:'Dash',
    desc:'Geef jezelf extra beweging gelijk aan je Speed voor de rest van de beurt.',
    bonusFor:[
      { class:'Rogue',   minLevel:2,  via:'Cunning Action' },
      { class:'Monk',    minLevel:2,  via:"Step of the Wind" },
      { class:'Ranger',  minLevel:3,  via:'Druidic Warrior (Eagle subtype)', note:'via subklasse' },
    ]},
  { name:'Disengage',
    desc:'Jouw beweging veroorzaakt geen Opportunity Attacks voor de rest van de beurt.',
    bonusFor:[
      { class:'Rogue',   minLevel:2,  via:'Cunning Action' },
      { class:'Monk',    minLevel:2,  via:'Patient Defense (gratis) of Step of the Wind' },
    ]},
  { name:'Dodge',
    desc:'Aanvalsrolls tegen jou hebben Disadvantage; DEX saves met Advantage. Vervalt bij Incapacitated of Speed 0.',
    bonusFor:[
      { class:'Monk',    minLevel:2,  via:'Patient Defense (kost 1 Focus Point)' },
    ]},
  { name:'Help',        desc:'Help een bondgenoot bij een ability check of aanvalsroll, of verzorg eerste hulp.' },
  { name:'Hide',
    desc:'Maak een DEX (Stealth) check om te verbergen.',
    bonusFor:[
      { class:'Rogue',   minLevel:2,  via:'Cunning Action' },
    ]},
  { name:'Influence',   desc:'Maak een CHA (Deception/Intimidation/Persuasion/Performance) of WIS (Animal Handling) check om iemands houding te veranderen.' },
  { name:'Magic',       desc:'Werp een spreuk, gebruik een magisch item, of gebruik een magische ability.' },
  { name:'Ready',       desc:'Bereid een actie voor als reactie op een trigger die je zelf bepaalt.' },
  { name:'Search',      desc:'Maak een WIS (Insight/Medicine/Perception/Survival) check.' },
  { name:'Study',       desc:'Maak een INT (Arcana/History/Investigation/Nature/Religion) check.' },
  { name:'Utilize',     desc:'Gebruik een niet-magisch object.',
    bonusFor:[
      { class:'Rogue',   minLevel:3,  via:'Fast Hands (Thief subklasse)' },
    ]},
];

const UNIVERSAL_REACTIONS = [
  { name:'Opportunity Attack', minLevel:1, desc:'Wanneer een vijand die je kunt zien jouw bereik verlaat: maak één melee aanvalsroll.' },
];

// ── KLASSE-SPECIFIEKE DATA ────────────────────────────────────────────────────
// Structuur per entry:
//   { name, minLevel, desc, type: 'action'|'bonus'|'reaction', resource? }

const CLASS_ACTIONS = {

  Barbarian: [
    { type:'bonus',    minLevel:1,  name:'Rage activeren',        desc:'Ga in Rage (Bonus Action). Geeft Resistance tegen B/P/S schade, STR voordeel en Rage Damage bonus. Niet in Heavy Armor.' },
    { type:'bonus',    minLevel:1,  name:'Rage verlengen',        desc:'Verleng je Rage voor nog een ronde (Bonus Action). Alternatief: maak een aanval of dwing een saving throw.' },
    { type:'action',   minLevel:2,  name:'Reckless Attack',       desc:'Eerste aanvalsroll van de beurt: geef jezelf Advantage op STR aanvallen deze beurt — maar aanvallen tegen jou hebben ook Advantage.' },
    { type:'action',   minLevel:5,  name:'Extra Attack',          desc:'Je mag 2× aanvallen als je de Attack action neemt.' },
    { type:'action',   minLevel:9,  name:'Brutal Strike',         desc:'Als je Reckless Attack gebruikt: sla Advantage op één roll over → die hit doet +1d10 extra + een Brutal Strike effect (Forceful Blow of Hamstring Blow).' },
    { type:'bonus',    minLevel:7,  name:'Instinctive Pounce',    desc:'Als onderdeel van de Bonus Action om Rage te activeren: beweeg tot de helft van je Speed.' },
    { type:'reaction', minLevel:10, name:'Retaliation (Berserker)',desc:'Wanneer een creature binnen 5 ft jou schade doet: maak één melee aanval terug als Reaction. (Pad of the Berserker)' },
  ],

  Bard: [
    { type:'bonus',    minLevel:1,  name:'Bardic Inspiration geven', desc:`Inspireer een bondgenoot op 60 ft (Bonus Action). Die krijgt een Bardic Inspiration die (d6→d8 op lvl 5→d10 op lvl 10→d12 op lvl 15). Gebruikt bij een mislukte D20 Test binnen 1 uur.` },
    { type:'action',   minLevel:5,  name:'Extra Attack (Valor/Dance)', desc:'Je mag 2× aanvallen als je de Attack action neemt. (College of Valor / College of Dance subklasse)' },
    { type:'reaction', minLevel:7,  name:'Countercharm',            desc:'Wanneer jij of een bondgenoot op 30 ft een saving throw mislukt tegen Charmed of Frightened: gebruik Reaction om de roll opnieuw te gooien met Advantage.' },
    { type:'bonus',    minLevel:14, name:'Battle Magic (Valor)',     desc:'Na het casten van een spreuk (actie): maak één wapen aanval als Bonus Action. (College of Valor)' },
    { type:'reaction', minLevel:3,  name:'Cutting Words (Lore)',     desc:'Wanneer een creature op 60 ft schade dealt of een check/attack slaagt: gebruik Reaction + Bardic Inspiration om die roll te verlagen. (College of Lore)' },
    { type:'reaction', minLevel:6,  name:'Inspiring Movement (Dance)',desc:'Wanneer een vijand op 5 ft zijn beurt eindigt: gebruik Reaction + Bardic Inspiration om half te bewegen (geen Opportunity Attacks). (College of Dance)' },
  ],

  Cleric: [
    { type:'action',   minLevel:2,  name:'Channel Divinity: Divine Spark', desc:'Wijs je Holy Symbol op een creature op 30 ft (Magic Action): heal of deal Necrotic/Radiant schade gelijk aan 1d8 + WIS mod (extra d8 op lvl 7, 13, 18).' },
    { type:'action',   minLevel:2,  name:'Channel Divinity: Turn Undead',  desc:'Presenteer je Holy Symbol (Magic Action): Undead op 30 ft maakt WIS saving throw of is Frightened + Incapacitated voor 1 min.' },
    { type:'action',   minLevel:5,  name:'Sear Undead',                    desc:'Wanneer je Turn Undead gebruikt: elke Undead die de saving throw mislukt neemt ook WIS mod x d8 Radiant schade (min 1d8). Stijgt naar 2d8 (lvl 7), 3d8 (lvl 13), 4d8 (lvl 18).' },
    { type:'action',   minLevel:10, name:'Divine Intervention',            desc:'Roep je godheid aan (actie). Je kunt elke Cleric spreuk casten met casting time ≤ 1 actie, gratis zonder slot.' },
  ],

  Druid: [
    { type:'bonus',    minLevel:2,  name:'Wild Shape (activeren)',  desc:'Neem de vorm van een Beast aan (Bonus Action). Duur: halve Druid level in uren of opnieuw Wild Shape.' },
    { type:'bonus',    minLevel:2,  name:'Wild Shape (verlaten)',   desc:'Verlaat Wild Shape vroeg als Bonus Action.' },
    { type:'action',   minLevel:2,  name:'Wild Companion',          desc:'Gebruik een Wild Shape use (Magic Action) om Find Familiar te casten zonder material components.' },
    { type:'bonus',    minLevel:10, name:'Moonlight Step (Moon)',   desc:'Teleporteer tot 30 ft (Bonus Action) + Advantage op volgende aanvalsroll deze beurt. (Circle of the Moon)' },
    { type:'bonus',    minLevel:14, name:"Nature's Sanctuary (Land)", desc:'Beweeg een 15-ft Cube spectrale bomen op 120 ft (Bonus Action). (Circle of the Land)' },
  ],

  Fighter: [
    { type:'bonus',    minLevel:1,  name:'Second Wind',             desc:'Herstel 1d10 + Fighter level HP als Bonus Action. 2 uses; herstel 1 use bij Short Rest, alles bij Long Rest.' },
    { type:'action',   minLevel:2,  name:'Action Surge',            desc:'Neem op je beurt één extra actie (geen Magic action). 1 use per Short/Long Rest (2 uses op lvl 17, maar max 1 per beurt).' },
    { type:'action',   minLevel:5,  name:'Extra Attack',            desc:'Je mag 2× aanvallen als je de Attack action neemt (3× op lvl 11, 4× op lvl 20).' },
    { type:'reaction', minLevel:3,  name:'Parry (Battle Master)',   desc:'Wanneer een melee aanval jou raakt: Reaction + Superiority Die → verminder schade met die roll + STR/DEX mod. (Battle Master)' },
    { type:'reaction', minLevel:3,  name:'Riposte (Battle Master)', desc:'Wanneer een creature een melee aanval mist: Reaction + Superiority Die → maak één melee aanval terug. (Battle Master)' },
    { type:'bonus',    minLevel:3,  name:'Feinting Attack (Battle Master)', desc:'Kies een creature op 5 ft: Bonus Action + Superiority Die → Advantage op volgende aanvalsroll deze beurt. (Battle Master)' },
    { type:'bonus',    minLevel:3,  name:'Rally (Battle Master)',   desc:'Kies een bondgenoot op 30 ft (Bonus Action): krijgt Temporary HP = Superiority Die + halve Fighter level. (Battle Master)' },
    { type:'bonus',    minLevel:3,  name:'Evasive Footwork (BM)',   desc:'Bonus Action + Superiority Die: neem Disengage + voeg die roll toe aan je AC tot start volgende beurt. (Battle Master)' },
    { type:'bonus',    minLevel:3,  name:'Lunging Attack (BM)',     desc:'Bonus Action + Superiority Die: neem Dash. Als je 5+ ft recht beweegt voor een hit: +die roll schade. (Battle Master)' },
    { type:'bonus',    minLevel:3,  name:'War Bond — summon (EK)',  desc:'Roep je gebonden wapen naar je hand (Bonus Action). (Eldritch Knight)' },
  ],

  Monk: [
    { type:'bonus',    minLevel:2,  name:"Flurry of Blows",         desc:'Na de Attack action: besteed 1 Focus Point → maak 2 Unarmed Strikes als Bonus Action.' },
    { type:'bonus',    minLevel:2,  name:"Patient Defense",         desc:'Neem Disengage als Bonus Action (gratis). Of besteed 1 Focus Point → Disengage + Dodge als Bonus Action.' },
    { type:'bonus',    minLevel:2,  name:"Step of the Wind",        desc:'Neem Dash als Bonus Action (gratis). Of besteed 1 Focus Point → Disengage + Dash als Bonus Action + sprong afstand verdubbeld.' },
    { type:'action',   minLevel:5,  name:'Extra Attack',            desc:'Je mag 2× aanvallen als je de Attack action neemt.' },
    { type:'reaction', minLevel:5,  name:'Stunning Strike',         desc:'Na een hit met aanval: besteed 1 Focus Point → target maakt CON saving throw (DC 8+WIS+PB) of is Stunned tot einde volgende beurt.' },
    { type:'reaction', minLevel:3,  name:'Deflect Attacks',         desc:'Wanneer je geraakt wordt door melee/ranged aanval: gebruik Reaction → verminder schade met 1d10 + DEX mod + Monk level. Als schade tot 0 gaat: gooi de deflected aanval terug als Ranged Unarmed Strike (1 Focus Point).' },
    { type:'bonus',    minLevel:6,  name:'Wholeness of Body (Open Hand)', desc:'Heel jezelf (Bonus Action): gooi Martial Arts die + WIS mod in HP. Aantal uses = WIS mod per Long Rest. (Open Hand)' },
  ],

  Paladin: [
    { type:'bonus',    minLevel:1,  name:'Lay on Hands',            desc:'Herstel HP uit een pool van 5 × Paladin level (Bonus Action). 5 HP per use; 5 HP per status condition (Blinded/Charmed/etc.) verwijderd op lvl 14.' },
    { type:'action',   minLevel:2,  name:"Paladin's Smite (Divine Smite)", desc:'Cast Divine Smite na een hit (geen actie vereist — reactie op hit). 2d8 Radiant (+1d8 per slot level boven 1) +1d8 vs Fiends/Undead. 1× gratis per Long Rest.' },
    { type:'bonus',    minLevel:3,  name:'Channel Divinity: Divine Sense', desc:'Open je bewustzijn (Bonus Action): detecteer Celestials, Fiends en Undead op 60 ft + geheiligde/ontheiligde plaatsen. Duurt 10 min.' },
    { type:'action',   minLevel:9,  name:'Abjure Foes',             desc:'Target CHA mod aantal creatures op 60 ft (actie): WIS saving throw of Frightened voor 1 min of tot ze schade nemen.' },
    { type:'action',   minLevel:5,  name:'Extra Attack',            desc:'Je mag 2× aanvallen als je de Attack action neemt.' },
    { type:'reaction', minLevel:15, name:'Glorious Defense (Glory)',desc:'Wanneer jij of bondgenoot op 10 ft geraakt wordt: Reaction → geef +CHA mod bonus op AC. Bij missen: maak één wapen aanval op de aanvaller. (Oath of Glory)' },
    { type:'reaction', minLevel:20, name:'Saving Throw Reroll (Living Legend)', desc:'Wanneer je een saving throw mislukt: Reaction → gooi opnieuw (moet nieuwe roll gebruiken). (Oath of Glory)' },
  ],

  Ranger: [
    { type:'action',   minLevel:1,  name:"Hunter's Mark",           desc:'Cast Hunter\'s Mark als spreuk (spreuk slot of 2× gratis per Long Rest). Deal +1d6 schade per hit op gemarkeerd doel; Advantage op WIS (Perception/Survival) om het te vinden.' },
    { type:'action',   minLevel:5,  name:'Extra Attack',            desc:'Je mag 2× aanvallen als je de Attack action neemt.' },
    { type:'action',   minLevel:10, name:'Tireless',                desc:'Geef jezelf Temporary HP (Magic Action): 1d8 + WIS mod. Aantal uses = WIS mod per Long Rest.' },
    { type:'bonus',    minLevel:14, name:"Nature's Veil",           desc:'Maak jezelf Invisible tot einde van je volgende beurt (Bonus Action). Uses = WIS mod per Long Rest.' },
    { type:'reaction', minLevel:7,  name:'Iron Mind (Gloom Stalker)',desc:'Wanneer je een INT/WIS/CHA saving throw mislukt: gebruik Reaction om opnieuw te gooien (1× per Long Rest). (Gloom Stalker)' },
  ],

  Rogue: [
    { type:'action',   minLevel:1,  name:'Sneak Attack',            desc:'Deal extra schade wanneer je Advantage hebt op de aanvalsroll, of wanneer een bondgenoot op 5 ft van het doel staat (en jij geen Disadvantage). 1× per beurt. Schade: zie feature beschrijving (schaalt met level).' },
    { type:'bonus',    minLevel:2,  name:'Cunning Action',          desc:'Neem Dash, Disengage of Hide als Bonus Action.' },
    { type:'bonus',    minLevel:3,  name:'Steady Aim',              desc:'Geef jezelf Advantage op volgende aanvalsroll deze beurt (Bonus Action) — maar je Speed is 0 tot einde beurt. Vereist: nog niet bewogen deze beurt.' },
    { type:'reaction', minLevel:5,  name:'Uncanny Dodge',           desc:'Wanneer een aanvaller die je kunt zien je raakt: halveer de schade (Reaction).' },
    { type:'bonus',    minLevel:3,  name:'Fast Hands (Thief)',      desc:'Bonus Action: Sleight of Hand check (sloten/traps/zakken rollen), of Utilize action, of Magic action voor magisch item. (Thief)' },
  ],

  Sorcerer: [
    { type:'bonus',    minLevel:2,  name:'Metamagic toepassen',     desc:'Pas Metamagic toe op een spreuk (geen extra actie — onderdeel van het casten). Kost Sorcery Points. Opties: Quickened Spell (cast als Bonus Action), etc.' },
    { type:'bonus',    minLevel:2,  name:'Quickened Spell',         desc:'Besteed 2 Sorcery Points: cast een spreuk met casting time van 1 actie als Bonus Action in plaats.' },
    { type:'action',   minLevel:5,  name:'Innate Sorcery',          desc:'Activeer Innate Sorcery (actie): voor 1 min +1 spell save DC en Advantage op aanvalsrolls voor jouw spreuken. 2× per Long Rest.' },
  ],

  Warlock: [
    { type:'action',   minLevel:1,  name:'Pact Magic — spreuk',     desc:'Cast een Warlock spreuk met Pact Slot. Slots herstellen bij Short of Long Rest. Slot level = min(ceil(lvl/2), 5).' },
    { type:'action',   minLevel:1,  name:'Eldritch Blast (cantrip)', desc:'Ranged Spell Attack op 120 ft: 1d10 Force schade. Extra beam op lvl 5 (2), 11 (3), 17 (4). Verbeter met Invocations (Agonizing Blast, etc.).' },
    { type:'reaction', minLevel:5,  name:'Misty Escape (Archfey)',  desc:'Wanneer je schade neemt: Reaction → teleporteer tot 60 ft + Invisible tot start volgende beurt. (Archfey Patron)' },
    { type:'bonus',    minLevel:9,  name:'Fiendish Resilience (Fiend)', desc:'Na Short/Long Rest: kies 1 damage type → Resistance daartegen tot volgende keuze. Geen actie nodig.' },
  ],

  Wizard: [
    { type:'action',   minLevel:2,  name:'Arcane Recovery',         desc:'Na Short Rest (1× per Long Rest): herstel spell slots met gecombineerd level ≤ halve Wizard level (round up). Geen slots level 6+.' },
    { type:'bonus',    minLevel:3,  name:'War Bond — summon (EK)',   desc:'Roep je gebonden wapen naar je hand (Bonus Action). (Eldritch Knight subklasse Fighter, niet Wizard — zie Fighter)' },
    { type:'action',   minLevel:10, name:'Empowered Evocation (Evoker)', desc:'Voeg INT mod toe aan schade van één Wizard Evocatie spreuk (geen actie nodig — automatisch). (School of Evocation)' },
    { type:'reaction', minLevel:6,  name:'Instinctive Charm (Enchanter)', desc:'Wanneer een creature op 30 ft jou aanvalt: Reaction → maak het een andere doelwit aanvallen (WIS save). Niet opnieuw tot Long Rest als het slaagt. (School of Enchantment)' },
    { type:'reaction', minLevel:2,  name:'Sculpt Spells (Evoker)',  desc:'Kies aantal creatures ≤ 1 + spreuk level: die creatures slagen automatisch op een DEX save van een Evocatie spreuk en nemen geen schade. (School of Evocation)' },
  ],
};

// ── RENDER FUNCTIE ────────────────────────────────────────────────────────────
function renderActieOverzicht(){
  const container = document.getElementById('actie-overzicht-card');
  if(!container) return;

  const cls  = state.charClass || '';
  const lvl  = parseInt(state.level) || 1;
  const data = CLASS_ACTIONS[cls] || [];

  // Filter op level
  const actionsAvail  = data.filter(e => e.type === 'action'   && e.minLevel <= lvl);
  const bonusAvail    = data.filter(e => e.type === 'bonus'    && e.minLevel <= lvl);
  const reactionAvail = [...UNIVERSAL_REACTIONS, ...data.filter(e => e.type === 'reaction' && e.minLevel <= lvl)];

  // Bouw universele acties met optionele bonus-badge voor huidige klasse
  function universalRow(it){
    let badge = '';
    if(cls && it.bonusFor){
      const match = it.bonusFor.find(b => b.class === cls && b.minLevel <= lvl);
      if(match){
        badge = `<span class="actie-bonus-badge">⚡ ook Bonus Action — ${match.via}</span>`;
      }
    }
    return `
      <div class="actie-row${badge ? ' actie-row-upgraded' : ''}">
        <div class="actie-name">${it.name}</div>
        <div class="actie-desc">${it.desc}${badge}</div>
      </div>`;
  }

  function makeSection(label, icon, items, colorClass, customRowFn){
    if(!items.length) return '';
    const rows = items.map(it => customRowFn ? customRowFn(it) : `
      <div class="actie-row">
        <div class="actie-name">${it.name}</div>
        <div class="actie-desc">${it.desc}</div>
      </div>`).join('');
    return `
      <div class="actie-section ${colorClass}">
        <div class="actie-section-header">${icon} ${label}</div>
        ${rows}
      </div>`;
  }

  let html = '';
  html += makeSection('Acties (algemeen)', '⚔️', UNIVERSAL_ACTIONS, 'actie-universal', universalRow);

  if(cls && actionsAvail.length){
    html += makeSection(`${cls} — Acties`, '🎯', actionsAvail, 'actie-class');
  }
  if(cls && bonusAvail.length){
    html += makeSection(`${cls} — Bonus Acties`, '⚡', bonusAvail, 'actie-bonus');
  }
  if(reactionAvail.length){
    html += makeSection('Reacties', '🛡️', reactionAvail, 'actie-reaction');
  }

  if(!cls){
    html = '<div style="text-align:center;padding:20px;color:var(--text-muted);font-style:italic;">Kies een klasse om klasse-specifieke acties te zien.</div>';
  }

  container.innerHTML = html;
}
