// ════════════════════════════════════════════════════
//   ONBOARDING WIZARD
//   Stap-voor-stap karakter aanmaken voor nieuwe spelers
// ════════════════════════════════════════════════════

const ONBOARDING_STEPS = ['naam', 'ras', 'klasse', 'tools', 'achtergrond', 'bg-tools', 'bg-abilities', 'scores', 'skills', 'equipment', 'bg-equipment', 'talen', 'klaar'];

// Klasse metadata: speelstijl, hit die, saving throws, skill keuzes
const CLASS_META = {
  Barbarian: {
    emoji: '🪓', style: 'Melee vechter die woede gebruikt om meer schade te doen en klappen te weerstaan.',
    hitDie: 'd12', saves: ['STR','CON'],
    skills: ['Animal Handling','Athletics','Intimidation','Nature','Perception','Survival'], pick: 2,
    armor: 'Licht & Middel armor', weapons: 'Alle wapens',
    bestFor: 'Beginners die frontline willen vechten'
  },
  Bard: {
    emoji: '🎵', style: 'Veelzijdige spellcaster die vrienden inspireert en vijanden misleidt met muziek en magie.',
    hitDie: 'd8', saves: ['DEX','CHA'],
    skills: ['Acrobatics','Animal Handling','Arcana','Athletics','Deception','History','Insight','Intimidation','Investigation','Medicine','Nature','Perception','Performance','Persuasion','Religion','SleightOfHand','Stealth','Survival'], pick: 3,
    armor: 'Licht armor', weapons: 'Simpele wapens + handcrossbows, longswords, rapiers, shortswords',
    bestFor: 'Sociale spelers die ook kunnen casterern'
  },
  Cleric: {
    emoji: '✝️', style: 'Goddelijke magiër die heelt, buff t en divine wrath afroept.',
    hitDie: 'd8', saves: ['WIS','CHA'],
    skills: ['History','Insight','Medicine','Persuasion','Religion'], pick: 2,
    armor: 'Licht & Middel armor (domein kan zwaarder geven)', weapons: 'Simpele wapens',
    bestFor: 'Spelers die de groep willen ondersteunen en healen'
  },
  Druid: {
    emoji: '🌿', style: 'Natuur-spellcaster die kan transformeren in dieren en het weer kan beheersen.',
    hitDie: 'd8', saves: ['INT','WIS'],
    skills: ['Animal Handling','Arcana','Insight','Medicine','Nature','Perception','Religion','Survival'], pick: 2,
    armor: 'Licht & Middel armor (geen metaal)', weapons: 'Simpele wapens',
    bestFor: 'Spelers die flexibel willen zijn (caster + wildshape)'
  },
  Fighter: {
    emoji: '⚔️', style: 'Veelzijdige vechter met de meeste aanvallen en gevechtsstijlen.',
    hitDie: 'd10', saves: ['STR','CON'],
    skills: ['Acrobatics','Animal Handling','Athletics','History','Insight','Intimidation','Perception','Survival'], pick: 2,
    armor: 'Alle armor + schilden', weapons: 'Alle wapens',
    bestFor: 'Beginners — eenvoudig en effectief in gevecht'
  },
  Monk: {
    emoji: '👊', style: 'Snelle vechter zonder wapenrusting die Ki points gebruikt voor speciale aanvallen.',
    hitDie: 'd8', saves: ['STR','DEX'],
    skills: ['Acrobatics','Athletics','History','Insight','Religion','Stealth'], pick: 2,
    armor: 'Geen (AC = 10 + DEX + WIS)', weapons: 'Simpele wapens + shortswords',
    bestFor: 'Spelers die snel, wendbaar en uniek willen spelen'
  },
  Paladin: {
    emoji: '🛡️', style: 'Heilige krijger die geneest, magie giet en vijanden smijt met divine smite.',
    hitDie: 'd10', saves: ['WIS','CHA'],
    skills: ['Athletics','Insight','Intimidation','Medicine','Persuasion','Religion'], pick: 2,
    armor: 'Alle armor + schilden', weapons: 'Alle wapens',
    bestFor: 'Spelers die willen tanken én een beetje willen genezen'
  },
  Ranger: {
    emoji: '🏹', style: 'Verkenner en jager die uitblinkt in wildernis en met afstandswapens.',
    hitDie: 'd10', saves: ['STR','DEX'],
    skills: ['Animal Handling','Athletics','Insight','Investigation','Nature','Perception','Stealth','Survival'], pick: 3,
    armor: 'Licht & Middel armor + schilden', weapons: 'Alle wapens',
    bestFor: 'Spelers die exploration en ranged combat leuk vinden'
  },
  Rogue: {
    emoji: '🗡️', style: 'Sluipmoordenaar die gericht veel schade doet met Sneak Attack.',
    hitDie: 'd8', saves: ['DEX','INT'],
    skills: ['Acrobatics','Athletics','Deception','Insight','Intimidation','Investigation','Perception','Performance','Persuasion','SleightOfHand','Stealth'], pick: 4,
    armor: 'Licht armor', weapons: 'Simpele wapens + handcrossbows, longswords, rapiers, shortswords',
    bestFor: 'Spelers die slim willen spelen met veel utility'
  },
  Sorcerer: {
    emoji: '✨', style: 'Aangeboren magiër met beperkte spells maar Metamagic om ze aan te passen.',
    hitDie: 'd6', saves: ['CON','CHA'],
    skills: ['Arcana','Deception','Insight','Intimidation','Persuasion','Religion'], pick: 2,
    armor: 'Geen', weapons: 'Simpele wapens + daggars',
    bestFor: 'Spelers die krachtige magie willen met weinig keuzes te onthouden'
  },
  Warlock: {
    emoji: '🔮', style: 'Magiër met een pact met een wezen. Weinig maar krachtige spell slots die snel herladen.',
    hitDie: 'd8', saves: ['WIS','CHA'],
    skills: ['Arcana','Deception','History','Intimidation','Investigation','Nature','Religion'], pick: 2,
    armor: 'Licht armor', weapons: 'Simpele wapens + daggars',
    bestFor: 'Spelers die een uniek thema willen met simpele maar krachtige magie'
  },
  Wizard: {
    emoji: '📚', style: 'Meest veelzijdige spellcaster met de grootste spreuklijst uit een spellbook.',
    hitDie: 'd6', saves: ['INT','WIS'],
    skills: ['Arcana','History','Insight','Investigation','Medicine','Religion'], pick: 2,
    armor: 'Geen', weapons: 'Simpele wapens + daggars',
    bestFor: 'Ervaren spelers die maximale flexibiliteit in magie willen'
  }
};

// Species korte beschrijvingen
const SPECIES_META = {
  Aasimar:    { emoji: '😇', desc: 'Nakomelingen van engelen. Charismatisch, genezen anderen en kunnen vleugels ontvouwen.' },
  Dragonborn: { emoji: '🐉', desc: 'Drakennakomelingen met een adem-aanval. Trots en krachtig.' },
  Dwarf:      { emoji: '⛏️', desc: 'Robuust en taai. Toughness geeft extra HP per level.' },
  Elf:        { emoji: '🧝', desc: 'Sierlijk en magisch. Geen slaap nodig, altijd Perception proficient.' },
  Gnome:      { emoji: '🔧', desc: 'Klein en slim. Resistance tegen magische saving throws.' },
  Goliath:    { emoji: '🏔️', desc: 'Reuzenafstammelingen. Stone\'s Endurance vermindert schade.' },
  Halfling:   { emoji: '🍀', desc: 'Klein en gelukkig. Herrol een 1 op een d20 (Lucky).' },
  Human:      { emoji: '🧑', desc: 'Veelzijdig. Krijg een Origin Feat als bonus op level 1.' },
  Orc:        { emoji: '🪨', desc: 'Sterk en veerkrachtig. Relentless Endurance: val op 1 HP i.p.v. 0.' },
  Tiefling:   { emoji: '😈', desc: 'Duivelse afkomst. Fire/Poison resistance en aangeboren magie.' }
};

// Achtergrond beschrijvingen + origin feat
const BACKGROUND_META = {
  Acolyte:     { emoji: '🕍', desc: 'Opgegroeid in een tempel. Insight & Religion.', feat: 'Magic Initiate (Cleric)' },
  Artisan:     { emoji: '🔨', desc: 'Ambachtsman met handelsnetwerk. Insight & Persuasion.', feat: 'Crafter' },
  Charlatan:   { emoji: '🎩', desc: 'Oplichter en bedrieger. Deception & SleightOfHand.', feat: 'Skilled' },
  Criminal:    { emoji: '🗝️', desc: 'Leefde buiten de wet. Deception & Stealth.', feat: 'Alert' },
  Entertainer: { emoji: '🎭', desc: 'Artiest en performer. Acrobatics & Performance.', feat: 'Musician' },
  Farmer:      { emoji: '🌾', desc: 'Eenvoudig maar veerkrachtig landleven. Animal Handling & Nature.', feat: 'Tough' },
  Guard:       { emoji: '🛡️', desc: 'Bewaker of soldaat. Athletics & Perception.', feat: 'Alert' },
  Guide:       { emoji: '🗺️', desc: 'Gids door gevaarlijk terrein. Stealth & Survival.', feat: 'Magic Initiate (Druid)' },
  Hermit:      { emoji: '🏔️', desc: 'Kluizenaar met diepe kennis. Medicine & Religion.', feat: 'Magic Initiate (Druid)' },
  Merchant:    { emoji: '💰', desc: 'Handelaar met connecties. Animal Handling & Persuasion.', feat: 'Lucky' },
  Noble:       { emoji: '👑', desc: 'Adellijk geboren. History & Persuasion.', feat: 'Skilled' },
  Sage:        { emoji: '📖', desc: 'Geleerde en onderzoeker. Arcana & History.', feat: 'Magic Initiate (Wizard)' },
  Sailor:      { emoji: '⚓', desc: 'Zeeman met een robuust leven. Acrobatics & Perception.', feat: 'Tavern Brawler' },
  Soldier:     { emoji: '⚔️', desc: 'Veteraan van militaire dienst. Athletics & Intimidation.', feat: 'Savage Attacker' },
  Wayfarer:    { emoji: '🎒', desc: 'Zwervend bestaan, zelfvoorzienend. Insight & Stealth.', feat: 'Lucky' }
};

// Standard Array opties
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

// Wizard state
let ob = {
  step: 0,
  name: '',
  species: '',
  charClass: '',
  scores: { STR: 0, DEX: 0, CON: 0, INT: 0, WIS: 0, CHA: 0 },
  scoreAssignments: {},
  skills: [],
  toolChoices: [],
  background: '',
  alignment: '',
  equipmentOption: null,
  equipmentChoices: {},
  bgToolChoice: null,
  bgEquipmentOption: null,
  scoreMethod: 'standard', // 'standard' | 'dice' | 'pointbuy'
  diceRolls: {},           // ability -> waarde (bij dice rolling)
  pointBuyPoints: 27,      // resterende punten (bij point buy)
  pointBuyScores: { STR: 8, DEX: 8, CON: 8, INT: 8, WIS: 8, CHA: 8 }
};

