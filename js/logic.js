// ════════════════════════════════════════════════════
//   ABILITY MATH
// ════════════════════════════════════════════════════
const abilityNames = ['STR','DEX','CON','INT','WIS','CHA'];
const abilityFull = {STR:'Strength',DEX:'Dexterity',CON:'Constitution',INT:'Intelligence',WIS:'Wisdom',CHA:'Charisma'};
const abilityEmoji = {STR:'&#x1F4AA;',DEX:'&#x1F938;',CON:'&#x2764;&#xFE0F;',INT:'&#x1F9E0;',WIS:'&#x1F441;&#xFE0F;',CHA:'&#x2728;'};

function getMod(score){ return Math.floor((score-10)/2); }
function getModStr(score){ const m=getMod(score); return (m>=0?'+':'')+m; }
function getProfBonus(){ const lvl=parseInt(state.level||1); return Math.ceil(lvl/4)+1; }

function getSkillMod(skill){
  const map={Athletics:'STR',Acrobatics:'DEX',SleightOfHand:'DEX',Stealth:'DEX',
    Arcana:'INT',History:'INT',Investigation:'INT',Nature:'INT',Religion:'INT',
    AnimalHandling:'WIS',Insight:'WIS',Medicine:'WIS',Perception:'WIS',Survival:'WIS',
    Deception:'CHA',Intimidation:'CHA',Performance:'CHA',Persuasion:'CHA'};
  const ab=map[skill]; const base=getMod(state.abilities[ab]);
  const prof=state.skillProf[skill]; const pb=getProfBonus();
  if(prof==='expert') return base+pb*2;
  if(prof==='prof') return base+pb;
  return base;
}

// ════════════════════════════════════════════════════
//   AUTOMATISCHE BEREKENINGEN
// ════════════════════════════════════════════════════
function getPassivePerception(){ return 10 + getSkillMod('Perception') + getFeatBonus('passive_perception'); }
function getPassiveInvestigation(){ return 10 + getSkillMod('Investigation') + getFeatBonus('passive_investigation'); }
function getPassiveInsight(){ return 10 + getSkillMod('Insight'); }

function getSpellSaveDC(){
  const ab = state.spellAbility || 'none';
  if(!ab || ab === 'none') return null;
  return 8 + getProfBonus() + getMod(state.abilities[ab]);
}

function getSpellAttackBonus(){
  const ab = state.spellAbility || 'none';
  if(!ab || ab === 'none') return null;
  return getProfBonus() + getMod(state.abilities[ab]);
}

function getCarryingCapacity(){ return state.abilities.STR * 15; }

// ════════════════════════════════════════════════════
//   ACTIVE EFFECTS HELPERS
// ════════════════════════════════════════════════════

// Sum numeric bonuses for a given target from active effects
function getEffectBonus(target){
  const effects = getSyncedEffects().filter(e => e.active && e.targets.includes(target));
  let total = 0;
  effects.forEach(e => {
    const n = parseInt(e.bonus);
    if(!isNaN(n)) total += n;
  });
  return total;
}

// Returns true if any active reminder effect matches this target
function hasReminderEffect(target){
  return getSyncedEffects().some(e => e.active && e.targets.includes('reminder_' + target));
}

// Returns array of active reminder labels for a target
function getReminderLabels(target){
  return getSyncedEffects()
    .filter(e => e.active && e.targets.includes('reminder_' + target))
    .map(e => e.name);
}

// AC with active effects applied
function getEffectiveAC(){
  const effects = getSyncedEffects().filter(e => e.active);
  // Check ac_override (Mage Armor)
  const override = effects.find(e => e.targets.includes('ac_override'));
  let base;
  if(override){
    base = 13 + getMod(state.abilities.DEX);
  } else {
    base = parseInt(state.ac) || 10;
  }
  base += getEffectBonus('ac');
  return base;
}

// Saving throw total for an ability with active effects
function getSaveTotal(ab){
  const base = getMod(state.abilities[ab]);
  const prof = state.savingThrowProf[ab];
  const pb = getProfBonus();
  let total = prof ? base + pb : base;
  total += getEffectBonus('saves_all');
  // Aura of Protection: +CHA mod
  const aura = getSyncedEffects().find(e => e.active && e.id === 'aura_prot');
  if(aura) total += getMod(state.abilities.CHA);
  // Exhaustion penalty
  if(typeof getExhaustionPenalty === 'function') total += getExhaustionPenalty();
  return total;
}