// ── Utility ──────────────────────────────────────────
function obStep(n){ return ONBOARDING_STEPS[n]; }

function openOnboarding(){
  ob = { step: 0, name: '', species: '', charClass: '', scores: {}, scoreAssignments: {}, skills: [], toolChoices: [], background: '', alignment: '', equipmentOption: null, equipmentChoices: {}, bgToolChoice: null, bgEquipmentOption: null, scoreMethod: 'standard', diceRolls: {}, pointBuyPoints: 27, pointBuyScores: { STR:8, DEX:8, CON:8, INT:8, WIS:8, CHA:8 }, chosenLanguages: [], bgAbilityMode: 'twoPlusOne', bgAbilityPrimary: null, bgAbilitySecondary: null };
  document.getElementById('onboarding-modal').classList.add('open');
  obRender();
}

function closeOnboarding(){
  document.getElementById('onboarding-modal').classList.remove('open');
}

function obNext(){
  if(!obValidate()) return;
  if(ob.step < ONBOARDING_STEPS.length - 1){
    ob.step++;
    // Auto-skip bg-tools als achtergrond geen tool-keuze heeft
    if(ONBOARDING_STEPS[ob.step] === 'bg-tools'){
      const bgProf = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;
      if(!bgProf || !bgProf.choice) ob.step++;
    }
    obRender();
  }
}

function obBack(){
  if(ob.step > 0){
    ob.step--;
    // Auto-skip bg-tools terug als achtergrond geen tool-keuze heeft
    if(ONBOARDING_STEPS[ob.step] === 'bg-tools'){
      const bgProf = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;
      if(!bgProf || !bgProf.choice) ob.step--;
    }
    obRender();
  }
}

function obValidate(){
  const step = ONBOARDING_STEPS[ob.step];
  if(step === 'naam' && !ob.name.trim()){
    obShowError('Geef je karakter een naam!'); return false;
  }
  if(step === 'ras' && !ob.species){
    obShowError('Kies een ras.'); return false;
  }
  if(step === 'klasse' && !ob.charClass){
    obShowError('Kies een klasse.'); return false;
  }
  if(step === 'tools'){
    // Check of alle vereiste keuzes gemaakt zijn
    const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[ob.charClass] : null;
    if(profData && profData.choice){
      const needed = profData.choice.count || 0;
      if(ob.toolChoices.length < needed){
        obShowError(`Kies ${needed} ${profData.choice.label.toLowerCase()}.`); return false;
      }
    }
  }
  if(step === 'scores'){
    if(ob.scoreMethod === 'standard'){
      const vals = Object.values(ob.scoreAssignments);
      if(vals.length < 6 || new Set(vals).size < 6){
        obShowError('Wijs alle 6 waarden toe aan een ability.'); return false;
      }
    } else if(ob.scoreMethod === 'dice'){
      const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
      if(!abilities.every(ab => ob.diceRolls[ab] !== undefined)){
        obShowError('Gooi eerst alle abilities.'); return false;
      }
    } else if(ob.scoreMethod === 'pointbuy'){
      const pbCost = {8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
      const spent = ['STR','DEX','CON','INT','WIS','CHA'].reduce((s,ab)=>s+(pbCost[ob.pointBuyScores[ab]]||0),0);
      if(spent > 27){ obShowError('Je hebt meer dan 27 punten uitgegeven.'); return false; }
    }
  }
  if(step === 'skills'){
    const meta = CLASS_META[ob.charClass];
    if(ob.skills.length < (meta?.pick || 2)){
      obShowError(`Kies ${meta?.pick || 2} skills.`); return false;
    }
  }
  if(step === 'equipment'){
    if(!ob.equipmentOption){
      obShowError('Kies een uitrustingsoptie.'); return false;
    }
    // Check choice items (bv. musical instrument, artisan tool)
    const eqData = (typeof CLASS_STARTING_EQUIPMENT !== 'undefined') ? CLASS_STARTING_EQUIPMENT[ob.charClass] : null;
    if(eqData){
      const opt = eqData.options.find(o => o.label === ob.equipmentOption);
      if(opt && opt.choiceItems){
        for(const ci of opt.choiceItems){
          if(!ob.equipmentChoices[ci.label]){
            obShowError(`Kies een ${ci.label}.`); return false;
          }
        }
      }
    }
  }
  if(step === 'achtergrond' && !ob.background){
    obShowError('Kies een achtergrond.'); return false;
  }
  if(step === 'bg-tools'){
    const bgProf = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;
    if(bgProf && bgProf.choice && !ob.bgToolChoice){
      obShowError(`Kies een ${bgProf.choice.label}.`); return false;
    }
  }
  if(step === 'bg-equipment'){
    if(!ob.bgEquipmentOption){
      obShowError('Kies een uitrustingsoptie (A of B).'); return false;
    }
  }
  if(step === 'bg-abilities'){
    if(ob.bgAbilityMode === 'twoPlusOne'){
      if(!ob.bgAbilityPrimary){ obShowError('Kies welke ability +2 krijgt (Stap 1).'); return false; }
      if(!ob.bgAbilitySecondary){ obShowError('Kies welke ability +1 krijgt (Stap 2).'); return false; }
    }
  }
  if(step === 'talen'){
    if(!ob.chosenLanguages || ob.chosenLanguages.length < 2){
      obShowError('Kies 2 extra talen.'); return false;
    }
  }
  return true;
}

function obShowError(msg){
  const el = document.getElementById('ob-error');
  if(el){ el.textContent = msg; el.style.display = 'block'; setTimeout(()=>el.style.display='none', 3000); }
}

// ── Main render ───────────────────────────────────────
function obRender(){
  const modal = document.getElementById('onboarding-modal');
  if(!modal) return;
  const step = ONBOARDING_STEPS[ob.step];
  const total = ONBOARDING_STEPS.length - 1; // -1: laatste stap is 'klaar' (geen voortgang meer nodig)
  const pct = Math.round((ob.step / (total)) * 100);

  let html = `
    <div class="ob-header">
      <div class="ob-title">✨ Nieuw Karakter Aanmaken</div>
      <div class="ob-progress-bar"><div class="ob-progress-fill" style="width:${pct}%"></div></div>
      <div class="ob-step-label">Stap ${ob.step + 1} van ${total + 1}</div>
    </div>
    <div class="ob-body" id="ob-body">
  `;

  if(step === 'naam')          html += obStepNaam();
  else if(step === 'ras')      html += obStepRas();
  else if(step === 'klasse')   html += obStepKlasse();
  else if(step === 'tools')    html += obStepTools();
  else if(step === 'achtergrond') html += obStepAchtergrond();
  else if(step === 'bg-tools')    html += obStepBgTools();
  else if(step === 'bg-abilities') html += obStepBgAbilities();
  else if(step === 'scores')   html += obStepScores();
  else if(step === 'skills')   html += obStepSkills();
  else if(step === 'equipment')   html += obStepEquipment();
  else if(step === 'bg-equipment') html += obStepBgEquipment();
  else if(step === 'talen')    html += obStepTalen();
  else if(step === 'klaar')    html += obStepKlaar();

  html += `</div>
    <div id="ob-error" style="display:none;color:var(--danger);font-family:var(--font-display);font-size:0.75rem;text-align:center;padding:6px 0;"></div>
    <div class="ob-footer">
  `;

  if(step !== 'klaar'){
    if(ob.step > 0) html += `<button class="btn" onclick="obBack()">← Terug</button>`;
    else html += `<button class="btn" onclick="closeOnboarding()" style="opacity:0.6;">Annuleer</button>`;
    html += `<button class="btn btn-primary ob-next-btn" onclick="obNext()">
      ${ob.step === total - 1 ? '🎲 Maak karakter aan!' : 'Volgende →'}
    </button>`;
  }

  html += `</div>`;
  modal.querySelector('.ob-content').innerHTML = html;

  // Re-attach name input listener
  const nameInput = document.getElementById('ob-name-input');
  if(nameInput) nameInput.addEventListener('input', e => { ob.name = e.target.value; });
  const alignInput = document.getElementById('ob-alignment-input');
  if(alignInput) alignInput.addEventListener('input', e => { ob.alignment = e.target.value; });
}

// ── Stap 1: Naam ─────────────────────────────────────
function obStepNaam(){
  return `
    <div class="ob-step-title">Hoe heet jouw held?</div>
    <div class="ob-step-desc">Kies een naam die bij jouw karakter past. Je kunt dit later altijd aanpassen.</div>
    <div style="margin-top:20px;">
      <input id="ob-name-input" class="ob-input" placeholder="Bijv. Thorin Eikenschildt..." value="${ob.name}" autofocus
        onkeydown="if(event.key==='Enter') obNext()">
    </div>
    <div class="ob-tip">💡 <strong>Tip:</strong> Een naam met een verhaal maakt je karakter meteen interessanter. Denk aan herkomst, bijnamen of een titel.</div>
  `;
}

// ── Stap 2: Ras ──────────────────────────────────────
function obStepRas(){
  const species = getEnabledSpecies ? getEnabledSpecies() : SPECIES_2024;
  let html = `
    <div class="ob-step-title">Kies je ras</div>
    <div class="ob-step-desc">Je ras bepaalt je startende traits en beinvloedt hoe de wereld jou ziet.</div>
    <div class="ob-grid" style="margin-top:16px;">
  `;
  species.forEach(s => {
    const meta = SPECIES_META[s] || { emoji: '🧙', desc: '' };
    const sel = ob.species === s;
    html += `<div class="ob-card ${sel ? 'ob-selected' : ''}" onclick="obSelectSpecies('${s}')">
      <div class="ob-card-emoji">${meta.emoji}</div>
      <div class="ob-card-name">${s}</div>
      <div class="ob-card-desc">${meta.desc}</div>
    </div>`;
  });
  html += `</div>`;
  if(ob.species){
    const features = SPECIES_FEATURES_2024[ob.species] || [];
    html += `<div class="ob-preview">
      <div class="ob-preview-title">🧬 ${ob.species} traits</div>
      ${features.map(f => `<div class="ob-preview-item"><strong>${f.name}:</strong> ${f.desc}</div>`).join('')}
    </div>`;
  }
  return html;
}

function obSelectSpecies(s){
  ob.species = s;
  obRender();
}

// ── Stap 3: Klasse ───────────────────────────────────
function obStepKlasse(){
  const classes = getEnabledClasses ? getEnabledClasses() : CLASSES_2024;
  let html = `
    <div class="ob-step-title">Kies je klasse</div>
    <div class="ob-step-desc">Je klasse bepaalt hoe je vecht, welke magie je hebt en wat jij voor de groep betekent.</div>
    <div class="ob-grid" style="margin-top:16px;">
  `;
  classes.forEach(c => {
    const meta = CLASS_META[c] || { emoji: '⚔️', style: '' };
    const sel = ob.charClass === c;
    html += `<div class="ob-card ${sel ? 'ob-selected' : ''}" onclick="obSelectClass('${c}')">
      <div class="ob-card-emoji">${meta.emoji}</div>
      <div class="ob-card-name">${c}</div>
      <div class="ob-card-desc">${meta.style}</div>
    </div>`;
  });
  html += `</div>`;
  if(ob.charClass){
    const meta = CLASS_META[ob.charClass];
    html += `<div class="ob-preview">
      <div class="ob-preview-title">${meta.emoji} ${ob.charClass} — details</div>
      <div class="ob-preview-row"><span>Hit Die</span><strong>${meta.hitDie} per level</strong></div>
      <div class="ob-preview-row"><span>Saving Throws</span><strong>${meta.saves.join(' & ')}</strong></div>
      <div class="ob-preview-row"><span>Armor</span><strong>${meta.armor}</strong></div>
      <div class="ob-preview-row"><span>Wapens</span><strong>${meta.weapons}</strong></div>
      <div class="ob-preview-row ob-best-for"><span>✅ Ideaal voor</span><strong>${meta.bestFor}</strong></div>
    </div>`;
  }
  return html;
}

function obSelectClass(c){
  ob.charClass = c;
  // Reset skill keuzes en tool keuzes bij klasse switch
  ob.skills = [];
  ob.toolChoices = [];
  obRender();
}

// ── Stap 4: Tool Proficiencies ───────────────────────
function obStepTools(){
  const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[ob.charClass] : null;
  const fixed = profData?.fixed || [];
  const choice = profData?.choice;
  
  let html = `<div class="ob-step-title">🛠️ Tool Proficiencies</div>`;
  
  // Geen tools nodig voor deze klasse
  if(fixed.length === 0 && !choice){
    html += `
      <div class="ob-step-desc">${ob.charClass} heeft geen speciale tool proficiencies. Je kunt later via je achtergrond of feats extra tools krijgen.</div>
      <div class="ob-no-tools">
        <div style="font-size:2.5rem;margin-bottom:12px;">✓</div>
        <div style="font-family:var(--font-display);font-size:0.9rem;color:var(--text-muted);">Geen keuze nodig — ga door naar de volgende stap!</div>
      </div>
    `;
    return html;
  }
  
  html += `<div class="ob-step-desc">Als ${ob.charClass} krijg je proficiency met bepaalde tools. Dit bepaalt welke items je vakkundig kunt gebruiken.</div>`;
  
  // Vaste tools
  if(fixed.length > 0){
    html += `
      <div class="ob-tools-section">
        <div class="ob-tools-label">Automatisch proficient:</div>
        <div class="ob-tools-fixed">
    `;
    fixed.forEach(tool => {
      html += `<span class="ob-tool-chip ob-tool-fixed">🛠️ ${tool}</span>`;
    });
    html += `</div></div>`;
  }
  
  // Keuze-tools
  if(choice){
    const count = choice.count || 1;
    const optionType = choice.options;
    let options = [];
    
    if(typeof TOOLS_DATA !== 'undefined'){
      if(optionType === 'musical_instruments'){
        options = TOOLS_DATA.musical_instruments || [];
      } else if(optionType === 'artisan_or_musical'){
        options = [...(TOOLS_DATA.artisan_tools || []), ...(TOOLS_DATA.musical_instruments || [])];
      } else if(optionType === 'artisan_tools'){
        options = TOOLS_DATA.artisan_tools || [];
      } else if(optionType === 'gaming_sets'){
        options = TOOLS_DATA.gaming_sets || [];
      }
    }
    
    html += `
      <div class="ob-tools-section">
        <div class="ob-tools-label">Kies ${count} ${choice.label}:</div>
        <div class="ob-tools-counter">${ob.toolChoices.length} / ${count} gekozen</div>
        <div class="ob-tools-grid">
    `;
    
    options.forEach(tool => {
      const selected = ob.toolChoices.includes(tool);
      const disabled = !selected && ob.toolChoices.length >= count;
      html += `<div class="ob-tool-option ${selected ? 'ob-tool-selected' : ''} ${disabled ? 'ob-tool-disabled' : ''}" 
        onclick="obToggleTool('${tool.replace(/'/g, "\\'")}', ${count})">
        <span class="ob-tool-icon">${optionType === 'musical_instruments' || (optionType === 'artisan_or_musical' && TOOLS_DATA.musical_instruments?.includes(tool)) ? '🎵' : '🔧'}</span>
        <span class="ob-tool-name">${tool}</span>
        ${selected ? '<span class="ob-tool-check">✓</span>' : ''}
      </div>`;
    });
    
    html += `</div></div>`;
  }
  
  return html;
}

function obToggleTool(tool, maxCount){
  const idx = ob.toolChoices.indexOf(tool);
  if(idx > -1){
    ob.toolChoices.splice(idx, 1);
  } else if(ob.toolChoices.length < maxCount){
    ob.toolChoices.push(tool);
  }
  obRender();
}

// ── Stap 5: Ability Scores ───────────────────────────
function obStepScores(){
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  const abilityFull = {STR:'Strength',DEX:'Dexterity',CON:'Constitution',INT:'Intelligence',WIS:'Wisdom',CHA:'Charisma'};
  const abilityEmoji = {STR:'💪',DEX:'🤸',CON:'❤️',INT:'🧠',WIS:'👁️',CHA:'✨'};
  const abilityDesc = {
    STR:'Melee aanvallen, dragen, klimmen',
    DEX:'Ranged aanvallen, AC, Stealth',
    CON:'HP per level, concentratie',
    INT:'Arcana, History, Wizard spreuken',
    WIS:'Perception, Inzicht, Cleric spreuken',
    CHA:'Persuasion, Bard/Paladin spreuken'
  };
  const classImportant = {
    Barbarian:['STR','CON'], Bard:['CHA','DEX'], Cleric:['WIS','CON'],
    Druid:['WIS','CON'], Fighter:['STR','CON'], Monk:['DEX','WIS'],
    Paladin:['STR','CHA'], Ranger:['DEX','WIS'], Rogue:['DEX','INT'],
    Sorcerer:['CHA','CON'], Warlock:['CHA','CON'], Wizard:['INT','CON']
  };
  const important = classImportant[ob.charClass] || [];
  // Toon welke abilities bonus kunnen krijgen van achtergrond
  const bgAbilityList = (typeof BACKGROUND_ABILITIES_2024 !== 'undefined') ? BACKGROUND_ABILITIES_2024[ob.background] : null;

  // Methode-kiezer
  let html = `<div class="ob-step-title">Ability Scores</div>`;

  // Toon welke abilities bonus krijgen van achtergrond
  if(bgAbilityList && bgAbilityList.length){
    const modeLabel = ob.bgAbilityMode === 'allOne'
      ? `+1 op ${bgAbilityList.join(', ')}`
      : (ob.bgAbilityPrimary && ob.bgAbilitySecondary)
        ? `+2 ${ob.bgAbilityPrimary}, +1 ${ob.bgAbilitySecondary}`
        : `keuze uit ${bgAbilityList.join(', ')}`;
    html += `
      <div style="background:rgba(200,184,154,0.12);border:1px solid var(--accent);border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:0.8rem;">
        🎒 <strong>${ob.background}</strong> geeft: <strong>${modeLabel}</strong>
        <span style="color:var(--text-muted);"> — worden na toewijzing opgeteld</span>
      </div>
    `;
  }

  html += `<div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;">`;
  [{id:'standard',label:'🎯 Standard Array',desc:'Vaste waarden: 15,14,13,12,10,8'},
   {id:'dice',label:'🎲 Dice Rolling',desc:'4d6, laagste weg — klassiek!'},
   {id:'pointbuy',label:'⚖️ Point Buy',desc:'27 punten vrij verdelen'}
  ].forEach(m => {
    const sel = ob.scoreMethod === m.id;
    html += `<div onclick="obSetScoreMethod('${m.id}')" class="ob-score-method-btn" style="flex:1;min-width:80px;padding:10px 6px;border-radius:8px;cursor:pointer;text-align:center;border:2px solid ${sel?'var(--accent)':'var(--border)'};background:${sel?'rgba(200, 184, 154, 0.15)':'var(--bg-card, var(--surface2))'};">
      <div style="font-family:var(--font-display);font-size:0.78rem;color:${sel?'var(--accent)':'var(--text)'};">${m.label}</div>
      <div style="font-size:0.66rem;color:var(--text-muted);margin-top:3px;">${m.desc}</div>
    </div>`;
  });
  html += `</div>`;

  // Standard Array
  if(ob.scoreMethod === 'standard'){
    const used = new Set(Object.values(ob.scoreAssignments));
    html += `<div class="ob-step-desc" style="margin-bottom:10px;">Klik een getal, dan een ability om toe te wijzen.</div><div class="ob-scores-available">`;
    STANDARD_ARRAY.forEach((val, idx) => {
      html += `<div class="ob-score-chip ${used.has(idx)?'ob-chip-used':''}" id="ob-chip-${idx}" onclick="obSelectChip(${idx})">${val}</div>`;
    });
    html += `</div><div class="ob-abilities-grid">`;
    abilities.forEach(ab => {
      const assignedIdx = ob.scoreAssignments[ab];
      const assignedVal = assignedIdx !== undefined ? STANDARD_ARRAY[assignedIdx] : null;
      const isImportant = important.includes(ab);
      html += `<div class="ob-ability-slot ${assignedVal!==null?'ob-ability-filled':''} ${isImportant?'ob-ability-important':''}" onclick="obAssignScore('${ab}')">
        <div class="ob-ability-emoji">${abilityEmoji[ab]}</div>
        <div class="ob-ability-name">${abilityFull[ab]}</div>
        <div class="ob-ability-score">${assignedVal!==null?assignedVal:'—'}</div>
        <div class="ob-ability-desc">${abilityDesc[ab]}</div>
        ${isImportant?'<div class="ob-ability-badge">Belangrijk voor '+ob.charClass+'</div>':''}
      </div>`;
    });
    html += `</div>`;
    if(Object.keys(ob.scoreAssignments).length===6) html += `<div class="ob-tip ob-tip-success">✅ Alle abilities verdeeld!</div>`;
  }

  // Dice Rolling
  else if(ob.scoreMethod === 'dice'){
    const allRolled = abilities.every(ab => ob.diceRolls[ab] !== undefined);
    html += `<div class="ob-step-desc" style="margin-bottom:10px;">Gooi 4d6 per ability — de laagste dobbelsteen wordt weggegooid.</div>`;
    html += `<button class="btn ${allRolled?'':'btn-success'}" onclick="obRollAllDice()" style="width:100%;margin-bottom:12px;padding:10px;font-size:0.9rem;">${allRolled?'🎲 Opnieuw gooien':'🎲 Gooi alle abilities'}</button>`;
    html += `<div class="ob-abilities-grid">`;
    abilities.forEach(ab => {
      const val = ob.diceRolls[ab];
      const rolls = ob.diceRollDetails && ob.diceRollDetails[ab];
      const isImportant = important.includes(ab);
      html += `<div class="ob-ability-slot ${val!==undefined?'ob-ability-filled':''} ${isImportant?'ob-ability-important':''}" style="position:relative;">
        <div class="ob-ability-emoji">${abilityEmoji[ab]}</div>
        <div class="ob-ability-name">${abilityFull[ab]}</div>
        <div class="ob-ability-score">${val!==undefined?val:'—'}</div>
        <div class="ob-ability-desc">${rolls?'['+rolls.join(',')+']':abilityDesc[ab]}</div>
        ${isImportant?'<div class="ob-ability-badge">Belangrijk voor '+ob.charClass+'</div>':''}
        ${val!==undefined?'<button onclick="event.stopPropagation();obRollOneDice(\''+ab+'\')" style="position:absolute;top:4px;right:4px;font-size:0.6rem;padding:1px 5px;" class="btn" title="Hergooi">🎲</button>':''}
      </div>`;
    });
    html += `</div>`;
    if(allRolled){
      const total = abilities.reduce((s,ab)=>s+(ob.diceRolls[ab]||0),0);
      html += `<div class="ob-tip ob-tip-success">✅ Totaal: ${total} — Klik 🎲 op een ability om alleen die te hergoooien.</div>`;
    }
  }

  // Point Buy
  else if(ob.scoreMethod === 'pointbuy'){
    const pbCost = {8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
    const spent = abilities.reduce((s,ab)=>s+(pbCost[ob.pointBuyScores[ab]]||0),0);
    const remaining = 27 - spent;
    html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);">
      <span style="font-family:var(--font-display);font-size:0.85rem;">⚖️ Punten over:</span>
      <span style="font-family:var(--font-display);font-size:1.1rem;color:${remaining<0?'var(--danger)':remaining===0?'var(--success)':'var(--accent)'};">${remaining} / 27</span>
    </div><div class="ob-abilities-grid">`;
    abilities.forEach(ab => {
      const val = ob.pointBuyScores[ab] || 8;
      const cost = pbCost[val] || 0;
      const costNext = pbCost[val+1] !== undefined ? pbCost[val+1] : 99;
      const isImportant = important.includes(ab);
      const canInc = val < 15 && remaining >= (costNext - cost);
      const canDec = val > 8;
      html += `<div class="ob-ability-slot ob-ability-filled ${isImportant?'ob-ability-important':''}">
        <div class="ob-ability-emoji">${abilityEmoji[ab]}</div>
        <div class="ob-ability-name">${abilityFull[ab]}</div>
        <div style="display:flex;align-items:center;gap:6px;margin:4px 0;">
          <button onclick="event.stopPropagation();obPointBuyChange('${ab}',-1)" ${canDec?'':'disabled'} class="btn" style="padding:1px 8px;font-size:1rem;">−</button>
          <span style="font-family:var(--font-display);font-size:1.1rem;min-width:24px;text-align:center;">${val}</span>
          <button onclick="event.stopPropagation();obPointBuyChange('${ab}',1)" ${canInc?'':'disabled'} class="btn" style="padding:1px 8px;font-size:1rem;">+</button>
        </div>
        <div class="ob-ability-desc">Kost: ${cost} pt</div>
        ${isImportant?'<div class="ob-ability-badge">Belangrijk voor '+ob.charClass+'</div>':''}
      </div>`;
    });
    html += `</div>`;
    if(remaining===0) html += `<div class="ob-tip ob-tip-success">✅ Alle punten verdeeld!</div>`;
    if(remaining<0)   html += `<div class="ob-tip" style="color:var(--danger);">⚠️ Te veel punten uitgegeven!</div>`;
  }

  return html;
}

let obSelectedChip = null;

function obSelectChip(idx){
  const used = new Set(Object.values(ob.scoreAssignments));
  if(used.has(idx)){
    // Deselect: verwijder de assignment
    for(const [ab, i] of Object.entries(ob.scoreAssignments)){
      if(i === idx){ delete ob.scoreAssignments[ab]; break; }
    }
    obSelectedChip = null;
    obRender(); return;
  }
  obSelectedChip = idx;
  // Highlight chip
  document.querySelectorAll('.ob-score-chip').forEach((el, i) => {
    el.classList.toggle('ob-chip-selected', i === idx);
  });
}

function obAssignScore(ability){
  if(obSelectedChip === null){
    // Deselect existing assignment
    if(ob.scoreAssignments[ability] !== undefined){
      delete ob.scoreAssignments[ability];
      obRender();
    }
    return;
  }
  // Assign chip to ability
  // First remove any existing assignment of this chip
  for(const [ab, i] of Object.entries(ob.scoreAssignments)){
    if(i === obSelectedChip){ delete ob.scoreAssignments[ab]; break; }
  }
  ob.scoreAssignments[ability] = obSelectedChip;
  obSelectedChip = null;
  obRender();
}

// ── Score methode helpers ─────────────────────────────
function obSetScoreMethod(method){
  ob.scoreMethod = method;
  // Reset scores bij wisselen
  ob.scoreAssignments = {};
  ob.diceRolls = {};
  ob.diceRollDetails = {};
  ob.pointBuyScores = { STR:8, DEX:8, CON:8, INT:8, WIS:8, CHA:8 };
  obSelectedChip = null;
  obRender();
}

function obRollAllDice(){
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  if(!ob.diceRollDetails) ob.diceRollDetails = {};
  abilities.forEach(ab => obRollOneDice(ab, true));
  obRender();
}

function obRollOneDice(ab, batch = false){
  if(!ob.diceRollDetails) ob.diceRollDetails = {};
  // Gooi 4d6, gooi de laagste weg
  const rolls = [1,2,3,4].map(() => Math.floor(Math.random()*6)+1);
  const sorted = [...rolls].sort((a,b)=>a-b);
  const kept = sorted.slice(1); // gooi laagste weg
  ob.diceRolls[ab] = kept.reduce((s,v)=>s+v,0);
  ob.diceRollDetails[ab] = rolls; // toon alle 4 worpen
  if(!batch) obRender();
}

function obPointBuyChange(ab, delta){
  const pbCost = {8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
  const cur = ob.pointBuyScores[ab] || 8;
  const next = cur + delta;
  if(next < 8 || next > 15) return;
  const spent = ['STR','DEX','CON','INT','WIS','CHA'].reduce((s,a)=>s+(pbCost[ob.pointBuyScores[a]]||0),0);
  const curCost = pbCost[cur] || 0;
  const nextCost = pbCost[next] || 0;
  const newRemaining = 27 - spent - (nextCost - curCost);
  if(newRemaining < 0) return;
  ob.pointBuyScores[ab] = next;
  obRender();
}


function obStepSkills(){
  const meta = CLASS_META[ob.charClass];
  if(!meta) return '<div>Klasse niet gevonden</div>';
  const pick = meta.pick;
  const available = meta.skills;

  let html = `
    <div class="ob-step-title">Kies je skills</div>
    <div class="ob-step-desc">Kies <strong>${pick}</strong> skills. Proficiency voegt je Proficiency Bonus (+2) toe aan checks met die skill.</div>
    <div class="ob-skill-count ${ob.skills.length === pick ? 'ob-count-done' : ''}">${ob.skills.length} / ${pick} gekozen</div>
    <div class="ob-skills-grid">
  `;
  available.forEach(skill => {
    const selected = ob.skills.includes(skill);
    const displayName = { Athletics:'Athletics',Acrobatics:'Acrobatics',SleightOfHand:'Sleight of Hand',Stealth:'Stealth',
      Arcana:'Arcana',History:'History',Investigation:'Investigation',Nature:'Nature',Religion:'Religion',
      AnimalHandling:'Animal Handling',Insight:'Insight',Medicine:'Medicine',Perception:'Perception',Survival:'Survival',
      Deception:'Deception',Intimidation:'Intimidation',Performance:'Performance',Persuasion:'Persuasion'
    }[skill] || skill;
    const abilityMap = {Athletics:'STR',Acrobatics:'DEX',SleightOfHand:'DEX',Stealth:'DEX',
      Arcana:'INT',History:'INT',Investigation:'INT',Nature:'INT',Religion:'INT',
      AnimalHandling:'WIS',Insight:'WIS',Medicine:'WIS',Perception:'WIS',Survival:'WIS',
      Deception:'CHA',Intimidation:'CHA',Performance:'CHA',Persuasion:'CHA'};
    const ab = abilityMap[skill] || '';
    html += `<div class="ob-skill-chip ${selected ? 'ob-skill-selected' : ''}" onclick="obToggleSkill('${skill}')">
      <span class="ob-skill-ab">${ab}</span>
      <span class="ob-skill-name">${displayName}</span>
      ${selected ? '<span class="ob-skill-check">✓</span>' : ''}
    </div>`;
  });
  html += `</div>`;
  return html;
}

function obToggleSkill(skill){
  const meta = CLASS_META[ob.charClass];
  const pick = meta?.pick || 2;
  if(ob.skills.includes(skill)){
    ob.skills = ob.skills.filter(s => s !== skill);
  } else {
    if(ob.skills.length >= pick){
      obShowError(`Je mag maar ${pick} skills kiezen voor ${ob.charClass}.`);
      return;
    }
    ob.skills.push(skill);
  }
  obRender();
}

// ── Stap 6: Starting Equipment ───────────────────────
function obStepEquipment(){
  const eqData = (typeof CLASS_STARTING_EQUIPMENT !== 'undefined') ? CLASS_STARTING_EQUIPMENT[ob.charClass] : null;
  if(!eqData) return `<div class="ob-section"><p style="color:var(--text-muted);">Geen equipmentdata gevonden voor ${ob.charClass}.</p></div>`;

  const armorLabels = {
    'Chain Mail': 'Chain Mail (AC 16, Zware Armor)',
    'Chain Shirt': 'Chain Shirt (AC 13, Middel Armor)',
    'Leather': 'Leather Armor (AC 11, Lichte Armor)',
    'Studded Leather': 'Studded Leather (AC 12, Lichte Armor)',
  };

  let html = `<div class="ob-section">
    <div class="ob-section-title">⚔️ Starting Equipment</div>
    <p style="color:var(--text-muted);font-size:0.82rem;margin-bottom:12px;">
      Kies je startuitrusting. Optie A geeft concrete items; Optie B (of C bij Fighter) geeft goud om zelf te kopen.
    </p>
    <div style="display:flex;flex-direction:column;gap:12px;">`;

  eqData.options.forEach(opt => {
    const isSelected = ob.equipmentOption === opt.label;
    html += `
      <div onclick="obSelectEquipment('${opt.label}')" style="
        border: 2px solid ${isSelected ? 'var(--accent)' : 'var(--border)'};
        border-radius: 10px; padding: 14px; cursor: pointer;
        background: ${isSelected ? 'rgba(200, 184, 154, 0.12)' : 'var(--bg-card)'};
        transition: all 0.15s;
      ">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-family:var(--font-display);font-size:0.95rem;color:${isSelected ? 'var(--accent)' : 'var(--text)'};">
            ${isSelected ? '✅' : '⬜'} Optie ${opt.label} — ${opt.description}
          </span>
          <span style="font-family:var(--font-display);font-size:0.85rem;color:var(--gold);">💰 ${opt.gold} GP</span>
        </div>`;

    if(opt.goldOnly){
      html += `<p style="color:var(--text-muted);font-size:0.8rem;margin:0;">
        Je ontvangt ${opt.gold} gp om je eigen uitrusting te kopen bij de start.
      </p>`;
    } else {
      const lines = [];
      if(opt.armor) lines.push(`🛡️ ${armorLabels[opt.armor] || opt.armor}`);
      if(opt.shield) lines.push(`🛡️ Shield (+2 AC)`)
      if(opt.weapons && opt.weapons.length){
        // Groepeer duplicaten
        const wCounts = {};
        opt.weapons.forEach(w => { wCounts[w.name] = (wCounts[w.name]||0)+1; });
        Object.entries(wCounts).forEach(([n,c]) => {
          const mastery = (typeof WEAPON_MASTERY !== 'undefined') ? WEAPON_MASTERY[n] : '';
          lines.push(`⚔️ ${c > 1 ? c+'× ' : ''}${n}${mastery ? ' <span style="color:var(--accent);font-size:0.72rem;">['+mastery+']</span>' : ''}`);
        });
      }
      if(opt.ammo) opt.ammo.forEach(a => lines.push(`🏹 ${a.qty}× ${a.name}`));
      if(opt.gear) opt.gear.forEach(g => lines.push(`🎒 ${g}`));
      if(opt.items) opt.items.forEach(i => lines.push(`🎒 ${i}`));
      lines.push(`💰 ${opt.gold} GP`);
      html += `<div style="display:flex;flex-wrap:wrap;gap:5px 12px;">
        ${lines.map(l => `<span style="font-size:0.78rem;color:var(--text-muted);">${l}</span>`).join('')}
      </div>`;

      // Choice items (bv. musical instrument)
      if(isSelected && opt.choiceItems){
        opt.choiceItems.forEach((ci, ciIdx) => {
          const currentVal = ob.equipmentChoices[ci.label] || '';
          html += `
            <div style="margin-top:10px;">
              <label style="font-size:0.8rem;color:var(--text);display:block;margin-bottom:4px;">🎵 Kies: ${ci.label}</label>
              <select data-choice-idx="${ciIdx}" data-eq-option="${opt.label}"
                onchange="obSelectEquipmentChoice(this.dataset.eqOption, this.dataset.choiceIdx, this.value)"
                onclick="event.stopPropagation()"
                style="width:100%;padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--bg-input);color:var(--text);font-size:0.82rem;">
                <option value="">— Kies een item —</option>
                ${ci.options.map(o => `<option value="${o}" ${currentVal===o?'selected':''}>${o}</option>`).join('')}
              </select>
            </div>`;
        });
      }
    }
    html += `</div>`;
  });

  html += `</div></div>`;
  return html;
}

function obSelectEquipment(label){
  ob.equipmentOption = label;
  ob.equipmentChoices = {}; // Reset keuzes bij verandering
  obRender();
}

function obSelectEquipmentChoice(optionLabel, choiceIdx, value){
  const eqData = (typeof CLASS_STARTING_EQUIPMENT !== 'undefined') ? CLASS_STARTING_EQUIPMENT[ob.charClass] : null;
  if(!eqData) return;
  const opt = eqData.options.find(o => o.label === optionLabel);
  if(!opt || !opt.choiceItems) return;
  const ci = opt.choiceItems[parseInt(choiceIdx)];
  if(!ci) return;
  ob.equipmentChoices[ci.label] = value;
}

// ── Stap 6: Achtergrond ──────────────────────────────
function obStepAchtergrond(){
  const backgrounds = getEnabledBackgrounds ? getEnabledBackgrounds() : BACKGROUNDS_2024;
  const alignments = ['Lawful Good','Neutral Good','Chaotic Good','Lawful Neutral','True Neutral','Chaotic Neutral','Lawful Evil','Neutral Evil','Chaotic Evil'];

  let html = `
    <div class="ob-step-title">Achtergrond & uitlijning</div>
    <div class="ob-step-desc">Je achtergrond bepaalt je herkomst, extra skills en een Origin Feat.</div>
    <div class="ob-grid ob-bg-grid" style="margin-top:12px;">
  `;
  backgrounds.forEach(bg => {
    const meta = BACKGROUND_META[bg] || { emoji: '📜', desc: '', feat: '' };
    const sel = ob.background === bg;
    html += `<div class="ob-card ob-bg-card ${sel ? 'ob-selected' : ''}" onclick="obSelectBg('${bg}')">
      <div class="ob-card-emoji">${meta.emoji}</div>
      <div class="ob-card-name">${bg}</div>
      <div class="ob-card-desc">${meta.desc}</div>
      ${meta.feat ? `<div class="ob-feat-badge">Feat: ${meta.feat}</div>` : ''}
    </div>`;
  });
  html += `</div>`;

  html += `<div style="margin-top:16px;">
    <div style="font-family:var(--font-display);font-size:0.7rem;letter-spacing:0.1em;color:var(--text-muted);margin-bottom:6px;">UITLIJNING (optioneel)</div>
    <div class="ob-alignment-grid">`;
  alignments.forEach(a => {
    const sel = ob.alignment === a;
    html += `<div class="ob-alignment-chip ${sel ? 'ob-selected' : ''}" onclick="obSelectAlignment('${a}')">${a}</div>`;
  });
  html += `</div></div>`;
  return html;
}

function obSelectBg(bg){ ob.background = bg; ob.bgToolChoice = null; ob.bgEquipmentOption = null; ob.bgAbilityMode = 'twoPlusOne'; ob.bgAbilityPrimary = null; ob.bgAbilitySecondary = null; obRender(); }
function obSelectAlignment(a){ ob.alignment = ob.alignment === a ? '' : a; obRender(); }

// ── Stap: Achtergrond Ability Score Bonussen ──────────
function obStepBgAbilities(){
  const bg = ob.background;
  const abilities = (typeof BACKGROUND_ABILITIES_2024 !== 'undefined') ? BACKGROUND_ABILITIES_2024[bg] : null;
  const skills = (typeof BACKGROUND_SKILLS_2024 !== 'undefined') ? BACKGROUND_SKILLS_2024[bg] : [];
  const mode = ob.bgAbilityMode || 'twoPlusOne'; // 'twoPlusOne' of 'allOne'
  const primary = ob.bgAbilityPrimary; // welke ability de +2 krijgt

  const skillNames = {
    Athletics:'Athletics', Acrobatics:'Acrobatics', SleightOfHand:'Sleight of Hand', Stealth:'Stealth',
    Arcana:'Arcana', History:'History', Investigation:'Investigation', Nature:'Nature', Religion:'Religion',
    AnimalHandling:'Animal Handling', Insight:'Insight', Medicine:'Medicine', Perception:'Perception', Survival:'Survival',
    Deception:'Deception', Intimidation:'Intimidation', Performance:'Performance', Persuasion:'Persuasion'
  };

  let html = `
    <div class="ob-step-title">📊 Ability Score Bonussen</div>
    <div class="ob-step-desc">
      De <strong>${bg}</strong> achtergrond geeft bonussen op 3 abilities. Kies hoe je ze verdeelt (PHB 2024):
    </div>
  `;

  // Keuze: +2/+1 of +1/+1/+1
  html += `
    <div style="display:flex;gap:10px;margin:12px 0;flex-wrap:wrap;">
      <div onclick="obSetBgAbilityMode('twoPlusOne')" style="
        flex:1;min-width:120px;padding:12px;border-radius:10px;cursor:pointer;text-align:center;
        border:2px solid ${mode==='twoPlusOne'?'var(--accent)':'var(--border)'};
        background:${mode==='twoPlusOne'?'rgba(200,184,154,0.15)':'var(--bg-card)'};
        transition:all 0.15s;">
        <div style="font-size:1.1rem;font-weight:800;color:${mode==='twoPlusOne'?'var(--accent)':'var(--text)'};">+2 / +1</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px;">Eén +2, één +1</div>
      </div>
      <div onclick="obSetBgAbilityMode('allOne')" style="
        flex:1;min-width:120px;padding:12px;border-radius:10px;cursor:pointer;text-align:center;
        border:2px solid ${mode==='allOne'?'var(--accent)':'var(--border)'};
        background:${mode==='allOne'?'rgba(200,184,154,0.15)':'var(--bg-card)'};
        transition:all 0.15s;">
        <div style="font-size:1.1rem;font-weight:800;color:${mode==='allOne'?'var(--accent)':'var(--text)'};">+1 / +1 / +1</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px;">Alle drie +1</div>
      </div>
    </div>
  `;

  // De 3 abilities tonen
  if(abilities && abilities.length === 3){
    if(mode === 'allOne'){
      // Alle drie +1 — gewoon tonen, geen extra keuze
      html += `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:16px;margin:12px 0;">
          <div style="font-weight:600;margin-bottom:10px;color:var(--text);">Elke ability krijgt +1:</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${abilities.map(ab => `
              <div style="flex:1;min-width:70px;padding:10px;border-radius:8px;background:rgba(200,184,154,0.12);border:1px solid var(--accent);text-align:center;">
                <div style="font-size:1.4rem;font-weight:800;color:var(--accent);">+1</div>
                <div style="font-weight:700;font-size:0.9rem;">${ab}</div>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:10px;font-size:0.78rem;color:var(--text-muted);">✅ Totaal: +3 verdeeld over ${abilities.join(', ')}</div>
        </div>
      `;
    } else {
      // +2/+1 modus — stap 1: kies +2, stap 2: kies +1 uit de overige twee
      const secondary = ob.bgAbilitySecondary;

      // Stap 1: kies welke ability +2 krijgt
      html += `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:16px;margin:12px 0;">
          <div style="font-weight:600;margin-bottom:10px;color:var(--text);">Stap 1 — Kies welke ability <strong style="color:var(--accent);">+2</strong> krijgt:</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${abilities.map(ab => {
              const isSel = primary === ab;
              return `
                <div onclick="obSetBgAbilityPrimary('${ab}')" style="
                  flex:1;min-width:80px;padding:12px;border-radius:8px;cursor:pointer;text-align:center;
                  border:2px solid ${isSel?'var(--accent)':'var(--border)'};
                  background:${isSel?'rgba(200,184,154,0.18)':'var(--bg-card)'};
                  transition:all 0.15s;">
                  <div style="font-size:1.5rem;font-weight:800;color:${isSel?'var(--accent)':'var(--text-muted)'};">${isSel?'+2':'?'}</div>
                  <div style="font-weight:700;font-size:0.9rem;">${ab}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      // Stap 2: pas zichtbaar als stap 1 gedaan is
      if(primary){
        const remaining = abilities.filter(a => a !== primary);
        html += `
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:16px;margin:12px 0;">
            <div style="font-weight:600;margin-bottom:10px;color:var(--text);">Stap 2 — Kies welke ability <strong style="color:var(--accent);">+1</strong> krijgt:</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              ${remaining.map(ab => {
                const isSel = secondary === ab;
                return `
                  <div onclick="obSetBgAbilitySecondary('${ab}')" style="
                    flex:1;min-width:80px;padding:12px;border-radius:8px;cursor:pointer;text-align:center;
                    border:2px solid ${isSel?'var(--accent)':'var(--border)'};
                    background:${isSel?'rgba(200,184,154,0.18)':'var(--bg-card)'};
                    transition:all 0.15s;">
                    <div style="font-size:1.5rem;font-weight:800;color:${isSel?'var(--accent)':'var(--text-muted)'};">${isSel?'+1':'?'}</div>
                    <div style="font-weight:700;font-size:0.9rem;">${ab}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // Samenvatting als beide keuzes gemaakt zijn
      if(primary && secondary){
        const zero = abilities.find(a => a !== primary && a !== secondary);
        html += `
          <div style="padding:12px;border-radius:8px;background:rgba(200,184,154,0.12);border:1px solid var(--accent);font-size:0.85rem;margin-top:4px;">
            ✅ <strong>${primary}</strong> +2 &nbsp;·&nbsp; <strong>${secondary}</strong> +1 &nbsp;·&nbsp; <span style="color:var(--text-muted);">${zero} +0</span>
          </div>
        `;
      }
    }
  }

  // Skill proficiencies tonen
  if(skills && skills.length > 0){
    html += `
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:14px;margin:10px 0;">
        <div style="font-weight:600;margin-bottom:8px;color:var(--text);">🎯 Gratis Skill Proficiencies</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${skills.map(s => `
            <div style="padding:6px 14px;border-radius:20px;background:rgba(200,184,154,0.15);border:1px solid var(--accent);font-size:0.85rem;font-weight:600;">
              ✓ ${skillNames[s] || s}
            </div>
          `).join('')}
        </div>
        <div style="margin-top:8px;font-size:0.78rem;color:var(--text-muted);">Automatisch toegevoegd als proficiency.</div>
      </div>
    `;
  }

  // Feat tonen
  const featName = (typeof BACKGROUND_FEATS_2024 !== 'undefined') ? BACKGROUND_FEATS_2024[bg] : null;
  if(featName){
    html += `
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:14px;margin:10px 0;">
        <div style="font-weight:600;margin-bottom:4px;color:var(--text);">✨ Origin Feat</div>
        <div style="font-size:0.9rem;font-weight:600;color:var(--accent);">${featName}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">Automatisch toegevoegd aan je features.</div>
      </div>
    `;
  }

  return html;
}

function obSetBgAbilityMode(mode){
  ob.bgAbilityMode = mode;
  if(mode === 'allOne'){ ob.bgAbilityPrimary = null; ob.bgAbilitySecondary = null; }
  obRender();
}
function obSetBgAbilityPrimary(ab){ ob.bgAbilityPrimary = ab; ob.bgAbilitySecondary = null; obRender(); }
function obSetBgAbilitySecondary(ab){ ob.bgAbilitySecondary = ab; obRender(); }

// ── Stap: Talen ───────────────────────────────────────
function obStepTalen(){
  if(!ob.chosenLanguages) ob.chosenLanguages = [];
  const languages = (typeof STANDARD_LANGUAGES_2024 !== 'undefined') ? STANDARD_LANGUAGES_2024 : ['Common','Elvish','Dwarvish','Draconic'];

  let html = `
    <div class="ob-step-title">🗣️ Talen</div>
    <div class="ob-step-desc">
      Kies <strong>2 extra talen</strong>. Je karakter kent altijd <strong>Common</strong> plus de taal van je species. 
      De achtergrond geeft 2 vrij te kiezen talen. (PHB 2024)
    </div>
    <div class="ob-skill-count ${ob.chosenLanguages.length >= 2 ? 'ob-count-done' : ''}">${ob.chosenLanguages.length} / 2 gekozen</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
  `;

  languages.filter(l => l !== 'Common').forEach(lang => {
    const selected = ob.chosenLanguages.includes(lang);
    html += `
      <div onclick="obToggleLang('${lang}')" style="
        padding:8px 14px;border-radius:20px;cursor:pointer;font-size:0.85rem;
        border:2px solid ${selected ? 'var(--accent)' : 'var(--border)'};
        background:${selected ? 'rgba(200,184,154,0.15)' : 'var(--bg-card)'};
        color:${selected ? 'var(--accent)' : 'var(--text)'};
        font-weight:${selected ? '600' : '400'};
        transition:all 0.15s;
      ">${selected ? '✓ ' : ''}${lang}</div>
    `;
  });

  html += `</div>
    <div style="margin-top:14px;padding:10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--border);font-size:0.78rem;color:var(--text-muted);">
      ✅ Je kent altijd: <strong>Common</strong> (plus je species taal via je ras).
    </div>
  `;

  return html;
}

function obToggleLang(lang){
  if(!ob.chosenLanguages) ob.chosenLanguages = [];
  if(ob.chosenLanguages.includes(lang)){
    ob.chosenLanguages = ob.chosenLanguages.filter(l => l !== lang);
  } else {
    if(ob.chosenLanguages.length >= 2){
      obShowError('Je kan maar 2 extra talen kiezen.'); return;
    }
    ob.chosenLanguages.push(lang);
  }
  obRender();
}

// ── Stap: Achtergrond Tool Keuze ─────────────────────
function obStepBgTools(){
  const bgProf = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;

  // Geen keuze nodig: automatisch doorgaan via skip in obNext (zie obValidate)
  if(!bgProf || !bgProf.choice){
    // Stap overgeslagen: toon informatiescherm
    const fixedTools = bgProf && bgProf.fixed && bgProf.fixed.length > 0 ? bgProf.fixed : [];
    return `
      <div class="ob-step-title">🛠️ Achtergrond Tools</div>
      <div class="ob-step-desc">Jouw achtergrond (${ob.background}) geeft ${fixedTools.length > 0 ? `automatisch: <strong>${fixedTools.join(', ')}</strong>` : 'geen tool proficiency'} mee. Geen keuze nodig.</div>
      <div style="margin-top:16px;padding:14px;border-radius:10px;background:var(--bg-card);border:1px solid var(--border);color:var(--text-muted);text-align:center;">
        ✅ Automatisch toegevoegd — klik op Volgende om door te gaan
      </div>
    `;
  }

  const choice = bgProf.choice;
  const toolsMap = (typeof TOOLS_DATA !== 'undefined') ? TOOLS_DATA : {};
  const options = toolsMap[choice.options] || [];

  let html = `
    <div class="ob-step-title">🛠️ Kies je ${choice.label}</div>
    <div class="ob-step-desc">Je achtergrond (${ob.background}) geeft je proficiency met één ${choice.label.toLowerCase()} naar keuze.</div>
    <div class="ob-grid" style="margin-top:12px;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;">
  `;
  options.forEach(tool => {
    const sel = ob.bgToolChoice === tool;
    html += `<div onclick="obSelectBgTool('${tool.replace(/'/g,"\\'")}');event.stopPropagation()"
      style="padding:10px 12px;border-radius:8px;cursor:pointer;border:2px solid ${sel ? 'var(--accent)' : 'var(--border)'};
      background:${sel ? 'rgba(200,184,154,0.15)' : 'var(--bg-card)'};text-align:center;font-size:0.85rem;transition:all 0.15s;">
      ${sel ? '✅ ' : ''}${tool}
    </div>`;
  });
  html += `</div>`;
  return html;
}

function obSelectBgTool(tool){ ob.bgToolChoice = tool; obRender(); }

// ── Stap: Achtergrond Equipment ──────────────────────
function obStepBgEquipment(){
  const bgEq = (typeof BACKGROUND_EQUIPMENT_2024 !== 'undefined') ? BACKGROUND_EQUIPMENT_2024[ob.background] : null;
  if(!bgEq){
    return `<div class="ob-step-title">🎒 Achtergrond Uitrusting</div>
      <div class="ob-step-desc">Geen uitrustingsdata gevonden voor ${ob.background}. Kies Volgende om door te gaan.</div>`;
  }

  let html = `
    <div class="ob-step-title">🎒 Achtergrond Uitrusting</div>
    <div class="ob-step-desc">Kies je startuitrusting van je achtergrond (${ob.background}), of neem 50 GP.</div>
    <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
  `;

  bgEq.options.forEach(opt => {
    const sel = ob.bgEquipmentOption === opt.label;
    if(opt.goldOnly){
      html += `<div onclick="ob.bgEquipmentOption='${opt.label}';obRender()"
        style="padding:14px 16px;border-radius:10px;cursor:pointer;border:2px solid ${sel ? 'var(--accent)' : 'var(--border)'};
        background:${sel ? 'rgba(200,184,154,0.12)' : 'var(--bg-card)'};">
        <div style="font-weight:600;font-size:0.95rem;">${sel ? '✅ ' : ''}Optie ${opt.label} — ${opt.gold} GP</div>
        <div style="color:var(--text-muted);font-size:0.8rem;margin-top:4px;">Start met goud, koop zelf uitrusting</div>
      </div>`;
    } else {
      const parts = [];
      if(opt.toolGear && opt.toolGear.length) parts.push(...opt.toolGear);
      if(opt.toolGearFromChoice && ob.bgToolChoice) parts.push(ob.bgToolChoice);
      if(opt.weapons) opt.weapons.forEach(w => parts.push(w.name));
      if(opt.ammo) opt.ammo.forEach(a => parts.push(`${a.qty}× ${a.name}`));
      if(opt.items) parts.push(...opt.items);
      html += `<div onclick="ob.bgEquipmentOption='${opt.label}';obRender()"
        style="padding:14px 16px;border-radius:10px;cursor:pointer;border:2px solid ${sel ? 'var(--accent)' : 'var(--border)'};
        background:${sel ? 'rgba(200,184,154,0.12)' : 'var(--bg-card)'};">
        <div style="font-weight:600;font-size:0.95rem;">${sel ? '✅ ' : ''}Optie ${opt.label} — ${opt.gold} GP + uitrusting</div>
        <div style="color:var(--text-muted);font-size:0.82rem;margin-top:6px;line-height:1.5;">${parts.join(' • ')}</div>
      </div>`;
    }
  });

  html += `</div>`;
  return html;
}

// ── Stap 9: Klaar ────────────────────────────────────
function obStepKlaar(){
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  const abilityFull = {STR:'STR',DEX:'DEX',CON:'CON',INT:'INT',WIS:'WIS',CHA:'CHA'};
  const scores = {};
  abilities.forEach(ab => {
    if(ob.scoreMethod === 'dice') scores[ab] = ob.diceRolls[ab] || 10;
    else if(ob.scoreMethod === 'pointbuy') scores[ab] = ob.pointBuyScores[ab] || 8;
    else { const idx = ob.scoreAssignments[ab]; scores[ab] = idx !== undefined ? STANDARD_ARRAY[idx] : 10; }
  });
  const hitDie = CLASS_META[ob.charClass]?.hitDie || 'd8';
  const dieSize = parseInt(hitDie.replace('d',''));
  const conMod = Math.floor((scores.CON - 10) / 2);
  const startHP = dieSize + conMod;

  // Tool proficiencies samenvatting
  let toolsList = [];
  const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[ob.charClass] : null;
  if(profData && profData.fixed) toolsList = toolsList.concat(profData.fixed);
  if(ob.toolChoices && ob.toolChoices.length > 0) toolsList = toolsList.concat(ob.toolChoices);
  // Achtergrond tools
  const bgProfSummary = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;
  if(bgProfSummary){
    if(bgProfSummary.fixed && bgProfSummary.fixed.length > 0) toolsList = toolsList.concat(bgProfSummary.fixed);
    if(bgProfSummary.choice && ob.bgToolChoice) toolsList.push(ob.bgToolChoice);
  }
  toolsList = [...new Set(toolsList)];
  const toolsDisplay = toolsList.length > 0 ? toolsList.join(', ') : 'Geen';

  let html = `
    <div class="ob-step-title">🎉 ${ob.name || 'Jouw held'} is klaar!</div>
    <div class="ob-summary">
      <div class="ob-summary-row ob-summary-hero">
        <span class="ob-summary-big">${CLASS_META[ob.charClass]?.emoji || '⚔️'} ${ob.name}</span>
        <span class="ob-summary-sub">${ob.species} ${ob.charClass} • Level 1</span>
      </div>
      <div class="ob-summary-scores">
  `;
  abilities.forEach(ab => {
    const val = scores[ab];
    const mod = Math.floor((val - 10) / 2);
    const modStr = (mod >= 0 ? '+' : '') + mod;
    html += `<div class="ob-summary-score"><div class="ob-ss-val">${val}</div><div class="ob-ss-mod">${modStr}</div><div class="ob-ss-name">${ab}</div></div>`;
  });
  html += `</div>
      <div class="ob-summary-details">
        <div class="ob-summary-item"><span>❤️ Start HP</span><strong>${startHP} (${hitDie} max + CON)</strong></div>
        <div class="ob-summary-item"><span>🎒 Achtergrond</span><strong>${ob.background}</strong></div>
        ${(()=>{
          const bgAb = (typeof BACKGROUND_ABILITIES_2024 !== 'undefined') ? BACKGROUND_ABILITIES_2024[ob.background] : null;
          if(!bgAb || !bgAb.length) return '';
          let label;
          if(ob.bgAbilityMode === 'allOne'){
            label = bgAb.map(a => `+1 ${a}`).join(', ');
          } else if(ob.bgAbilityPrimary && ob.bgAbilitySecondary){
            const zero = bgAb.find(a => a !== ob.bgAbilityPrimary && a !== ob.bgAbilitySecondary);
            label = `+2 ${ob.bgAbilityPrimary}, +1 ${ob.bgAbilitySecondary}, +0 ${zero}`;
          } else {
            label = 'niet volledig ingesteld';
          }
          return `<div class="ob-summary-item"><span>📊 Ability Bonussen</span><strong>${label}</strong></div>`;
        })()}
        <div class="ob-summary-item"><span>🧠 Skills</span><strong>${ob.skills.map(s => ({Athletics:'Athletics',Acrobatics:'Acrobatics',SleightOfHand:'Sleight of Hand',Stealth:'Stealth',Arcana:'Arcana',History:'History',Investigation:'Investigation',Nature:'Nature',Religion:'Religion',AnimalHandling:'Animal Handling',Insight:'Insight',Medicine:'Medicine',Perception:'Perception',Survival:'Survival',Deception:'Deception',Intimidation:'Intimidation',Performance:'Performance',Persuasion:'Persuasion'}[s] || s)).join(', ')}</strong></div>
        ${(()=>{
          const bgSk = (typeof BACKGROUND_SKILLS_2024 !== 'undefined') ? BACKGROUND_SKILLS_2024[ob.background] : [];
          if(!bgSk || !bgSk.length) return '';
          const nm = {Athletics:'Athletics',Acrobatics:'Acrobatics',SleightOfHand:'Sleight of Hand',Stealth:'Stealth',Arcana:'Arcana',History:'History',Investigation:'Investigation',Nature:'Nature',Religion:'Religion',AnimalHandling:'Animal Handling',Insight:'Insight',Medicine:'Medicine',Perception:'Perception',Survival:'Survival',Deception:'Deception',Intimidation:'Intimidation',Performance:'Performance',Persuasion:'Persuasion'};
          return `<div class="ob-summary-item"><span>📖 BG Skills</span><strong>${bgSk.map(s=>nm[s]||s).join(', ')}</strong></div>`;
        })()}
        <div class="ob-summary-item"><span>🛠️ Tools</span><strong>${toolsDisplay}</strong></div>
        <div class="ob-summary-item"><span>🗣️ Talen</span><strong>Common${ob.chosenLanguages && ob.chosenLanguages.length ? ', ' + ob.chosenLanguages.join(', ') : ''}</strong></div>
        ${ob.alignment ? `<div class="ob-summary-item"><span>⚖️ Uitlijning</span><strong>${ob.alignment}</strong></div>` : ''}
        ${(()=>{
          const eqData = (typeof CLASS_STARTING_EQUIPMENT !== 'undefined') ? CLASS_STARTING_EQUIPMENT[ob.charClass] : null;
          if(!eqData || !ob.equipmentOption) return '';
          const opt = eqData.options.find(o => o.label === ob.equipmentOption);
          if(!opt) return '';
          if(opt.goldOnly) return `<div class="ob-summary-item"><span>⚔️ Uitrusting</span><strong>Optie ${opt.label} — ${opt.gold} GP</strong></div>`;
          const parts = [];
          if(opt.armor) parts.push(opt.armor);
          if(opt.shield) parts.push('Shield');
          if(opt.weapons){ const wCounts={}; opt.weapons.forEach(w=>{wCounts[w.name]=(wCounts[w.name]||0)+1;}); Object.entries(wCounts).forEach(([n,c])=>parts.push(c>1?c+'× '+n:n)); }
          if(opt.ammo) opt.ammo.forEach(a=>parts.push(a.qty+'× '+a.name));
          if(opt.items) opt.items.forEach(i=>parts.push(i));
          Object.entries(ob.equipmentChoices).forEach(([k,v])=>{ if(v) parts.push(v); });
          return `<div class="ob-summary-item"><span>⚔️ Uitrusting</span><strong>Optie ${opt.label} — ${parts.join(', ')}, ${opt.gold} GP</strong></div>`;
        })()}
        ${(()=>{
          const bgEq = (typeof BACKGROUND_EQUIPMENT_2024 !== 'undefined') ? BACKGROUND_EQUIPMENT_2024[ob.background] : null;
          if(!bgEq || !ob.bgEquipmentOption) return '';
          const bgOpt = bgEq.options.find(o => o.label === ob.bgEquipmentOption);
          if(!bgOpt) return '';
          if(bgOpt.goldOnly) return `<div class="ob-summary-item"><span>🎒 Achtergrond uitrusting</span><strong>Optie B — ${bgOpt.gold} GP</strong></div>`;
          const bparts = [];
          if(bgOpt.toolGear) bparts.push(...bgOpt.toolGear);
          if(bgOpt.toolGearFromChoice && ob.bgToolChoice) bparts.push(ob.bgToolChoice);
          if(bgOpt.weapons) bgOpt.weapons.forEach(w=>bparts.push(w.name));
          if(bgOpt.ammo) bgOpt.ammo.forEach(a=>bparts.push(a.qty+'× '+a.name));
          if(bgOpt.items) bparts.push(...bgOpt.items);
          return `<div class="ob-summary-item"><span>🎒 Achtergrond uitrusting</span><strong>Optie A — ${bparts.join(', ')}, ${bgOpt.gold} GP</strong></div>`;
        })()}
      </div>
    </div>
    <button class="btn btn-success ob-finish-btn" onclick="obFinish()" style="width:100%;margin-top:16px;font-size:1rem;padding:14px;">
      ⚔️ Begin je avontuur!
    </button>
    <button class="btn" onclick="obBack()" style="width:100%;margin-top:8px;opacity:0.7;">← Terug en aanpassen</button>
  `;
  return html;
}

// ── Finish: schrijf naar state en laad app ────────────
function obFinish(){
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  const scores = {};
  abilities.forEach(ab => {
    if(ob.scoreMethod === 'dice') scores[ab] = ob.diceRolls[ab] || 10;
    else if(ob.scoreMethod === 'pointbuy') scores[ab] = ob.pointBuyScores[ab] || 8;
    else { const idx = ob.scoreAssignments[ab]; scores[ab] = idx !== undefined ? STANDARD_ARRAY[idx] : 10; }
  });

  // Achtergrond ability score bonussen toepassen (PHB 2024)
  const bgAbilityList = (typeof BACKGROUND_ABILITIES_2024 !== 'undefined') ? BACKGROUND_ABILITIES_2024[ob.background] : null;
  if(bgAbilityList && bgAbilityList.length === 3){
    if(ob.bgAbilityMode === 'allOne'){
      bgAbilityList.forEach(ab => { scores[ab] = Math.min(20, (scores[ab] || 10) + 1); });
    } else {
      const pri = ob.bgAbilityPrimary;
      const sec = ob.bgAbilitySecondary;
      if(pri) scores[pri] = Math.min(20, (scores[pri] || 10) + 2);
      if(sec) scores[sec] = Math.min(20, (scores[sec] || 10) + 1);
    }
  }

  const hitDie = CLASS_META[ob.charClass]?.hitDie || 'd8';
  const dieSize = parseInt(hitDie.replace('d',''));
  const conMod = Math.floor((scores.CON - 10) / 2);
  const startHP = Math.max(1, dieSize + conMod);

  // Saving throw profs per class
  const saveProfs = {
    Barbarian:{STR:true,CON:true}, Bard:{DEX:true,CHA:true}, Cleric:{WIS:true,CHA:true},
    Druid:{INT:true,WIS:true}, Fighter:{STR:true,CON:true}, Monk:{STR:true,DEX:true},
    Paladin:{WIS:true,CHA:true}, Ranger:{STR:true,DEX:true}, Rogue:{DEX:true,INT:true},
    Sorcerer:{CON:true,CHA:true}, Warlock:{WIS:true,CHA:true}, Wizard:{INT:true,WIS:true}
  };
  const saves = saveProfs[ob.charClass] || {};
  const savingThrowProf = { STR:false,DEX:false,CON:false,INT:false,WIS:false,CHA:false, ...saves };

  // Skill proficiencies: klasse skills + achtergrond skills
  const skillProf = Object.fromEntries(Object.keys(state.skillProf || {}).map(k => [k, 'none']));
  ob.skills.forEach(s => { skillProf[s] = 'prof'; });
  // Achtergrond skills automatisch toevoegen (PHB 2024)
  const bgSkills = (typeof BACKGROUND_SKILLS_2024 !== 'undefined') ? BACKGROUND_SKILLS_2024[ob.background] : [];
  if(bgSkills) bgSkills.forEach(s => { if(skillProf[s] !== undefined) skillProf[s] = 'prof'; });

  // Tool proficiencies: combineer vaste klasse tools + gekozen tools + achtergrond tools
  let toolsList = [];
  const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[ob.charClass] : null;
  if(profData){
    if(profData.fixed) toolsList = toolsList.concat(profData.fixed);
  }
  if(ob.toolChoices && ob.toolChoices.length > 0){
    toolsList = toolsList.concat(ob.toolChoices);
  }
  // Achtergrond tools
  const bgProfData = (typeof BACKGROUND_TOOL_PROFICIENCIES !== 'undefined') ? BACKGROUND_TOOL_PROFICIENCIES[ob.background] : null;
  if(bgProfData){
    if(bgProfData.fixed && bgProfData.fixed.length > 0) toolsList = toolsList.concat(bgProfData.fixed);
    if(bgProfData.choice && ob.bgToolChoice) toolsList.push(ob.bgToolChoice);
  }
  // Dedupliceren
  toolsList = [...new Set(toolsList)];
  const toolsString = toolsList.join(', ');

  // Build fresh state
  const key = 'dnd-char-' + Date.now();
  const idx = getCharacterIndex();
  idx.push({ key, name: ob.name });
  saveCharacterIndex(idx);
  localStorage.setItem(CHAR_CURRENT_KEY, key);

  // Load class features (level 1)
  const classFeatures = [];
  if(CLASS_FEATURES_2024 && CLASS_FEATURES_2024[ob.charClass] && CLASS_FEATURES_2024[ob.charClass][1]){
    CLASS_FEATURES_2024[ob.charClass][1].forEach(f => classFeatures.push({ ...f, uses: f.maxUses || 0 }));
  }

  // Load species traits
  const speciesFeatures = [];
  if(SPECIES_FEATURES_2024 && SPECIES_FEATURES_2024[ob.species]){
    SPECIES_FEATURES_2024[ob.species].forEach(f => speciesFeatures.push({ ...f, uses: f.maxUses || 0 }));
  }

  // Load background origin feat
  const featFeatures = [];
  if(BACKGROUND_FEATS_2024 && FEATS_2024){
    const featName = BACKGROUND_FEATS_2024[ob.background];
    if(featName){
      const featData = FEATS_2024.find(f => f.name === featName);
      if(featData) featFeatures.push({ ...featData, origin: true, uses: featData.maxUses || 0 });
    }
  }

  // Spell slots voor level 1 casters
  const spellSlots = {1:{max:0,used:0},2:{max:0,used:0},3:{max:0,used:0},4:{max:0,used:0},5:{max:0,used:0},6:{max:0,used:0},7:{max:0,used:0},8:{max:0,used:0},9:{max:0,used:0}};
  const fullCasters = ['Bard','Cleric','Druid','Sorcerer','Wizard'];
  const halfCasters = ['Paladin','Ranger'];
  const pactCasters = ['Warlock'];
  if(fullCasters.includes(ob.charClass)) spellSlots[1].max = 2;
  else if(halfCasters.includes(ob.charClass)) spellSlots[1].max = 0; // halve casters starten zonder slots op level 1
  else if(pactCasters.includes(ob.charClass)){ spellSlots[1].max = 1; } // Warlock: 1 Pact Slot

  const spellAbility = (typeof getSpellcastingAbility === 'function') ? (getSpellcastingAbility(ob.charClass) || 'none') : 'none';

  // ── Starting Equipment verwerken ─────────────────────
  let startWeapons = [];
  let startInventory = [];
  let startPacks = [];
  let startGP = 0;
  let startArmor = '';

  const eqData = (typeof CLASS_STARTING_EQUIPMENT !== 'undefined') ? CLASS_STARTING_EQUIPMENT[ob.charClass] : null;
  if(eqData && ob.equipmentOption){
    const opt = eqData.options.find(o => o.label === ob.equipmentOption);
    if(opt){
      startGP = opt.gold || 0;

      if(!opt.goldOnly){
        // Wapens → Combat tab
        if(opt.weapons){
          // Thrown wapens dedupliceren: 1 rij per uniek wapen in de wapentabel
          const seen = new Set();
          startWeapons = opt.weapons
            .filter(w => {
              const isThrownWeapon = (typeof THROWN_WEAPONS !== 'undefined') && THROWN_WEAPONS.has(w.name);
              if(isThrownWeapon){
                if(seen.has(w.name)) return false; // duplicaat overslaan
                seen.add(w.name);
              }
              return true;
            })
            .map(w => ({
              name: w.name,
              mastery: (typeof WEAPON_MASTERY !== 'undefined') ? (WEAPON_MASTERY[w.name] || '') : '',
              atkBonus: '+0',
              damage: w.damage,
              type: w.notes || '',
              notes: '',
              thrown: false
            }));
        }

        // Voor thrown wapens: maak ammo-tellers aan in inventory (gegroepeerd op naam)
        if(typeof THROWN_WEAPONS !== 'undefined'){
          const thrownCounts = {};
          opt.weapons.forEach(w => {
            if(THROWN_WEAPONS.has(w.name)){
              thrownCounts[w.name] = (thrownCounts[w.name] || 0) + 1;
            }
          });
          Object.entries(thrownCounts).forEach(([name, qty]) => {
            // Alleen toevoegen als er nog geen ammo-item met die naam bestaat
            if(!startInventory.find(it => it.isAmmo && it.name === name)){
              startInventory.push({ name, qty, isAmmo: true, ammoMax: qty, ammoModifier: '', isPotion: false, healingDice: '' });
            }
          });
        }

        // Armor → Combat tab
        if(opt.armor) startArmor = opt.armor;

        // Items en packs uitpakken → Inventory
        const allItems = [...(opt.items || []), ...(opt.gear || [])];

        // Keuze-items toevoegen
        if(opt.choiceItems){
          opt.choiceItems.forEach(ci => {
            const chosen = ob.equipmentChoices[ci.label];
            if(chosen) allItems.push(chosen);
          });
        }

        // Ammo als inventory items
        if(opt.ammo){
          opt.ammo.forEach(a => startInventory.push({ name: a.name, qty: a.qty, notes: 'Ammo', equipped: false }));
        }

        // Packs → state.packs; losse items → inventory
        const packData = (typeof PACK_CONTENTS !== 'undefined') ? PACK_CONTENTS : {};
        allItems.forEach(item => {
          if(packData[item]){
            // Pack als pack-kaart opslaan (niet uitpakken)
            if(!startPacks.find(p => p.name === item)){
              startPacks.push({ name: item, expanded: false });
            }
          } else {
            startInventory.push({ name: item, qty: 1, notes: '', equipped: false });
          }
        });
      }
    }
  }

  // ── Achtergrond Equipment verwerken ─────────────────
  const bgEqData = (typeof BACKGROUND_EQUIPMENT_2024 !== 'undefined') ? BACKGROUND_EQUIPMENT_2024[ob.background] : null;
  if(bgEqData && ob.bgEquipmentOption){
    const bgOpt = bgEqData.options.find(o => o.label === ob.bgEquipmentOption);
    if(bgOpt){
      startGP += bgOpt.gold || 0;
      if(!bgOpt.goldOnly){
        // Wapens toevoegen
        if(bgOpt.weapons){
          bgOpt.weapons.forEach(w => {
            // Niet dubbel toevoegen als klasse-equipment al hetzelfde wapen heeft
            if(!startWeapons.find(sw => sw.name === w.name)){
              startWeapons.push({
                name: w.name,
                mastery: (typeof WEAPON_MASTERY !== 'undefined') ? (WEAPON_MASTERY[w.name] || '') : '',
                atkBonus: '+0', damage: w.damage, type: '', notes: 'Achtergrond', thrown: false
              });
            }
          });
        }
        // Ammo
        if(bgOpt.ammo){
          bgOpt.ammo.forEach(a => {
            if(!startInventory.find(it => it.isAmmo && it.name === a.name)){
              startInventory.push({ name: a.name, qty: a.qty, notes: 'Ammo', equipped: false });
            }
          });
        }
        // Tool-gear als inventory items (informatief)
        if(bgOpt.toolGear){
          bgOpt.toolGear.forEach(tg => {
            if(!startInventory.find(it => it.name === tg)){
              startInventory.push({ name: tg, qty: 1, notes: 'Tool', equipped: false });
            }
          });
        }
        // Achtergronden met toolGearFromChoice: voeg de gekozen tool toe als inventory item
        if(bgOpt.toolGearFromChoice && ob.bgToolChoice){
          if(!startInventory.find(it => it.name === ob.bgToolChoice)){
            startInventory.push({ name: ob.bgToolChoice, qty: 1, notes: 'Tool', equipped: false });
          }
        }
        // Items
        if(bgOpt.items){
          bgOpt.items.forEach(item => {
            startInventory.push({ name: item, qty: 1, notes: 'Achtergrond', equipped: false });
          });
        }
      }
    }
  }

  const fresh = {
    charName: ob.name,
    charClass: ob.charClass,
    charSubclass: '',
    charSpecies: ob.species,
    charBackground: ob.background,
    charAlignment: ob.alignment,
    charPlayer: '',
    level: 1,
    hpCurrent: startHP,
    hpMax: startHP,
    hitDice: '1d' + dieSize,
    speed: (()=>{return ob.species==='Goliath'?35:30;})(),
    ac: 10,
    selectedArmor: startArmor,
    shieldEquipped: !!(eqData && ob.equipmentOption && eqData.options.find(o=>o.label===ob.equipmentOption)?.shield),
    abilities: scores,
    skillProf,
    savingThrowProf,
    conditions: {},
    weapons: startWeapons,
    inventory: startInventory,
    packs: startPacks,
    features: { class: classFeatures, subclass:[], species: speciesFeatures, feat: featFeatures, background:[] },
    spells: [],
    spellSlots,
    spellAbility,
    concentrating: false,
    concentrationSpell: '',
    coins: {cp:0,sp:0,ep:0,gp:startGP,pp:0},
    notesSession: '', notesCampaign: '', notesTodo: '',
    languages: ['Common', ...(ob.chosenLanguages || [])].join(', '),
    languageList: ['Common', ...(ob.chosenLanguages || [])],
    personality: '', tools: toolsString,
    toolChoices: ob.toolChoices || [], // Bewaar klasse-keuze tools apart voor weergave
    backgroundTools: (() => {
      const bgT = [];
      if(bgProfData){
        if(bgProfData.fixed) bgT.push(...bgProfData.fixed);
        if(bgProfData.choice && ob.bgToolChoice) bgT.push(ob.bgToolChoice);
      }
      return bgT;
    })(),
    backgroundToolChoice: ob.bgToolChoice || null,
    levelupChoices: {},
    classResources: {},
    actionEconomy: {action:false,bonusAction:false,reaction:false,movement:false},
    deathSaves: {successes:0,failures:0},
    activeEffects: [],
    initiativeList: [],
    beginnerMode: true, // Zet beginner mode aan voor nieuwe spelers
    onboardingDone: true
  };

  localStorage.setItem(key, JSON.stringify(fresh));
  closeOnboarding();
  location.reload();
}

// ── Auto-open bij nieuw/leeg karakter ────────────────
function checkOnboarding(){
  // Open wizard als het karakter geen naam EN geen klasse heeft (echt nieuw)
  if(!state.charName && !state.charClass && !state.onboardingDone){
    setTimeout(() => openOnboarding(), 400);
  }
}
