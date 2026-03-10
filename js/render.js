// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   RENDER ABILITIES
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function renderAbilityScores(){
  const grid=document.getElementById('ability-scores-grid');
  if(!grid) return;
  grid.innerHTML='';
  abilityNames.forEach(ab=>{
    const score=state.abilities[ab];
    const modStr=getModStr(score);
    grid.innerHTML+=`
      <div class="stat-block">
        <div class="stat-label">${abilityEmoji[ab]} ${abilityFull[ab]}</div>
        <input class="editable-number" value="${score}" style="width:60px;font-size:1.5rem;margin:4px 0;"
          oninput="updateAbility('${ab}',this.value)" onchange="renderAll();saveData()">
        <div class="stat-modifier">${modStr}</div>
        <div style="font-size:0.6rem;color:var(--text-muted);font-family:var(--font-display);margin-top:2px;">MOD</div>
      </div>`;
  });
}

function updateAbility(ab,val){
  const n=parseInt(val);
  if(!isNaN(n)&&n>=1&&n<=30){
    state.abilities[ab]=n;
    setTimeout(()=>{ renderSkills(); renderSaves(); renderPassiveScores(); if(ab==='DEX') updateInitiative(); updateSpellStats(); },100);
  }
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   SKILLS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
const skillDisplayNames={Athletics:'Athletics',Acrobatics:'Acrobatics',SleightOfHand:'Sleight of Hand',Stealth:'Stealth',
  Arcana:'Arcana',History:'History',Investigation:'Investigation',Nature:'Nature',Religion:'Religion',
  AnimalHandling:'Animal Handling',Insight:'Insight',Medicine:'Medicine',Perception:'Perception',Survival:'Survival',
  Deception:'Deception',Intimidation:'Intimidation',Performance:'Performance',Persuasion:'Persuasion'};
const skillAbility={Athletics:'STR',Acrobatics:'DEX',SleightOfHand:'DEX',Stealth:'DEX',
  Arcana:'INT',History:'INT',Investigation:'INT',Nature:'INT',Religion:'INT',
  AnimalHandling:'WIS',Insight:'WIS',Medicine:'WIS',Perception:'WIS',Survival:'WIS',
  Deception:'CHA',Intimidation:'CHA',Performance:'CHA',Persuasion:'CHA'};
let skillSortMode='alpha';
const SKILL_SORT_MODES=[{id:'alpha',label:'A&#x2193;',title:'Alfabetisch'},{id:'bonus-desc',label:'+&#x2193;',title:'Hoog&#x2192;laag'},{id:'bonus-asc',label:'+&#x2191;',title:'Laag&#x2192;hoog'},{id:'type',label:'STR',title:'Op ability'}];
const SKILL_TYPE_ORDER=['STR','DEX','CON','INT','WIS','CHA'];

function cycleSkillSort(btn){
  const modes=SKILL_SORT_MODES.map(m=>m.id);
  const idx=modes.indexOf(skillSortMode);
  skillSortMode=modes[(idx+1)%modes.length];
  const modeObj=SKILL_SORT_MODES.find(m=>m.id===skillSortMode);
  if(btn){ btn.innerHTML=modeObj.label; btn.title=modeObj.title; }
  renderSkills();
}

function renderSkills(){
  const list=document.getElementById('skills-list');
  if(!list) return;
  let entries=Object.keys(skillDisplayNames).map(key=>{
    const prof=state.skillProf[key]||'none';
    const mod=getSkillMod(key);
    return {key,prof,mod,ability:skillAbility[key],name:skillDisplayNames[key]};
  });
  if(skillSortMode==='bonus-desc') entries.sort((a,b)=>b.mod-a.mod||a.name.localeCompare(b.name));
  else if(skillSortMode==='bonus-asc') entries.sort((a,b)=>a.mod-b.mod||a.name.localeCompare(b.name));
  else if(skillSortMode==='type') entries.sort((a,b)=>SKILL_TYPE_ORDER.indexOf(a.ability)-SKILL_TYPE_ORDER.indexOf(b.ability)||a.name.localeCompare(b.name));
  else entries.sort((a,b)=>a.name.localeCompare(b.name));
  list.innerHTML='';
  let lastAb=null;
  entries.forEach(({key,prof,mod,ability,name})=>{
    const modStr=(mod>=0?'+':'')+mod;
    const dotClass=prof==='expert'?'expert':prof==='prof'?'proficient':'';
    if(skillSortMode==='type'&&ability!==lastAb){
      list.innerHTML+=`<div style="font-family:var(--font-display);font-size:0.58rem;letter-spacing:0.12em;color:var(--text-muted);padding:6px 0 2px;text-transform:uppercase;${lastAb?'border-top:1px solid var(--border);margin-top:4px;':''}">${ability}</div>`;
      lastAb=ability;
    }
    list.innerHTML+=`<div class="skill-row" onclick="rollSkillFromRow('${key}')" title="Klik om ${name} te rollen"><div class="skill-prof ${dotClass}" onclick="event.stopPropagation();cycleSkillProf('${key}',this)" title="Klik om te wisselen"></div><div class="skill-ability">${ability}</div><div class="skill-name">${name}</div><div class="skill-bonus">${modStr}<span class="skill-roll-hint">🎲</span></div></div>`;
  });
}

function cycleSkillProf(skill,el){
  const current=state.skillProf[skill]||'none';
  const next=current==='none'?'prof':current==='prof'?'expert':'none';
  state.skillProf[skill]=next;
  el.className='skill-prof'+(next==='expert'?' expert':next==='prof'?' proficient':'');
  renderSkills(); renderPassiveScores(); saveData();
}

function rollSkillFromRow(skill){
  const mod=getSkillMod(skill);
  const exPen=getExhaustionPenalty();
  const total_mod=mod+exPen;
  const name=skillDisplayNames[skill]||skill;
  const ms=n=>(n>=0?'+':'')+n;
  const r=Math.floor(Math.random()*20)+1;
  const total=r+total_mod;
  const exNote=exPen?` (exhaustion ${exPen})`:'';
  const desc=`${name}: 1d20${ms(total_mod)} [${r}]${exNote}`;
  showDiceResult(total,desc,20);
  switchTab('dice');
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   SAVES
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function renderSaves(){
  const list=document.getElementById('saves-list');
  if(!list) return;
  list.innerHTML='';
  const pb=getProfBonus();
  abilityNames.forEach(ab=>{
    const prof=state.savingThrowProf[ab];
    const total=getSaveTotal(ab);
    const totStr=(total>=0?'+':'')+total;
    const reminders=getReminderLabels('saves_all');
    const badge=reminders.length>0?`<span class="effect-badge" title="${reminders.join(', ')}">&#x2756;</span>`:'';
    const effectBonus=getEffectBonus('saves_all');
    const aura=getSyncedEffects().find(e=>e.active&&e.id==='aura_prot');
    const hasEffect=effectBonus!==0||aura;
    const bonusStyle=hasEffect?'color:var(--accent-gold);font-weight:700':'';
    list.innerHTML+=`<div class="save-row"><div class="skill-prof ${prof?'proficient':''}" onclick="toggleSaveProf('${ab}',this)" style="cursor:pointer"></div><div class="skill-ability">${ab}</div><div class="skill-name">${abilityFull[ab]}</div><div class="save-bonus" style="${bonusStyle}">${totStr}${badge}</div></div>`;
  });
}

function toggleSaveProf(ab,el){
  state.savingThrowProf[ab]=!state.savingThrowProf[ab];
  el.className='skill-prof'+(state.savingThrowProf[ab]?' proficient':'');
  renderSaves(); saveData();
}

function renderPassiveScores(){
  const container = document.getElementById('passive-scores');
  const pp = getPassivePerception();
  const pi = getPassiveInvestigation();
  const pins = getPassiveInsight();
  const ppFeat = getFeatBonus('passive_perception');
  const piFeat = getFeatBonus('passive_investigation');

  // Update inline stat-blokken in de stats-balk
  const ppEl  = document.getElementById('passive-perception-inline');
  const piEl  = document.getElementById('passive-investigation-inline');
  const insEl = document.getElementById('passive-insight-inline');
  if(ppEl)  ppEl.textContent  = pp;
  if(piEl)  piEl.textContent  = pi;
  if(insEl) insEl.textContent = pins;

  // Update legacy container als die nog bestaat
  if(!container) return;
  function block(label, value, featBonus, emoji){
    const badge = featBonus > 0 ? `<div class="feat-bonus-badge" style="margin-top:2px;font-size:0.55rem;">+${featBonus} Observant</div>` : '';
    return `<div class="passive-score-block" style="text-align:center;min-width:0;flex:1 1 0;">
      <div style="font-size:0.55rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.05em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${emoji} ${label}</div>
      <div style="font-size:1.4rem;font-family:var(--font-display);font-weight:700;color:${featBonus>0?'var(--accent-gold)':'var(--text)'};">${value}</div>
      ${badge}
    </div>`;
  }
  container.innerHTML = 
    block('Perception', pp, ppFeat, '&#x1F441;&#xFE0F;') +
    block('Investigation', pi, piFeat, '&#x1F50D;') +
    block('Insight', pins, 0, '&#x1F9E0;');
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   HP
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function updateHP(){
  const max=parseInt(document.getElementById('stat-hp-max')?.value||state.hpMax);
  state.hpMax=max;
  if(state.hpCurrent>max) state.hpCurrent=max;
  refreshHPDisplay();
}

function refreshHPDisplay(flash){
  const cur=document.getElementById('hp-current-display');
  const maxD=document.getElementById('hp-max-display');
  const bar=document.getElementById('hp-bar-fill');
  const tempD=document.getElementById('hp-temp-display');
  if(cur) cur.textContent=state.hpCurrent;
  if(maxD) maxD.textContent=state.hpMax;
  // Sticky balk bijwerken
  if(typeof updateStickyBar === 'function') updateStickyBar();
  // Temp HP indicator
  const temp=state.tempHp||0;
  if(tempD){
    if(temp>0){
      tempD.textContent=`+${temp} temp`;
      tempD.style.display='';
    } else {
      tempD.style.display='none';
    }
  }
  if(bar){
    const pct=Math.max(0,Math.min(100,(state.hpCurrent/state.hpMax)*100));
    bar.style.width=pct+'%';
    bar.style.background=pct>50?'linear-gradient(90deg,#2a6b3a,#4a9a5a)':pct>25?'linear-gradient(90deg,#b87a10,#e0a020)':'linear-gradient(90deg,#8b1a1a,#c44444)';
  }
  if(cur) cur.style.color=state.hpCurrent<=0?'var(--text-muted)':state.hpCurrent<state.hpMax*0.25?'var(--danger)':'var(--accent)';
  // Flash animation
  if(flash && cur){
    const parent=cur.closest('.card')||cur.parentElement;
    if(parent){
      parent.classList.remove('hp-flash-damage','hp-flash-heal');
      void parent.offsetWidth; // reflow
      parent.classList.add(flash==='damage'?'hp-flash-damage':'hp-flash-heal');
      setTimeout(()=>parent.classList.remove('hp-flash-damage','hp-flash-heal'),700);
    }
  }
  // Update sticky HP bar
  updateStickyHP();
}

function changeHP(dir){
  const deltaEl=document.getElementById('hp-delta');
  const rawVal = deltaEl ? (deltaEl.value || '').trim() : '';
  const delta=Math.max(1, parseInt(rawVal) || 1);
  const old=state.hpCurrent;
  const oldTemp=state.tempHp||0;

  // Undo stack: bewaar zowel HP als Temp HP
  if(!state.hpUndoStack) state.hpUndoStack=[];
  state.hpUndoStack.push({hp: old, temp: oldTemp});
  if(state.hpUndoStack.length>10) state.hpUndoStack.shift();

  if(dir<0){
    // Schade gaat eerst van Temp HP af
    let remaining = delta;
    if(state.tempHp > 0){
      const tempAbsorbed = Math.min(state.tempHp, remaining);
      state.tempHp -= tempAbsorbed;
      remaining -= tempAbsorbed;
      if(tempAbsorbed > 0 && remaining > 0){
        logHP(`&#x1F6E1;&#xFE0F; Temp HP absorbeerde ${tempAbsorbed} schade, ${remaining} doorgelaten`);
      } else if(remaining === 0){
        logHP(`&#x1F6E1;&#xFE0F; Temp HP absorbeerde alle ${delta} schade!`);
      }
    }
    state.hpCurrent=Math.max(0,state.hpCurrent-remaining);
    // Sync temp HP input
    const tempEl=document.getElementById('stat-temp-hp');
    if(tempEl) tempEl.value=state.tempHp;
  } else {
    // Healing raakt nooit Temp HP
    state.hpCurrent=Math.min(state.hpMax,state.hpCurrent+delta);
  }

  // Update undo button
  const undoBtn=document.getElementById('hp-undo-btn');
  if(undoBtn) undoBtn.disabled=false;
  logHP((dir<0?`-${delta} schade`:`+${delta} healing`)+`: ${old} &#x2192; ${state.hpCurrent}` + (oldTemp!==state.tempHp?` (Temp: ${oldTemp}&#x2192;${state.tempHp})`:``));
  refreshHPDisplay(dir<0?'damage':'heal'); saveData();
  if(state.hpCurrent===0) toast('&#x26A0;&#xFE0F; 0 HP! Death saving throws!');

  // Concentratie-check bij schade (PHB 2024)
  if(dir < 0 && state.concentrating && state.concentrationSpell){
    // DC = max(10, helft van de TOTALE ontvangen schade naar boven afgerond)
    const dc = Math.max(10, Math.ceil(delta / 2));
    const conMod = getMod(state.abilities.CON);
    const conModStr = conMod >= 0 ? '+' + conMod : '' + conMod;
    const hasWarCaster = hasFeat('War Caster');
    const hasEldritchMind = (state.activeEffects||[]).some(e=>(e||'').toLowerCase().includes('eldritch mind')) ||
      (state.features.subclass||[]).some(f=>(f.name||'').toLowerCase().includes('eldritch mind'));
    const hasAdvantage = hasWarCaster || hasEldritchMind;
    let advNote = '';
    if(hasAdvantage){
      const reasons = [];
      if(hasWarCaster) reasons.push('War Caster');
      if(hasEldritchMind) reasons.push('Eldritch Mind');
      advNote = ' ✅ Advantage (' + reasons.join(', ') + ')';
    } else if(hasFeat('Resilient')){
      advNote = ' ✅ Proficiency (Resilient CON)';
    }
    toast('&#x1F300; Concentratie-check! <strong>' + state.concentrationSpell + '</strong><br>CON Save DC <strong>' + dc + '</strong>&nbsp;&nbsp;CON modifier: ' + conModStr + advNote, 6000);
  }
}

function undoHP(){
  if(!state.hpUndoStack||state.hpUndoStack.length===0) return;
  const prev=state.hpUndoStack.pop();
  const was=state.hpCurrent;
  // Support both old format (number) and new format ({hp, temp})
  if(typeof prev === 'object'){
    state.hpCurrent=prev.hp;
    state.tempHp=prev.temp;
    const tempEl=document.getElementById('stat-temp-hp');
    if(tempEl) tempEl.value=state.tempHp;
  } else {
    state.hpCurrent=prev;
  }
  logHP(`&#x21B6; Undo: ${was} &#x2192; ${state.hpCurrent}`);
  const undoBtn=document.getElementById('hp-undo-btn');
  if(undoBtn) undoBtn.disabled=(state.hpUndoStack.length===0);
  refreshHPDisplay(); saveData();
}

function fullHeal(){ state.hpCurrent=state.hpMax; logHP('Full heal &#x2192; '+state.hpMax); refreshHPDisplay(); saveData(); toast('&#x2764;&#xFE0F; Volledig geheeld!'); }

function usePotion(i){
  const item=state.inventory[i];
  if(!item||!item.isPotion) return;
  const expr=(item.healingDice||'2d4+2').trim();
  // Parse and roll dice expression (e.g. "2d4+2", "4d4+4")
  let total=0;
  const rolled=[];
  const parsed=expr.replace(/(\d+)d(\d+)/g,(_,n,d)=>{
    for(let j=0;j<parseInt(n);j++){const r=Math.floor(Math.random()*parseInt(d))+1;rolled.push(r);total+=r;}
    return '';
  });
  // Add flat modifier
  const flatStr=parsed.replace(/\s/g,'');
  if(flatStr) total+=parseInt(flatStr)||0;
  total=Math.max(1,total);
  const old=state.hpCurrent;
  state.hpCurrent=Math.min(state.hpMax,state.hpCurrent+total);
  if(!state.hpUndoStack) state.hpUndoStack=[];
  state.hpUndoStack.push(old);
  if(state.hpUndoStack.length>10) state.hpUndoStack.shift();
  const undoBtn=document.getElementById('hp-undo-btn');
  if(undoBtn) undoBtn.disabled=false;
  logHP(`&#x1F9EA; ${item.name||'Drankje'} (${expr}=${total}): ${old} &#x2192; ${state.hpCurrent}`);
  refreshHPDisplay('heal');
  toast(`&#x1F9EA; ${item.name||'Drankje'}: +${total} HP!`);
  showDiceResult(total,`${item.name||'Drankje'} (${expr}) [${rolled.join(',')}]`,6);
  // Consume one
  item.qty=Math.max(0,(item.qty||1)-1);
  if(item.qty===0){ state.inventory.splice(i,1); }
  renderInventory(); saveData();
}

function logHP(msg){
  const log=document.getElementById('hp-log');
  if(log){
    const t=new Date().toLocaleTimeString('nl',{hour:'2-digit',minute:'2-digit'});
    const clean = msg
      .replace(/&#x2192;/g, '→')
      .replace(/&#x21B6;/g, '↶')
      .replace(/&#x1F6E1;&#xFE0F;/g, '🛡')
      .replace(/&#x1F6E1;/g, '🛡')
      .replace(/&#x1F9EA;/g, '🧪')
      .replace(/<[^>]+>/g, '');
    log.textContent=`[${t}] ${clean}`+(log.textContent?' | '+log.textContent.substring(0,120):'');
  }
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   REST
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
// ════════════════════════════════════════════════════
//   HIT DICE HELPERS
// ════════════════════════════════════════════════════
function getHitDieSize(){
  const cls = state.charClass || '';
  const clsData = CLASSES_JSON ? CLASSES_JSON[cls] : null;
  if(clsData && clsData.hitDie) return parseInt(clsData.hitDie.replace('d','')) || 8;
  // Fallback: parse state.hitDice
  const m = (state.hitDice||'1d8').match(/d(\d+)/);
  return m ? parseInt(m[1]) : 8;
}

function getHitDiceTotal(){ return Math.max(1, parseInt(state.level) || 1); }
function getHitDiceRemaining(){ return getHitDiceTotal() - (state.hitDiceUsed || 0); }

function renderHitDiceDisplay(){
  const el = document.getElementById('hit-dice-display');
  if(!el) return;
  const total = getHitDiceTotal();
  const remaining = getHitDiceRemaining();
  const dieSize = getHitDieSize();
  const pct = total > 0 ? remaining / total : 1;
  const color = pct > 0.5 ? 'var(--text)' : pct > 0.25 ? 'var(--accent-gold)' : 'var(--danger)';
  el.innerHTML = `<span style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;color:${color};">${remaining}</span><span style="font-size:0.7rem;color:var(--text-muted);">/${total}d${dieSize}</span>`;
  // Also update hitDice string for backward compat
  state.hitDice = `${total}d${dieSize}`;
}

// ════════════════════════════════════════════════════
//   SHORT REST — Interactive Hit Dice spending
// ════════════════════════════════════════════════════
let _srRollLog = [];
let _srTotalHealed = 0;
let _srDiceSpent = 0;
let _srPreState = null;

function doShortRest(){
  // Save pre-rest state for cancel
  _srPreState = { hpCurrent: state.hpCurrent, tempHp: state.tempHp, hitDiceUsed: state.hitDiceUsed || 0 };
  _srRollLog = [];
  _srTotalHealed = 0;
  _srDiceSpent = 0;

  const dieSize = getHitDieSize();
  const conMod = getMod(state.abilities.CON);
  const remaining = getHitDiceRemaining();

  // Set modal info
  const dieTypeEl = document.getElementById('sr-die-type');
  const conModEl = document.getElementById('sr-con-mod');
  if(dieTypeEl) dieTypeEl.textContent = `1d${dieSize}`;
  if(conModEl) conModEl.textContent = `${conMod >= 0 ? '+' : ''}${conMod} CON`;

  updateShortRestModal();

  // Open modal
  document.getElementById('short-rest-modal').classList.add('open');
}

function updateShortRestModal(){
  const remaining = getHitDiceRemaining();
  const total = getHitDiceTotal();

  const remEl = document.getElementById('sr-dice-remaining');
  const totEl = document.getElementById('sr-dice-total');
  const rollBtn = document.getElementById('sr-roll-btn');
  const logEl = document.getElementById('sr-roll-log');

  if(remEl) remEl.textContent = remaining;
  if(totEl) totEl.textContent = total;

  // Disable roll button if no dice left or HP is full
  const hpFull = state.hpCurrent >= state.hpMax;
  if(rollBtn){
    rollBtn.disabled = remaining <= 0 || hpFull;
    if(remaining <= 0) rollBtn.title = 'Geen Hit Dice meer beschikbaar';
    else if(hpFull) rollBtn.title = 'HP is al vol';
    else rollBtn.title = '';
  }

  // Render log
  if(logEl){
    if(_srRollLog.length === 0){
      logEl.innerHTML = '<div style="text-align:center;color:var(--text-muted);font-family:var(--font-body);font-size:0.85rem;font-style:italic;">Nog geen dice gerold. Klik "Rol Hit Die" of "Klaar" als je geen HP wilt herstellen.</div>';
    } else {
      logEl.innerHTML = _srRollLog.join('') + 
        `<div style="border-top:1px solid var(--border);padding-top:6px;margin-top:4px;font-family:var(--font-display);font-size:0.8rem;text-align:center;">Totaal hersteld: <strong style="color:var(--success);">+${_srTotalHealed} HP</strong></div>`;
    }
  }
}

function shortRestRollDie(){
  const remaining = getHitDiceRemaining();
  if(remaining <= 0 || state.hpCurrent >= state.hpMax) return;

  const dieSize = getHitDieSize();
  const conMod = getMod(state.abilities.CON);
  const roll = Math.floor(Math.random() * dieSize) + 1;
  const heal = Math.max(1, roll + conMod);

  // Apply heal
  const oldHp = state.hpCurrent;
  state.hpCurrent = Math.min(state.hpMax, state.hpCurrent + heal);
  const actualHeal = state.hpCurrent - oldHp;

  // Use one die
  state.hitDiceUsed = (state.hitDiceUsed || 0) + 1;
  _srDiceSpent++;
  _srTotalHealed += actualHeal;

  // Log entry
  const conStr = conMod >= 0 ? `+${conMod}` : `${conMod}`;
  _srRollLog.push(`<div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:var(--surface2);border-radius:6px;font-family:var(--font-body);font-size:0.85rem;">
    <span style="font-family:var(--font-display);font-weight:700;color:var(--accent-gold);min-width:20px;">🎲${_srDiceSpent}</span>
    <span>d${dieSize}: <strong>${roll}</strong> ${conStr} CON = <strong style="color:var(--success);">+${actualHeal} HP</strong></span>
    <span style="margin-left:auto;font-size:0.75rem;color:var(--text-muted);">${state.hpCurrent}/${state.hpMax}</span>
  </div>`);

  refreshHPDisplay();
  updateShortRestModal();
  renderHitDiceDisplay();
}

function finishShortRest(){
  // Close hit dice modal
  document.getElementById('short-rest-modal').classList.remove('open');

  const summary = [];

  // HP healed
  if(_srTotalHealed > 0){
    summary.push(`<div class="rest-item rest-hp">&#x2764;&#xFE0F; <strong>+${_srTotalHealed} HP</strong> hersteld <span class="rest-detail">(${_srDiceSpent} Hit Dice uitgegeven)</span></div>`);
  }

  // Hit Dice remaining
  const remaining = getHitDiceRemaining();
  const total = getHitDiceTotal();
  summary.push(`<div class="rest-item rest-hp">&#x1F3B2; <strong>${remaining}/${total}</strong> Hit Dice over</div>`);

  // Features resetten (short rest)
  const resetFeatures = [];
  state.features.class.forEach(f=>{ if(f.recharge==='short'&&f.uses!==undefined&&f.uses<(f.maxUses||0)){ f.uses=f.maxUses||0; resetFeatures.push(f.name); }});
  (state.features.subclass||[]).forEach(f=>{ if(f.recharge==='short'&&f.uses!==undefined&&f.uses<(f.maxUses||0)){ f.uses=f.maxUses||0; resetFeatures.push(f.name); }});
  state.features.species.forEach(f=>{ if(f.recharge==='short'&&f.uses!==undefined&&f.uses<(f.maxUses||0)){ f.uses=f.maxUses||0; resetFeatures.push(f.name); }});
  state.features.feat.forEach(f=>{ if(f.recharge==='short'&&f.uses!==undefined&&f.uses<(f.maxUses||0)){ f.uses=f.maxUses||0; resetFeatures.push(f.name); }});
  
  if(resetFeatures.length > 0){
    summary.push(`<div class="rest-item rest-features">&#x1F504; <strong>Features hersteld:</strong> ${resetFeatures.join(', ')}</div>`);
  }
  
  // Class resources resetten
  const resetResources = getResetClassResourceNames('short');
  resetClassResources('short');
  if(resetResources.length > 0){
    summary.push(`<div class="rest-item rest-resources">&#x26A1; <strong>Resources hersteld:</strong> ${resetResources.join(', ')}</div>`);
  }
  
  renderFeatures();
  renderClassResources();
  renderFeatResources();
  renderHitDiceDisplay();
  saveData();
  
  showRestSummary('short', summary);
  _srPreState = null;
}

function cancelShortRest(){
  // Restore pre-rest state
  if(_srPreState){
    state.hpCurrent = _srPreState.hpCurrent;
    state.tempHp = _srPreState.tempHp;
    state.hitDiceUsed = _srPreState.hitDiceUsed;
    refreshHPDisplay();
    renderHitDiceDisplay();
  }
  document.getElementById('short-rest-modal').classList.remove('open');
  _srPreState = null;
}

function doLongRest(){
  const summary = [];
  
  // HP volledig herstellen
  const oldHp = state.hpCurrent;
  state.hpCurrent=state.hpMax;
  const hpHealed = state.hpCurrent - oldHp;
  refreshHPDisplay();
  if(hpHealed > 0){
    summary.push(`<div class="rest-item rest-hp">&#x2764;&#xFE0F; <strong>+${hpHealed} HP</strong> hersteld <span class="rest-detail">(volledig: ${state.hpMax}/${state.hpMax})</span></div>`);
  } else {
    summary.push(`<div class="rest-item rest-hp">&#x2764;&#xFE0F; HP was al vol <span class="rest-detail">(${state.hpMax}/${state.hpMax})</span></div>`);
  }

  // Alle Hit Dice herstellen (PHB 2024: "all spent Hit Point Dice")
  const hdRestored = state.hitDiceUsed || 0;
  state.hitDiceUsed = 0;
  renderHitDiceDisplay();
  if(hdRestored > 0){
    summary.push(`<div class="rest-item rest-hp">&#x1F3B2; <strong>${hdRestored} Hit Dice</strong> hersteld <span class="rest-detail">(alle ${getHitDiceTotal()} beschikbaar)</span></div>`);
  }
  
  // Spell slots herstellen
  const slotsRestored = countSpellSlotsToRestore();
  refillSpellSlots();
  if(slotsRestored > 0){
    summary.push(`<div class="rest-item rest-spells">&#x2728; <strong>${slotsRestored} spell slot${slotsRestored>1?'s':''}</strong> hersteld</div>`);
  }
  
  // Features resetten (alle types)
  const resetFeatures = [];
  ['class','subclass','species','feat','background'].forEach(type=>{
    state.features[type].forEach(f=>{ 
      if(f.uses!==undefined && f.uses < (f.maxUses||0)){ 
        f.uses=f.maxUses||0; 
        resetFeatures.push(f.name); 
      }
    });
  });
  if(resetFeatures.length > 0){
    summary.push(`<div class="rest-item rest-features">&#x1F504; <strong>Features hersteld:</strong> ${resetFeatures.join(', ')}</div>`);
  }
  
  state.sneakUsed=false;
  
  // Exhaustion verlagen (2024 PHB)
  const oldExhaustion = state.exhaustionLevel || 0;
  if(oldExhaustion > 0){
    state.exhaustionLevel = oldExhaustion - 1;
    renderExhaustion();
    summary.push(`<div class="rest-item rest-exhaustion">&#x1F634; <strong>Exhaustion</strong> ${oldExhaustion} &#x2192; ${state.exhaustionLevel}</div>`);
  }
  
  // Class resources resetten
  const resetResources = getResetClassResourceNames('long');
  resetClassResources('long');
  if(resetResources.length > 0){
    summary.push(`<div class="rest-item rest-resources">&#x26A1; <strong>Resources hersteld:</strong> ${resetResources.join(', ')}</div>`);
  }
  
  // Death saves resetten
  const hadDeathSaves = (state.deathSaves?.successes || 0) > 0 || (state.deathSaves?.failures || 0) > 0;
  state.deathSaves = { successes: 0, failures: 0 };
  renderDeathSaves();
  if(hadDeathSaves){
    summary.push(`<div class="rest-item rest-death">&#x1F480; <strong>Death Saves</strong> gereset</div>`);
  }
  
  // Actie-economie resetten
  state.actionEconomy = {action:false,bonusAction:false,reaction:false,movement:false};
  renderActionEconomy();
  
  renderFeatures();
  renderClassResources();
  renderFeatResources();
  saveData();
  
  // Toon samenvatting
  showRestSummary('long', summary);
}

// ════════════════════════════════════════════════════
//   REST SUMMARY HELPERS
// ════════════════════════════════════════════════════

// Tel hoeveel spell slots er hersteld zullen worden
function countSpellSlotsToRestore(){
  let count = 0;
  for(let lvl=1; lvl<=9; lvl++){
    if(state.spellSlots[lvl]){
      const used = state.spellSlots[lvl].used || 0;
      count += used;
    }
  }
  return count;
}

// Geef namen van class resources die gereset worden
function getResetClassResourceNames(restType){
  if(!state.classResources) return [];
  const names = [];
  // Lokale kopie van CR_RESETS (origineel staat later in bestand)
  const CR_RESETS_LOCAL = {
    cr_pact_slots:      'short',
    cr_action_surge:    'short',
    cr_second_wind:     'short',
    cr_superiority:     'short',
    cr_ki:              'short',
    cr_rage_uses:       'long',
    cr_rage_active:     'long',
    cr_arcane_recovery: 'long',
    cr_sneak_active:    'long',
    cr_cunning:         'long',
    cr_uncanny:         'long',
    cr_stunning:        'long',
    cr_divine_smite:    'long',
    cr_loh:             'long',
  };
  const CR_NAMES = {
    'cr_pact_slots': 'Pact Magic Slots',
    'cr_action_surge': 'Action Surge',
    'cr_second_wind': 'Second Wind',
    'cr_superiority': 'Superiority Dice',
    'cr_ki': 'Ki',
    'cr_rage_uses': 'Rage',
    'cr_rage_active': 'Rage',
    'cr_arcane_recovery': 'Arcane Recovery',
    'cr_sneak_active': 'Sneak Attack',
    'cr_cunning': 'Cunning Action',
    'cr_uncanny': 'Uncanny Dodge',
    'cr_stunning': 'Stunning Strike',
    'cr_divine_smite': 'Divine Smite',
    'cr_loh': 'Lay on Hands',
    'cr_bardic': 'Bardic Inspiration',
    'cr_wild_shape': 'Wild Shape',
    'cr_channel': 'Channel Divinity',
    'cr_divine_sense': 'Divine Sense',
    'cr_favored_foe': 'Favored Foe',
    'cr_sorcery': 'Sorcery Points'
  };
  Object.entries(CR_RESETS_LOCAL).forEach(([key, on])=>{
    if(on === 'short' || (on === 'long' && restType === 'long')){
      if(state.classResources[key] !== undefined){
        // Check of resource daadwerkelijk gebruikt was
        const res = state.classResources[key];
        const wasUsed = (res.used && res.used > 0) || (res.on === true);
        if(wasUsed && CR_NAMES[key]){
          names.push(CR_NAMES[key]);
        }
      }
    }
  });
  // Deduplicate (bijv. rage en rage_active)
  return [...new Set(names)];
}

// Toon de rest-samenvatting modal
function showRestSummary(type, summaryItems){
  const modal = document.getElementById('rest-summary-modal');
  const title = document.getElementById('rest-summary-title');
  const content = document.getElementById('rest-summary-content');
  
  if(!modal || !title || !content) return;
  
  if(type === 'short'){
    title.innerHTML = '&#x1F31E; Short Rest voltooid';
  } else {
    title.innerHTML = '&#x1F319; Long Rest voltooid';
  }
  
  if(summaryItems.length === 0){
    content.innerHTML = '<div class="rest-empty">Geen veranderingen &mdash; je was al volledig hersteld!</div>';
  } else {
    content.innerHTML = summaryItems.join('');
  }
  
  modal.classList.add('open');
}

// Sluit de rest-samenvatting modal
function closeRestSummary(){
  const modal = document.getElementById('rest-summary-modal');
  if(modal) modal.classList.remove('open');
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   COUNTERS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function changeCounter(name,dir){
  if(name==='inspiration'){ state.inspiration=Math.max(0,state.inspiration+dir); document.getElementById('counter-inspiration').textContent=state.inspiration; }
  saveData();
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   SNEAK / MASTERY
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function toggleSneak(){
  state.sneakUsed=!state.sneakUsed;
  const tracker=document.getElementById('sneak-tracker');
  const status=document.getElementById('sneak-status');
  if(tracker) tracker.className='sneak-tracker'+(state.sneakUsed?' used':'');
  if(status) status.textContent=state.sneakUsed?'GEBRUIKT':'BESCHIKBAAR';
  saveData();
}

function toggleMastery(type){
  if(type==='nick'){ state.masteryNick=!state.masteryNick; const el=document.getElementById('mastery-nick'); if(el) el.style.opacity=state.masteryNick?'1':'0.4'; }
  else { state.masteryVex=!state.masteryVex; const el=document.getElementById('mastery-vex'); if(el) el.style.opacity=state.masteryVex?'1':'0.4'; }
  saveData();
}

function getSneakDice(){ const lvl=parseInt(state.level||1); return Math.ceil(lvl/2); }
function updateSneakLabel(){
  const d=getSneakDice()+'d6';
  const l=document.getElementById('sneak-dice-label'); if(l) l.textContent=d;
  const l2=document.getElementById('sneak-combat-label'); if(l2) l2.textContent=d;
}

// ════════════════════════════════════════════════════════════════════════════
//   WEAPON & ARMOR PROFICIENCIES (PHB 2024)
// ════════════════════════════════════════════════════════════════════════════
function renderWeaponArmorProficiencies(){
  const container = document.getElementById('auto-weapon-armor-profs');
  if(!container) return;
  
  const cls = state.charClass || '';
  const profData = (typeof CLASS_PROFICIENCIES !== 'undefined') ? CLASS_PROFICIENCIES[cls] : null;
  
  if(!cls || !profData){
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--text-muted);font-style:italic;padding:4px 0;">Kies een klasse voor weapon/armor proficiencies</div>`;
    return;
  }
  
  let html = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div>
        <div style="font-size:0.65rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px;">⚔️ WEAPONS</div>
        <div style="font-size:0.8rem;color:var(--text);font-family:var(--font-body);line-height:1.4;">${profData.weapons}</div>
      </div>
      <div>
        <div style="font-size:0.65rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px;">🛡️ ARMOR</div>
        <div style="font-size:0.8rem;color:var(--text);font-family:var(--font-body);line-height:1.4;">${profData.armor}</div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
}

// ════════════════════════════════════════════════════════════════════════════
//   EXTRA TOOLS DROPDOWN & TAGS
// ════════════════════════════════════════════════════════════════════════════
function populateExtraToolsDropdown(){
  const dropdown = document.getElementById('extra-tools-dropdown');
  if(!dropdown || typeof TOOLS_DATA === 'undefined') return;
  
  // Clear existing options except the first
  dropdown.innerHTML = '<option value="">+ Voeg tool toe...</option>';
  
  // Add optgroups for each category
  const categories = [
    { key: 'artisan_tools', label: "Artisan's Tools" },
    { key: 'gaming_sets', label: 'Gaming Sets' },
    { key: 'musical_instruments', label: 'Musical Instruments' },
    { key: 'other_tools', label: 'Other Tools' }
  ];
  
  categories.forEach(cat => {
    if(TOOLS_DATA[cat.key] && TOOLS_DATA[cat.key].length > 0){
      const group = document.createElement('optgroup');
      group.label = cat.label;
      TOOLS_DATA[cat.key].forEach(tool => {
        const opt = document.createElement('option');
        opt.value = tool;
        opt.textContent = tool;
        group.appendChild(opt);
      });
      dropdown.appendChild(group);
    }
  });
}

// ════════════════════════════════════════════════════════════════════════════
//   TOOL CHIP — uitklapbare kaart met ability, utilize-rol en craft-info
// ════════════════════════════════════════════════════════════════════════════

// borderColor: optioneel override voor extra tools (die hebben surface2 achtergrond)
// removeIdx: indien gezet, toon verwijderknop
function buildToolChip(tool, emoji, chipColor, toolData, cardId, isExtra, removeIdx){
  const hasData = !!(toolData && (toolData.utilize && toolData.utilize.length > 0 || toolData.craft && toolData.craft.length > 0));
  const border = isExtra ? 'border:1px solid var(--border);' : 'border:none;';
  const textColor = isExtra ? 'color:var(--text);' : 'color:white;';
  const cursor = hasData ? 'cursor:pointer;' : '';

  let chipHtml = '<div class="tool-chip-wrap" style="margin-bottom:6px;">';
  
  // Chip header
  chipHtml += '<div class="tool-chip-header" style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:' + chipColor + ';' + border + textColor + 'border-radius:12px;font-family:var(--font-body);font-size:0.82rem;font-weight:500;' + cursor + 'user-select:none;"'
    + (hasData ? ' onclick="toggleToolCard(\'' + cardId + '\')"' : '') + '>'
    + emoji + ' ' + tool;
  
  if(hasData){
    chipHtml += ' <span id="arr-' + cardId + '" style="font-size:0.65rem;transition:transform 0.2s;">\u25b6</span>';
  }
  if(isExtra && typeof removeIdx !== 'undefined'){
    chipHtml += ' <button onclick="event.stopPropagation();removeExtraTool(' + removeIdx + ')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.9rem;padding:0 2px;line-height:1;">&times;</button>';
  }
  chipHtml += '</div>';

  // Expandable card
  if(hasData){
    const abilityFull = {STR:'Strength',DEX:'Dexterity',CON:'Constitution',INT:'Intelligence',WIS:'Wisdom',CHA:'Charisma'};
    chipHtml += '<div id="' + cardId + '" class="tool-info-card" style="display:none;margin-top:6px;padding:10px 12px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-family:var(--font-body);font-size:0.82rem;">';

    if(toolData.ability){
      chipHtml += '<div style="margin-bottom:8px;">'
        + '<span style="font-family:var(--font-display);font-size:0.65rem;letter-spacing:0.1em;color:var(--text-muted);text-transform:uppercase;">Ability</span><br>'
        + '<span style="color:var(--accent-gold);font-weight:600;">' + toolData.ability + '</span>'
        + ' <span style="color:var(--text-muted);font-size:0.75rem;">(' + (abilityFull[toolData.ability] || toolData.ability) + ')</span>'
        + '</div>';
    }

    if(toolData.utilize && toolData.utilize.length > 0){
      chipHtml += '<div style="margin-bottom:8px;"><span style="font-family:var(--font-display);font-size:0.65rem;letter-spacing:0.1em;color:var(--text-muted);text-transform:uppercase;">Utilize</span>';
      toolData.utilize.forEach(function(u){
        // Gebruik data-attributen om quote-escaping problemen te vermijden
        const btnId = 'tool-roll-' + Math.random().toString(36).slice(2,8);
        chipHtml += '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:5px 0;border-bottom:1px solid var(--border);">'
          + '<span style="flex:1;min-width:120px;">' + u.action + ' <span style="color:var(--text-muted);font-size:0.75rem;">(DC ' + u.dc + ')</span></span>'
          + '<button class="btn tool-roll-btn" id="' + btnId + '"'
          + ' data-tool="' + tool.replace(/"/g,'&quot;') + '"'
          + ' data-action="' + u.action.replace(/"/g,'&quot;') + '"'
          + ' data-dc="' + u.dc + '"'
          + ' data-ability="' + toolData.ability + '"'
          + ' style="padding:3px 10px;font-size:0.7rem;min-height:30px;background:var(--accent);color:white;border-color:var(--accent);">'
          + '🎲 Rol</button>'
          + '</div>';
      });
      chipHtml += '</div>';
    }

    if(toolData.craft && toolData.craft.length > 0){
      chipHtml += '<div style="margin-top:4px;"><span style="font-family:var(--font-display);font-size:0.65rem;letter-spacing:0.1em;color:var(--text-muted);text-transform:uppercase;">Craft</span><br>'
        + '<span style="color:var(--text-muted);font-size:0.75rem;">' + toolData.craft.join(', ') + '</span></div>';
    }

    chipHtml += '</div>'; // close tool-info-card
  }

  chipHtml += '</div>'; // close tool-chip-wrap
  return chipHtml;
}
function toggleToolCard(cardId){
  const card = document.getElementById(cardId);
  const arr = document.getElementById('arr-' + cardId);
  if(!card) return;
  const open = card.style.display === 'none';
  card.style.display = open ? 'block' : 'none';
  if(arr) arr.style.transform = open ? 'rotate(90deg)' : '';
}

function rollToolAction(tool, action, dc, ability){
  // Check of de tool in de inventory zit (naam-match, case-insensitive)
  const hasToolInInventory = (state.inventory||[]).some(it => it.name && it.name.trim().toLowerCase() === tool.trim().toLowerCase());
  if(!hasToolInInventory){
    toast('⚠️ Je hebt geen ' + tool + ' in je inventory — je kunt deze tool niet gebruiken!');
    return;
  }
  const abilityScore = state.abilities[ability] || 10;
  const mod = Math.floor((abilityScore - 10) / 2);
  // Check proficiency: alleen tools via klasse, keuze of achtergrond geven proficiency bonus
  // extraTools = bezit, GEEN proficiency
  const allProfTools = [
    ...((typeof CLASS_TOOL_PROFICIENCIES !== 'undefined' && CLASS_TOOL_PROFICIENCIES[state.charClass]) ? (CLASS_TOOL_PROFICIENCIES[state.charClass].fixed || []) : []),
    ...(state.toolChoices || []),
    ...(state.backgroundTools || [])
  ];
  const proficient = allProfTools.includes(tool);
  const pb = proficient ? getProfBonus() : 0;
  const totalMod = mod + pb;
  const roll = Math.floor(Math.random() * 20) + 1;
  const total = roll + totalMod;
  const modStr = (totalMod >= 0 ? '+' : '') + totalMod;
  const profNote = proficient ? ` +${pb} prof` : ' (geen prof)';
  const dcResult = total >= dc ? '✅ Geslaagd' : '❌ Mislukt';
  const desc = `${tool} — ${action}: 1d20${modStr} [${roll}]${profNote} vs DC ${dc} → ${dcResult}`;
  showDiceResult(total, desc, 20);
  switchTab('dice');
}

function renderExtraToolsTags(){
  const container = document.getElementById('extra-tools-tags');
  if(!container) return;
  
  if(!state.extraTools) state.extraTools = [];
  
  // Migrate from old tools string if needed
  if(state.tools && state.tools.trim() && state.extraTools.length === 0){
    const oldTools = state.tools.split(',').map(t => t.trim()).filter(Boolean);
    const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[state.charClass] : null;
    const classFixed = profData?.fixed || [];
    const chosenTools = state.toolChoices || [];
    const bgTools = state.backgroundTools || [];
    const allProfTools = [...classFixed, ...chosenTools, ...bgTools];
    oldTools.forEach(tool => {
      if(!allProfTools.includes(tool) && !state.extraTools.includes(tool)){
        state.extraTools.push(tool);
      }
    });
  }
  
  if(state.extraTools.length === 0){
    container.innerHTML = '';
    return;
  }
  
  let html = '';
  state.extraTools.forEach((tool, idx) => {
    const toolData = (typeof TOOL_ROLL_DATA !== 'undefined') ? TOOL_ROLL_DATA[tool] : null;
    const cardId = 'extra-tool-card-' + idx + '-' + tool.replace(/[^a-zA-Z0-9]/g,'_');
    html += buildToolChip(tool, '\u{1F527}', 'var(--surface2)', toolData, cardId, true, idx);
  });
  container.innerHTML = html;
}
function addExtraTool(){
  const dropdown = document.getElementById('extra-tools-dropdown');
  if(!dropdown || !dropdown.value) return;
  
  const tool = dropdown.value;
  if(!state.extraTools) state.extraTools = [];
  
  // Check if already added
  if(state.extraTools.includes(tool)){
    toast('⚠️ Deze tool is al toegevoegd');
    dropdown.value = '';
    return;
  }
  
  // Check if al een proficiency-tool (klasse of achtergrond)
  const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[state.charClass] : null;
  const classFixed = profData?.fixed || [];
  const chosenTools = state.toolChoices || [];
  const bgToolsCheck = state.backgroundTools || [];
  if(classFixed.includes(tool) || chosenTools.includes(tool) || bgToolsCheck.includes(tool)){
    toast('&#x26A0;&#xFE0F; Je hebt deze tool al als proficiency');
    dropdown.value = '';
    return;
  }
  
  state.extraTools.push(tool);
  dropdown.value = '';
  renderExtraToolsTags();
  saveData();
  toast(`🔧 ${tool} toegevoegd`);
}

function removeExtraTool(idx){
  if(!state.extraTools) return;
  const removed = state.extraTools.splice(idx, 1);
  renderExtraToolsTags();
  saveData();
  toast(`🔧 ${removed[0]} verwijderd`);
}

// ════════════════════════════════════════════════════════════════════════════
//   TOOL PROFICIENCIES (PHB 2024) — Fase 1: vaste proficiencies per klasse
// ════════════════════════════════════════════════════════════════════════════
function renderToolProficiencies(){
  const container = document.getElementById('auto-tool-profs');
  if(!container) return;
  
  const cls = state.charClass || '';
  const profData = (typeof CLASS_TOOL_PROFICIENCIES !== 'undefined') ? CLASS_TOOL_PROFICIENCIES[cls] : null;
  
  // Geen klasse geselecteerd of geen data
  if(!cls || !profData){
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--text-muted);font-style:italic;padding:4px 0;">Kies een klasse voor automatische tool proficiencies</div>`;
    return;
  }
  
  const fixed = profData.fixed || [];
  const choice = profData.choice;
  const chosenTools = state.toolChoices || [];
  
  // Combineer vaste en gekozen tools
  const allTools = [...fixed, ...chosenTools];
  
  // Geen tool proficiencies voor deze klasse (en geen gekozen)
  if(allTools.length === 0 && !choice){
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--text-muted);font-style:italic;padding:4px 0;">${cls} heeft geen klasse tool proficiencies</div>`;
    return;
  }
  
  let html = '';
  
  // Toon alle tools als uitklapbare kaarten
  if(allTools.length > 0){
    html += `<div style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">TOOL PROFICIENCIES (${cls})</div>`;
    allTools.forEach(tool => {
      const isChosen = chosenTools.includes(tool);
      const emoji = isChosen ? '🎵' : '🛠️';
      const chipColor = isChosen ? 'var(--accent2)' : 'var(--accent)';
      const toolData = (typeof TOOL_ROLL_DATA !== 'undefined') ? TOOL_ROLL_DATA[tool] : null;
      const cardId = 'tool-card-' + tool.replace(/[^a-zA-Z0-9]/g,'_');
      html += buildToolChip(tool, emoji, chipColor, toolData, cardId);
    });
  }
  
  // Keuze-proficiencies placeholder (alleen als er nog geen keuze gemaakt is)
  if(choice && chosenTools.length === 0){
    html += `<div style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px;">KEUZE (${choice.count}× ${choice.label})</div>`;
    html += `<div style="font-size:0.75rem;color:var(--accent-gold);font-style:italic;padding:4px 0;">⚠️ Maak een nieuw karakter via de wizard om je tools te kiezen, of noteer ze hieronder</div>`;
  }

  // Achtergrond tool proficiencies
  const bgTools = state.backgroundTools || [];
  if(bgTools.length > 0){
    const bg = state.charBackground || '';
    html += `<div style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-display);letter-spacing:0.08em;text-transform:uppercase;margin:8px 0 6px;">TOOL PROFICIENCIES (${bg})</div>`;
    bgTools.forEach(tool => {
      const toolData = (typeof TOOL_ROLL_DATA !== 'undefined') ? TOOL_ROLL_DATA[tool] : null;
      const cardId = 'bg-tool-card-' + tool.replace(/[^a-zA-Z0-9]/g,'_');
      html += buildToolChip(tool, '📜', 'var(--accent-gold)', toolData, cardId, false, undefined);
    });
  }
  
  container.innerHTML = html;
}

function updateClassSpecificSections(){
  // Weapon Mastery removed - manage via Features tab instead
  renderClassResources();
  renderToolProficiencies();
  renderWeaponArmorProficiencies();
  renderExtraToolsTags();
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//   DROPDOWN CHANGE HANDLERS
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

function onClassChange(cls){
  state.charClass = cls;
  updateSubclassOptions();
  updateHeader();
  updateClassSpecificSections();
  // Laad klasse features voor huidig level (altijd, geen confirm)
  const level = parseInt(state.level) || 1;
  if(cls && CLASS_FEATURES_2024[cls]){
    state.features.class = [];
    for(let lvl = 1; lvl <= level; lvl++){
      if(CLASS_FEATURES_2024[cls][lvl]){
        CLASS_FEATURES_2024[cls][lvl].forEach(feature => {
          state.features.class.push({ ...feature, uses: feature.maxUses || 0 });
        });
      }
    }
    const count = state.features.class.length;
    toast(`&#x2728; ${count} ${cls} features geladen (lvl 1-${level})!`);
  } else if(cls) {
    toast(`&#x26A0;&#xFE0F; Geen features beschikbaar voor ${cls}`);
  }
  renderAll();
  if(typeof renderActieOverzicht === 'function'){
    const card = document.getElementById('actie-overzicht-card');
    if(card && card.style.display !== 'none') renderActieOverzicht();
  }
  if(typeof applySpellsTabVisibility === 'function') applySpellsTabVisibility();
  saveData();
}

function onSubclassChange(sub){
  state.charSubclass = sub;
  updateHeader();
  const level = parseInt(state.level) || 1;
  const cls = state.charClass || '';
  const clsData = (typeof getClassData === 'function') ? getClassData(cls) : null;
  const subclassLevel = clsData ? clsData.subclassLevel : 3;
  if(sub && SUBCLASS_FEATURES_2024[sub]){
    if(level < subclassLevel){
      toast('&#x26A0;&#xFE0F; ' + sub + ' features beschikbaar vanaf level ' + subclassLevel);
      state.features.subclass = [];
    } else {
      state.features.subclass = [];
      for(let lvl = subclassLevel; lvl <= level; lvl++){
        if(SUBCLASS_FEATURES_2024[sub][lvl]){
          SUBCLASS_FEATURES_2024[sub][lvl].forEach(feature => {
            state.features.subclass.push({ ...feature, uses: feature.maxUses || 0 });
          });
        }
      }
      const count = state.features.subclass.length;
      toast('&#x2728; ' + count + ' ' + sub + ' feature' + (count===1?'':'s') + ' geladen!');
    }
  } else {
    state.features.subclass = [];
  }
  renderAll();
  saveData();
}

function onSpeciesChange(species){
  state.charSpecies = species;
  updateHeader();

  // Auto-invullen speed op basis van ras (handmatig overschrijven blijft mogelijk)
  const SPECIES_SPEED = {
    'Aasimar': 30, 'Dragonborn': 30, 'Dwarf': 30, 'Elf': 30,
    'Gnome': 30, 'Goliath': 35, 'Halfling': 30, 'Human': 30,
    'Orc': 30, 'Tiefling': 30
  };
  if(species && SPECIES_SPEED[species] !== undefined){
    const speedEl = document.getElementById('stat-speed');
    if(speedEl){ speedEl.value = SPECIES_SPEED[species]; }
    state.speed = SPECIES_SPEED[species];
    saveData();
    toast(`&#x1F3C3; Speed ingesteld op ${SPECIES_SPEED[species]} ft (${species})`);
  }
  // Laad species traits (altijd, geen confirm)
  if(species && SPECIES_FEATURES_2024[species]){
    state.features.species = SPECIES_FEATURES_2024[species].map(f => ({ ...f, uses: f.maxUses || 0 }));
    const count = state.features.species.length;
    toast(`&#x2728; ${count} ${species} trait${count===1?'':'s'} geladen!`);
  } else if(species) {
    toast(`&#x26A0;&#xFE0F; Geen traits beschikbaar voor ${species}`);
  }
  renderAll();
  saveData();
}

function onBackgroundChange(bg){
  const oldBg = state.charBackground;
  state.charBackground = bg;
  updateHeader();

  // Verwijder de oude Origin Feat als de achtergrond verandert
  if(oldBg && oldBg !== bg){
    const oldFeatName = BACKGROUND_FEATS_2024[oldBg];
    if(oldFeatName){
      const idx = state.features.feat.findIndex(f => f.name === oldFeatName && f.origin);
      if(idx !== -1){
        const removed = state.features.feat[idx];
        state.features.feat.splice(idx, 1);
        toast(`&#x274C; Origin Feat "${oldFeatName}" verwijderd (${oldBg}).`);
        if(removed.name === 'Tough') applyToughBonus(false);
      }
    }
  }

  // Verwijder oude achtergrond tool proficiencies
  if(oldBg && oldBg !== bg){
    if(state.backgroundTools) state.backgroundTools = [];
  }

  if(!bg){ 
    renderFeatures(); renderFeatResources();
    if(typeof updateFeatBonuses === 'function') updateFeatBonuses();
    renderToolProficiencies();
    saveData(); return; 
  }

  // Auto-laad tool proficiencies voor deze achtergrond
  const bgToolData = (typeof BACKGROUND_TOOLS_2024 !== 'undefined') ? BACKGROUND_TOOLS_2024[bg] : null;
  if(bgToolData){
    if(!state.backgroundTools) state.backgroundTools = [];
    // Vaste tools toevoegen
    bgToolData.fixed.forEach(tool => {
      if(!state.backgroundTools.includes(tool)){
        state.backgroundTools.push(tool);
        toast(`🛠️ ${bg}: tool proficiency "${tool}" toegevoegd!`);
      }
    });
    // Keuze-tool: toon een selectie-dialog
    if(bgToolData.choice && !state.backgroundToolChoice){
      const options = (typeof TOOLS_DATA !== 'undefined') ? TOOLS_DATA[bgToolData.choice.options] || [] : [];
      if(options.length > 0){
        const chosen = prompt(`${bg}: kies een ${bgToolData.choice.label}:\n\n${options.map((o,i)=>`${i+1}. ${o}`).join('\n')}\n\nVoer de naam in:`);
        if(chosen && options.includes(chosen.trim())){
          state.backgroundTools.push(chosen.trim());
          state.backgroundToolChoice = chosen.trim();
          toast(`🛠️ ${bg}: tool proficiency "${chosen.trim()}" toegevoegd!`);
        } else if(chosen){
          toast(`⚠️ "${chosen}" niet herkend — voeg hem handmatig toe via Tool Proficiencies.`);
        }
      }
    }
    renderToolProficiencies();
  }

  // Auto-laad de standaard Origin Feat voor deze achtergrond
  const featName = BACKGROUND_FEATS_2024[bg];
  if(featName){
    const featData = FEATS_2024.find(f => f.name === featName);
    if(featData){
      // Controleer of deze feat al bestaat (voorkom dubbelen)
      const alreadyHas = state.features.feat.some(f => f.name === featName);
      if(!alreadyHas){
        state.features.feat.push({ ...featData, origin: true, uses: featData.maxUses || 0 });
        toast(`&#x1F31F; ${bg}: Origin Feat "${featName}" automatisch toegevoegd!`);
        if(featName === 'Tough') applyToughBonus(true);
        renderFeatures();
        renderFeatResources();
        if(typeof updateFeatBonuses === 'function') updateFeatBonuses();
      } else {
        toast(`&#x2139;&#xFE0F; ${bg}: "${featName}" stond al in je feats.`);
      }
    }
  } else {
    toast(`&#x2139;&#xFE0F; Achtergrond "${bg}" geselecteerd.`);
  }
  saveData();
}

function refreshCharacterData(){
  const cls     = state.charClass;
  const species = state.charSpecies;
  const level   = parseInt(state.level) || 1;
  const msgs    = [];

  // â”€â”€ Klasse features â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  if(cls && CLASS_FEATURES_2024[cls]){
    state.features.class = [];
    for(let lvl = 1; lvl <= level; lvl++){
      if(CLASS_FEATURES_2024[cls][lvl]){
        CLASS_FEATURES_2024[cls][lvl].forEach(f => {
          state.features.class.push({ ...f, uses: f.maxUses || 0 });
        });
      }
    }
    msgs.push(`${state.features.class.length} ${cls} features`);
  }

  // â”€â”€ Species traits â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  if(species && SPECIES_FEATURES_2024[species]){
    state.features.species = SPECIES_FEATURES_2024[species].map(f => ({ ...f, uses: f.maxUses || 0 }));
    msgs.push(`${state.features.species.length} ${species} traits`);
  }

  // â”€â”€ Volledige render van alle tabs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  renderAll();
  saveData();

  if(msgs.length > 0){
    toast(`&#x1F504; Vernieuwd: ${msgs.join(' &amp; ')}!`);
  } else {
    toast('&#x26A0;&#xFE0F; Kies eerst een klasse en/of species in Karakter Info.');
  }
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//   CLASS RESOURCE TRACKER
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// Welke resources resetten op welke rest
const CR_RESETS = {
  cr_pact_slots:      'short',
  cr_action_surge:    'short',
  cr_second_wind:     'short',
  cr_superiority:     'short',
  cr_ki:              'short',
  cr_rage_uses:       'long',
  cr_rage_active:     'long',
  cr_arcane_recovery: 'long',
  cr_sneak_active:    'long',
  cr_cunning:         'long',
  cr_uncanny:         'long',
  cr_stunning:        'long',
  cr_divine_smite:    'long',
  cr_loh:             'long',
};

function resetClassResources(restType){
  if(!state.classResources) state.classResources={};
  const lvl = parseInt(state.level)||1;
  const resetKeys = [];
  Object.entries(CR_RESETS).forEach(([key, on])=>{
    if(on === 'short' || (on === 'long' && restType === 'long')){
      if(state.classResources[key] !== undefined){
        if(key === 'cr_loh') state.classResources[key] = { current: lvl * 5 };
        else if(key === 'cr_rage_active' || key === 'cr_sneak_active' || key === 'cr_cunning' ||
                key === 'cr_uncanny' || key === 'cr_stunning' || key === 'cr_divine_smite' ||
                key === 'cr_arcane_recovery' || key === 'cr_second_wind')
          state.classResources[key] = { on: false, lastRoll: null };
        else
          state.classResources[key] = { used: 0 };
        resetKeys.push(key);
      }
    }
  });
  saveData();
  // Flash animatie na render
  setTimeout(()=>{
    resetKeys.forEach(key=>{
      const el = document.querySelector(`[data-cr-key="${key}"]`);
      if(el){ el.classList.add('flash-reset'); setTimeout(()=>el.classList.remove('flash-reset'), 800); }
    });
  }, 60);
}

function crState(key, defaults){
  if(!state.classResources) state.classResources={};
  if(!state.classResources[key]) state.classResources[key]={...defaults};
  return state.classResources[key];
}

function crTogglePip(key, idx, max){
  const s = crState(key,{used:0});
  s.used = idx < s.used ? idx : idx+1;
  saveData(); renderClassResources();
  if(state.watKanOpen) renderWatKanIkDoen();
}

function crToggle(key){
  const s = crState(key,{on:false});
  s.on = !s.on;
  if(key==='cr_sneak_active') s.lastRoll=null;
  saveData(); renderClassResources();
  if(state.watKanOpen) renderWatKanIkDoen();
}

function crRollSneak(){
  const lvl = parseInt(state.level)||1;
  const dice = Math.ceil(lvl/2);
  const s = crState('cr_sneak_active',{on:false,lastRoll:null});
  if(!s.on) return;
  let total=0; const rolls=[];
  for(let i=0;i<dice;i++){ const r=Math.floor(Math.random()*6)+1; rolls.push(r); total+=r; }
  s.lastRoll=total;
  saveData();
  toast('&#9858; Sneak Attack: '+rolls.join('+')+' = <strong>'+total+'</strong>');
  renderClassResources();
}

function crRollSecondWind(){
  const lvl = parseInt(state.level)||1;
  const s = crState('cr_second_wind',{on:false,lastRoll:null});
  if(s.on) return;
  const roll = Math.floor(Math.random()*10)+1+lvl;
  s.lastRoll=roll; s.on=true;
  saveData();
  toast('&#10084; Second Wind: +'+roll+' HP hersteld');
  renderClassResources();
}

function crUseLoh(){
  const lvl = parseInt(state.level)||1;
  const max = lvl*5;
  const input = document.getElementById('cr-loh-amt');
  const amt = parseInt(input?.value)||0;
  if(!amt) return;
  const s = crState('cr_loh',{current:max});
  s.current = Math.max(0, s.current-amt);
  if(input) input.value='';
  saveData();
  toast('&#10084; Lay on Hands: -'+amt+' HP gebruikt');
  renderClassResources();
}

function crMakePips(key, max, color, used){
  let html='<div class="cr-pip-row">';
  for(let i=0;i<max;i++){
    html+=`<div class="cr-pip ${color} ${i<used?'used':''}" onclick="crTogglePip('${key}',${i},${max})"></div>`;
  }
  return html+`</div><div class="cr-sublabel">${used}/${max} gebruikt</div>`;
}

function crRestTag(type){
  if(type==='short') return '<span class="cr-rest-tag short">Short of Long Rest</span>';
  if(type==='long')  return '<span class="cr-rest-tag long">Long Rest</span>';
  if(type==='turn')  return '<span class="cr-rest-tag turn">1&times; per beurt</span>';
  return '';
}

function crWrap(key, name, restType, body, sublabel=''){
  return `<div class="cr-item" data-cr-key="${key}">
    <div class="cr-header"><div class="cr-name">${name}</div>${crRestTag(restType)}</div>
    ${body}
    ${sublabel?`<div class="cr-sublabel">${sublabel}</div>`:''}
  </div>`;
}

function renderClassResources(){
  const card = document.getElementById('class-resources-card');
  const grid = document.getElementById('class-resources-grid');
  const title = document.getElementById('class-resources-title');
  if(!card||!grid) return;

  // Lees klasse uit state OF uit de dropdown (fallback)
  const cls = state.charClass || document.getElementById('char-class')?.value || '';
  const lvl = parseInt(state.level) || parseInt(state.level) || 1;

  if(!state.classResources) state.classResources={};

  if(!cls){ card.style.display='none'; return; }
  card.style.display='block';
  if(title) title.textContent = cls+' Resources';
  grid.innerHTML='';

  if(cls==='Barbarian')    grid.innerHTML = crBarbarian(lvl);
  else if(cls==='Rogue')   grid.innerHTML = crRogue(lvl);
  else if(cls==='Warlock') grid.innerHTML = crWarlock(lvl);
  else if(cls==='Monk')    grid.innerHTML = crMonk(lvl);
  else if(cls==='Fighter') grid.innerHTML = crFighter(lvl);
  else if(cls==='Paladin') grid.innerHTML = crPaladin(lvl);
  else if(cls==='Wizard')  grid.innerHTML = crWizard(lvl);
  else if(cls==='Cleric')  grid.innerHTML = crCleric(lvl);
  else if(cls==='Ranger')  grid.innerHTML = crRanger(lvl);
  else if(cls==='Sorcerer') grid.innerHTML = crSorcerer(lvl);
  else if(cls==='Bard')    grid.innerHTML = crBard(lvl);
  else { card.style.display='none'; }
}

function crBarbarian(lvl){
  const rageMax = lvl>=20?99:lvl>=17?6:lvl>=13?5:lvl>=9?4:lvl>=6?4:lvl>=3?3:2;
  const rageDmg = lvl>=16?4:lvl>=9?3:2;
  const ru = crState('cr_rage_uses',{used:0});
  const ra = crState('cr_rage_active',{on:false});
  const pips = rageMax>=99
    ? '<div class="cr-toggle-label">Onbeperkt (level 20)</div>'
    : crMakePips('cr_rage_uses', rageMax, 'c-red', ru.used);
  const badge = ra.on
    ? `<span class="cr-rage-badge on">+${rageDmg} schade &middot; Resistant B/P/S</span>`
    : `<span class="cr-rage-badge">+${rageDmg} bij actief</span>`;
  return crWrap('cr_rage_uses','Rage Uses','long', pips, `${rageMax>=99?'Onbeperkt':rageMax+' uses'} &middot; duurt 1 minuut`)
    + crWrap('cr_rage_active','Rage Status',null,
        `<div class="cr-toggle-row">
          <button class="cr-toggle-btn ${ra.on?'on-red':''}" onclick="crToggle('cr_rage_active')">
            ${ra.on?'&#128293; RAGING':'RAGE ACTIVEREN'}
          </button>${badge}
        </div>`,
        'Eindigt als je geen aanval doet of schade neemt');
}

function crRogue(lvl){
  const dice=Math.ceil(lvl/2);
  const sa=crState('cr_sneak_active',{on:false,lastRoll:null});
  const diceResult=sa.lastRoll!==null
    ?`<div class="cr-dice-result">${sa.lastRoll}</div><div class="cr-dice-label">${dice}d6</div>`:'';
  let html=crWrap('cr_sneak_active','Sneak Attack','turn',
    `<div class="cr-toggle-row">
      <button class="cr-toggle-btn ${sa.on?'on-red':''}" onclick="crToggle('cr_sneak_active')">
        ${sa.on?'&#10003; ACTIEF':'INACTIEF'}
      </button>
      <span class="cr-toggle-label">${dice}d6 extra schade</span>
      <button class="cr-dice-btn" ${!sa.on?'disabled':''} onclick="crRollSneak()">&#9858; Gooi ${dice}d6</button>
      ${diceResult}
    </div>`,
    'Vereist voordeel of bondgenoot naast doel &middot; reset bij Long Rest');
  if(lvl>=2){
    const ca=crState('cr_cunning',{on:false});
    html+=crWrap('cr_cunning','Cunning Action',null,
      `<div class="cr-toggle-row">
        <button class="cr-toggle-btn ${ca.on?'on-blue':''}" onclick="crToggle('cr_cunning')">
          ${ca.on?'&#10003; GEBRUIKT':'BESCHIKBAAR'}
        </button>
        <span class="cr-toggle-label">Bonus action: Dash &middot; Disengage &middot; Hide</span>
      </div>`);
  }
  if(lvl>=5){
    const ud=crState('cr_uncanny',{on:false});
    html+=crWrap('cr_uncanny','Uncanny Dodge',null,
      `<div class="cr-toggle-row">
        <button class="cr-toggle-btn ${ud.on?'on-red':''}" onclick="crToggle('cr_uncanny')">
          ${ud.on?'&#10003; GEBRUIKT':'BESCHIKBAAR'}
        </button>
        <span class="cr-toggle-label">Reactie: halveer schade van zichtbare aanvaller</span>
      </div>`);
  }
  return html;
}

function crWarlock(lvl){
  const slots=lvl>=11?4:lvl>=5?2:lvl>=2?2:1;
  const slotLvl=lvl>=9?5:lvl>=7?4:lvl>=5?3:lvl>=3?2:1;
  const ps=crState('cr_pact_slots',{used:0});
  let html=crWrap('cr_pact_slots',`Pact Magic (Niveau ${slotLvl})`,'short',
    crMakePips('cr_pact_slots',slots,'c-gold',ps.used),
    `${slots} slot${slots>1?'s':''} &middot; altijd op niveau ${slotLvl}`);
  if(lvl>=2){
    const mc=crState('cr_magical_cunning',{used:0});
    html+=crWrap('cr_magical_cunning','Magical Cunning','long',
      crMakePips('cr_magical_cunning',1,'c-blue',mc.used),
      'Actie: herstel alle Pact Magic slots &middot; 1&times; per Long Rest');
  }
  if(lvl>=9){
    const cp=crState('cr_contact_patron',{used:0});
    html+=crWrap('cr_contact_patron','Contact Patron','long',
      crMakePips('cr_contact_patron',1,'c-gold',cp.used),
      'Cast Contact Other Plane gratis &middot; saving throw slaagt auto');
  }
  return html;
}

function crMonk(lvl){
  const ki=crState('cr_ki',{used:0});
  let html=crWrap('cr_ki','Ki Points','short',
    crMakePips('cr_ki',lvl,'c-blue',ki.used),
    'Flurry of Blows &middot; Patient Defense &middot; Step of the Wind');
  if(lvl>=5){
    const ss=crState('cr_stunning',{on:false});
    html+=crWrap('cr_stunning','Stunning Strike',null,
      `<div class="cr-toggle-row">
        <button class="cr-toggle-btn ${ss.on?'on-blue':''}" onclick="crToggle('cr_stunning')">
          ${ss.on?'&#10003; GEBRUIKT':'BESCHIKBAAR'}
        </button>
        <span class="cr-toggle-label">1 Ki &middot; CON save of Stunned</span>
      </div>`);
  }
  return html;
}

function crFighter(lvl){
  const surges=lvl>=17?2:1;
  const as=crState('cr_action_surge',{used:0});
  const swMax=lvl>=10?4:lvl>=5?3:2;
  const sw=crState('cr_second_wind',{used:0});
  let html=crWrap('cr_action_surge','Action Surge','short',
    crMakePips('cr_action_surge',surges,'c-red',as.used),
    'Extra volledige actie op je beurt');
  html+=crWrap('cr_second_wind','Second Wind','short',
    crMakePips('cr_second_wind',swMax,'c-green',sw.used),
    `Bonus action · herstel 1d10+${lvl} HP · ${swMax} uses`);
  if(lvl>=3 && state.charSubclass==='Battle Master'){
    const sup=crState('cr_superiority',{used:0});
    const supMax=lvl>=15?6:lvl>=7?5:4;
    const supDie=lvl>=18?12:lvl>=10?10:8;
    html+=crWrap('cr_superiority','Superiority Dice','short',
      crMakePips('cr_superiority',supMax,'c-gold',sup.used),
      `d${supDie} &middot; Combat Maneuvers`);
  }
  if(lvl>=9){
    const indMax=lvl>=17?3:lvl>=13?2:1;
    const ind=crState('cr_indomitable',{used:0});
    html+=crWrap('cr_indomitable','Indomitable','long',
      crMakePips('cr_indomitable',indMax,'c-green',ind.used),
      `Saving throw falen: reroll met +${lvl} bonus &middot; ${indMax}&times; per Long Rest`);
  }
  return html;
}

function crPaladin(lvl){
  const lohMax=lvl*5;
  const ls=crState('cr_loh',{current:lohMax});
  const pct=Math.max(0,(ls.current/lohMax)*100);
  const ds=crState('cr_divine_smite',{on:false});
  let html=crWrap('cr_loh','Lay on Hands','long',
    `<div class="cr-hp-pool">
      <div class="cr-hp-bar"><div class="cr-hp-fill" style="width:${pct}%"></div></div>
      <div class="cr-hp-val">${ls.current} / ${lohMax} HP</div>
    </div>
    <div style="display:flex;gap:8px;margin-top:8px;align-items:center;">
      <input type="number" id="cr-loh-amt" placeholder="HP" min="1"
        style="width:60px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-family:var(--font-display);font-size:0.85rem;background:var(--surface);color:var(--text);outline:none;">
      <button onclick="crUseLoh()" style="font-family:var(--font-display);font-size:0.6rem;letter-spacing:0.06em;padding:5px 10px;border:1px solid var(--success);border-radius:var(--radius);cursor:pointer;background:rgba(42,107,58,0.08);color:var(--success);">Gebruik</button>
    </div>`,
    '5 HP = neutralize poison of disease');
  html+=crWrap('cr_divine_smite','Divine Smite',null,
    `<div class="cr-toggle-row">
      <button class="cr-toggle-btn ${ds.on?'on-gold':''}" onclick="crToggle('cr_divine_smite')">
        ${ds.on?'&#10003; ACTIEF':'INACTIEF'}
      </button>
      <span class="cr-toggle-label">Na raak: spell slot &middot; 2d8 + 1d8/extra niveau</span>
    </div>`,
    'Extra 1d8 vs undead &amp; fiends');
  if(lvl>=6){
    html+=crWrap('cr_aura','Aura of Protection',null,
      `<div style="font-family:var(--font-body);font-size:0.9rem;color:var(--success);">
        &#10003; Altijd actief &middot; bondgenoten binnen 10ft +CHA mod op saves
      </div>`);
  }
  return html;
}

function crWizard(lvl){
  const ar=crState('cr_arcane_recovery',{on:false});
  return crWrap('cr_arcane_recovery','Arcane Recovery','long',
    `<div class="cr-toggle-row">
      <button class="cr-toggle-btn ${ar.on?'on-blue':''}" onclick="crToggle('cr_arcane_recovery')">
        ${ar.on?'&#10003; GEBRUIKT':'BESCHIKBAAR'}
      </button>
      <span class="cr-toggle-label">Herstel ${Math.ceil(lvl/2)} slot niveaus na Short Rest</span>
    </div>`,
    'Max niveau 5 slots &middot; 1&times; per Long Rest');
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   CONDITIONS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function crCleric(lvl){
  const cdMax=lvl>=6?3:lvl>=2?2:0;
  let html='';
  if(cdMax>0){
    const cd=crState('cr_channel_divinity',{used:0});
    html+=crWrap('cr_channel_divinity','Channel Divinity','long',
      crMakePips('cr_channel_divinity',cdMax,'c-gold',cd.used),
      'Divine Spark (heal/damage) &middot; Turn Undead &middot; domain power');
  }
  if(lvl>=10){
    const di=crState('cr_divine_intervention',{used:0});
    html+=crWrap('cr_divine_intervention','Divine Intervention','long',
      crMakePips('cr_divine_intervention',1,'c-gold',di.used),
      'Cast Cleric spell level 5 of lager &middot; geen slot &middot; 1&times; Long Rest');
  }
  return html || '<div style="padding:8px;color:var(--muted);">Level 2 voor Channel Divinity</div>';
}

function crRanger(lvl){
  const feMax=lvl>=9?3:lvl>=5?2:2;
  const fe=crState('cr_favored_enemy',{used:0});
  let html=crWrap('cr_favored_enemy','Favored Enemy','long',
    crMakePips('cr_favored_enemy',feMax,'c-green',fe.used),
    'Bonus action: mark creature &middot; advantage op attacks tegen marked');
  if(lvl>=10){
    const wis=crState('cr_tireless',{used:0});
    const tirMax=Math.max(1,(state.wisdomMod||0)+(lvl>=10?1:0));
    const realMax=Math.max(1,state.wisdomMod||1);
    html+=crWrap('cr_tireless','Tireless','long',
      crMakePips('cr_tireless',realMax,'c-blue',wis.used),
      `Magic action: geef jezelf 1d8+WIS Temp HP &middot; Short Rest: -1 Exhaustion`);
  }
  return html;
}

function crSorcerer(lvl){
  const spMax=lvl;
  const sp=crState('cr_sorcery_points',{used:0});
  let html=crWrap('cr_sorcery_points','Sorcery Points','long',
    crMakePips('cr_sorcery_points',spMax,'c-gold',sp.used),
    'Spend voor Metamagic');
  const isMax=crState('cr_innate_sorcery',{used:0});
  html+=crWrap('cr_innate_sorcery','Innate Sorcery','long',
    crMakePips('cr_innate_sorcery',2,'c-blue',isMax.used),
    'Bonus action: 1 min &middot; advantage op spell attacks &middot; +1 spell save DC');
  if(lvl>=5){
    const sr=crState('cr_sorcerous_restoration',{used:0});
    html+=crWrap('cr_sorcerous_restoration','Sorcerous Restoration','long',
      crMakePips('cr_sorcerous_restoration',1,'c-green',sr.used),
      `Herstel ${Math.floor(lvl/2)} Sorcery Points bij Short Rest &middot; 1&times; Long Rest`);
  }
  return html;
}

function crBard(lvl){
  const biMax=lvl>=5?Math.max(2,state.profBonus||2):Math.max(2,state.profBonus||2);
  const bi=crState('cr_bardic_inspiration',{used:0});
  const recharge=lvl>=5?'short':'long';
  let html=crWrap('cr_bardic_inspiration',`Bardic Inspiration (d${lvl>=15?12:lvl>=10?10:lvl>=5?8:6})`,recharge,
    crMakePips('cr_bardic_inspiration',biMax,'c-gold',bi.used),
    `Bonus action &middot; creature binnen 60ft &middot; voeg die toe aan check/save/attack`);
  return html;
}

const CONDITIONS=[
  {name:'Blinded',    neg:true,  tip:'Aanvallen vanuit jou hebben disadvantage. Aanvallen op jou hebben advantage. Je kunt niets zien.'},
  {name:'Charmed',    neg:true,  tip:'Je kunt de bron niet aanvallen. De bron heeft advantage op social ability checks tegen jou.'},
  {name:'Deafened',   neg:true,  tip:'Je kunt niets horen. Automatisch mislukt bij Perception checks die geluid vereisen.'},
  {name:'Frightened', neg:true,  tip:'Disadvantage op ability checks en attacks terwijl de bron in zichtlijn is. Je kunt niet vrijwillig dichter bij de bron bewegen.'},
  {name:'Grappled',   neg:true,  tip:'Je speed wordt 0. Eindigt als de grappler incapacitated raakt of jij buiten bereik wordt bewogen.'},
  {name:'Incapacitated',neg:true,tip:'Je kunt geen actions of reactions uitvoeren.'},
  {name:'Invisible',  neg:false, tip:'Niet zichtbaar zonder speciale zintuigen. Attacks op jou hebben disadvantage, jouw attacks hebben advantage.'},
  {name:'Paralyzed',  neg:true,  tip:'Incapacitated. Kan niet bewegen of spreken. Automatisch mislukt bij STR en DEX saves. Attacks op jou hebben advantage. Hits binnen 5 ft zijn automatisch crits.'},
  {name:'Petrified',  neg:true,  tip:'Veranderd in steen. Incapacitated, speed 0. Resistance tegen alle schade. Immuun voor poison en ziekte. Attacks op jou hebben advantage.'},
  {name:'Poisoned',   neg:true,  tip:'Disadvantage op attack rolls en ability checks.'},
  {name:'Prone',      neg:true,  tip:'Jouw attacks hebben disadvantage. Attacks op jou hebben advantage binnen 5 ft, anders disadvantage. Opstaan kost halve speed.'},
  {name:'Restrained', neg:true,  tip:'Speed 0. Jouw attacks hebben disadvantage. Attacks op jou hebben advantage. Disadvantage op DEX saves.'},
  {name:'Stunned',    neg:true,  tip:'Incapacitated, kan niet bewegen. Automatisch mislukt bij STR en DEX saves. Attacks op jou hebben advantage.'},
  {name:'Unconscious',neg:true,  tip:'Incapacitated, valt neer. Automatisch mislukt bij STR en DEX saves. Attacks op jou hebben advantage. Hits binnen 5 ft zijn automatisch crits.'},
  {name:'Advantage',  neg:false, tip:'Gooi twee d20 en neem het hoogste resultaat.'},
  {name:'Concentration',neg:false,tip:'CON save bij schade (DC 10 of halve schade). Mislukken = spreuk eindigt. Slechts één concentratiespreuk tegelijk.'},
  {name:'Hidden',     neg:false, tip:'Aanvallers kennen jouw locatie niet. Attacks op jou hebben disadvantage. Jouw attacks hebben advantage.'}
];

function renderConditions(){
  const grid=document.getElementById('conditions-grid');
  if(!grid) return;
  grid.innerHTML='';
  CONDITIONS.forEach(c=>{
    const active=state.conditions[c.name]||false;
    const tip=c.tip?` data-tip="${c.tip}"`:'';
    grid.innerHTML+=`<div class="condition-tag${active?' active'+(!c.neg?' positive':''):''}"${tip} onclick="toggleCondition('${c.name}',this)">${c.name}</div>`;
  });
}

function toggleCondition(name,el){
  // Touch: eerste tap toont tooltip, tweede tap togglet
  if(el.dataset.tip && 'ontouchstart' in window){
    if(!el.classList.contains('tip-open')){
      document.querySelectorAll('.condition-tag.tip-open').forEach(t=>t.classList.remove('tip-open'));
      el.classList.add('tip-open');
      return;
    }
    el.classList.remove('tip-open');
  }
  state.conditions[name]=!state.conditions[name];
  const c=CONDITIONS.find(x=>x.name===name);
  const tip=el.dataset.tip;
  el.className='condition-tag'+(state.conditions[name]?' active'+(!c.neg?' positive':''):'');
  if(tip) el.dataset.tip=tip;
  if(typeof updateStickyBar === 'function') updateStickyBar();
  saveData();
}

document.addEventListener('touchstart',function(e){
  if(!e.target.closest('.condition-tag'))
    document.querySelectorAll('.condition-tag.tip-open').forEach(t=>t.classList.remove('tip-open'));
},{passive:true});

// ── EXHAUSTION TRACKER (2024 PHB) ─────────────────────
const EXHAUSTION_EFFECTS=[
  {level:1, label:'&minus;2 op d20 rolls (ability checks, attack rolls, saving throws)'},
  {level:2, label:'&minus;4 op d20 rolls'},
  {level:3, label:'&minus;6 op d20 rolls'},
  {level:4, label:'&minus;8 op d20 rolls, speed gehalveerd'},
  {level:5, label:'&minus;10 op d20 rolls, speed = 0'},
  {level:6, label:'Dood'},
];

// Bereken de cumulatieve exhaustion penalty op d20 rolls
function getExhaustionPenalty(){
  const lvl = state.exhaustionLevel || 0;
  return lvl > 0 ? lvl * -2 : 0;
}

function renderExhaustion(){
  const card=document.getElementById('exhaustion-card');
  if(!card) return;
  // Respect the showExhaustion setting (default true)
  card.style.display=(state.showExhaustion===false)?'none':'';

  const lvl=state.exhaustionLevel||0;
  const pipsEl=document.getElementById('exhaustion-pips');
  const effectEl=document.getElementById('exhaustion-effect');
  if(!pipsEl) return;

  // Render level pips 1-6
  pipsEl.innerHTML='';
  for(let i=1;i<=6;i++){
    const active=i<=lvl;
    const isDead=i===6&&active;
    const pip=document.createElement('div');
    pip.className='exhaustion-pip'+(active?' active':'')+(isDead?' dead':'');
    pip.title='Level '+i+': '+EXHAUSTION_EFFECTS[i-1].label.replace(/&amp;/g,'&');
    pip.onclick=(()=>{ const n=i; return ()=>setExhaustion(n===lvl?0:n); })();
    pip.innerHTML=isDead?'&#x2620;&#xFE0F;':i;
    pipsEl.appendChild(pip);
  }

  // Show cumulative active effects below the pips
  if(effectEl){
    if(lvl===0){
      effectEl.innerHTML='<span style="color:var(--text-muted);font-style:italic;font-size:0.8rem;">Geen exhaustion &mdash; klik een pip om level in te stellen</span>';
    } else {
      effectEl.innerHTML=EXHAUSTION_EFFECTS.slice(0,lvl)
        .map(e=>`<div class="exhaustion-effect-row">&#x25CF; ${e.label}</div>`)
        .join('');
    }
  }
}

function setExhaustion(lvl){
  state.exhaustionLevel=Math.max(0,Math.min(6,lvl));
  renderExhaustion();
  renderSaves();
  renderQuickRolls();
  applyExhaustionEffects();
  saveData();
  if(state.exhaustionLevel===0) toast('&#x1F7E2; Exhaustion opgeheven.');
  else if(state.exhaustionLevel===6) toast('&#x2620;&#xFE0F; Exhaustion level 6 &mdash; karakter overlijdt!');
  else toast('&#x1F7E1; Exhaustion level '+state.exhaustionLevel+': '+EXHAUSTION_EFFECTS[state.exhaustionLevel-1].label.replace(/&minus;/g,'\u2212').replace(/&amp;/g,'&'));
}

// Pas exhaustion speed-penalty en level 6 dood toe
function applyExhaustionEffects(){
  const lvl = state.exhaustionLevel || 0;
  const speedEl = document.getElementById('stat-speed');
  const speedBadge = document.getElementById('speed-feat-badge');

  // Bewaar base speed als die er nog niet is
  if(!state._baseSpeed && speedEl){
    state._baseSpeed = parseInt(speedEl.value) || 30;
  }
  const baseSpeed = state._baseSpeed || 30;

  if(lvl >= 5){
    // Level 5+: speed = 0
    if(speedEl) speedEl.value = 0;
    if(speedBadge){ speedBadge.textContent = 'Exhaustion: speed = 0'; speedBadge.style.display = ''; speedBadge.style.color = 'var(--danger)'; }
  } else if(lvl >= 4){
    // Level 4: speed gehalveerd
    const halved = Math.floor(baseSpeed / 2);
    if(speedEl) speedEl.value = halved;
    if(speedBadge){ speedBadge.textContent = `Exhaustion: speed gehalveerd (${baseSpeed} \u2192 ${halved})`; speedBadge.style.display = ''; speedBadge.style.color = 'var(--danger)'; }
  } else {
    // Herstel speed naar opgeslagen base waarde
    if(speedEl) speedEl.value = baseSpeed;
    if(speedBadge) speedBadge.style.color = '';
    // Reset _baseSpeed zodat handmatige wijzigingen weer gepakt worden
    state._baseSpeed = null;
    // Laat updateFeatBonuses de badge afhandelen
    if(typeof updateFeatBonuses === 'function') updateFeatBonuses();
  }

  // Level 6: dood — zet HP naar 0
  if(lvl >= 6){
    state.hpCurrent = 0;
    refreshHPDisplay('damage');
  }
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   WEAPONS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function renderWeapons(){
  const tbody=document.getElementById('weapons-body');
  if(!tbody) return;
  tbody.innerHTML='';
  const masteryVisible=typeof state!=='undefined'&&state.showMastery!==false;
  const masteryDisplay=masteryVisible?'':'none';
  const dmgEffectBonus=getEffectBonus('damage');
  function ms(n){ return (n>=0?'+':'')+n; }
  state.weapons.forEach((w,i)=>{
    // Determine damage expression to roll
    // If the damage field already contains a modifier (e.g. "1d6+3"), use it as-is (player set it).
    // If it's bare dice (e.g. "1d6"), automatically add the appropriate ability mod.
    const wtype=(w.type||'').toLowerCase();
    const isFinesse=wtype.includes('finesse');
    const isRanged=wtype.includes('ranged')||wtype.includes('afstand');
    const isHeavy=wtype.includes('heavy')||wtype.includes('zwaar');
    const damageHasModifier=/[+-]\d+/.test(w.damage||'');
    let autoMod=0, autoLabel='', tooltipExtra='';
    if(!damageHasModifier){
      if(isFinesse){ const s=getMod(state.abilities.STR),d=getMod(state.abilities.DEX); autoMod=Math.max(s,d); autoLabel=s>=d?'STR':'DEX'; }
      else if(isRanged){ autoMod=getMod(state.abilities.DEX); autoLabel='DEX'; }
      else { autoMod=getMod(state.abilities.STR); autoLabel='STR'; }
      tooltipExtra=` + ${autoLabel} mod`;
    } else {
      tooltipExtra=' (modifier al in damage-veld)';
    }
    // Feat damage bonus: GWM (heavy) / Sharpshooter (ranged)
    let featDmgBonus=0, featDmgLabel='';
    if(isHeavy){ featDmgBonus=getFeatBonus('damage_heavy'); if(featDmgBonus) featDmgLabel='GWM'; }
    if(isRanged){ const rb=getFeatBonus('damage_ranged'); if(rb){ featDmgBonus+=rb; featDmgLabel=featDmgLabel?featDmgLabel+'+Sharpshooter':'Sharpshooter'; } }
    const totalDmgBonus=autoMod+dmgEffectBonus+featDmgBonus;
    const dmgExpr=w.damage?`${w.damage}${totalDmgBonus!==0?ms(totalDmgBonus):''}`:null;
    const effectTip=dmgEffectBonus!==0?`, Active Effects ${ms(dmgEffectBonus)}`:'';
    const featTip=featDmgBonus!==0?`, ${featDmgLabel} +${featDmgBonus}`:'';
    const thrownTip = w.thrown ? ` (verbruikt 1 ${w.name||''})` : '';
    const rollBtnHtml=dmgExpr?`<button class="btn" style="padding:2px 7px;font-size:0.7rem;margin-left:4px;" onclick="rollWeaponDamage('${escAttr(w.name||'Wapen')}','${escAttr(dmgExpr||'1d6')}',${w.thrown?'true':'false'})" title="Gooi schade: ${dmgExpr}${tooltipExtra}${effectTip}${featTip}${thrownTip}">&#x1F3B2;</button>`:'';
    tbody.innerHTML+=`<tr>
      <td><input value="${w.name||''}" oninput="state.weapons[${i}].name=this.value;saveData()" style="min-width:90px;"></td>
      <td class="weapon-mastery-cell" style="display:${masteryDisplay}"><select onchange="state.weapons[${i}].mastery=this.value;saveData()">
        <option ${w.mastery===''?'selected':''}>&mdash;</option>
        <option ${w.mastery==='Nick'?'selected':''}>Nick</option>
        <option ${w.mastery==='Vex'?'selected':''}>Vex</option>
        <option ${w.mastery==='Push'?'selected':''}>Push</option>
        <option ${w.mastery==='Slow'?'selected':''}>Slow</option>
        <option ${w.mastery==='Graze'?'selected':''}>Graze</option>
        <option ${w.mastery==='Cleave'?'selected':''}>Cleave</option>
        <option ${w.mastery==='Flex'?'selected':''}>Flex</option>
        <option ${w.mastery==='Sap'?'selected':''}>Sap</option>
        <option ${w.mastery==='Topple'?'selected':''}>Topple</option>
      </select></td>
      <td><input value="${w.atkBonus||'+0'}" oninput="state.weapons[${i}].atkBonus=this.value;saveData()" style="width:50px;"></td>
      <td style="white-space:nowrap;"><input value="${w.damage||'1d6'}" oninput="state.weapons[${i}].damage=this.value;saveData()" onchange="renderWeapons()" style="width:60px;">${rollBtnHtml}</td>
      <td><input value="${w.type||''}" oninput="state.weapons[${i}].type=this.value;saveData()" onchange="renderWeapons()" style="min-width:80px;" placeholder="melee/ranged/heavy"></td>
      <td style="text-align:center;">
        <label title="Thrown wapen: telt af van inventory teller bij gebruik" style="display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;">
          <input type="checkbox" ${w.thrown?'checked':''} onchange="state.weapons[${i}].thrown=this.checked;renderWeapons();saveData()" style="cursor:pointer;">
          <span style="font-family:var(--font-display);font-size:0.55rem;color:var(--text-muted);">🏹</span>
        </label>
      </td>
      <td><button class="remove-btn" onclick="removeWeapon(${i})">&#x2715;</button></td>
    </tr>`;
  });
}

function escAttr(s){ return (s||'').replace(/'/g,"\\'"); }

function rollWeaponDamage(name,expr,thrown){
  // Check ammo-teller voor dit wapen (thrown én melee geblokkeerd bij qty 0)
  const itemName = name.trim().toLowerCase();
  const ammoItem = state.inventory.find(it => it.isAmmo && it.name.trim().toLowerCase() === itemName);
  if(ammoItem && ammoItem.qty <= 0){
    toast(`⚠️ Geen ${name} meer — je kunt dit wapen niet gebruiken!`);
    return;
  }

  const match=expr.match(/(\d+)d(\d+)([+-]\d+)?/);
  if(!match){ toast('Kan "'+expr+'" niet verwerken.'); return; }
  const count=parseInt(match[1]), sides=parseInt(match[2]), bonus=parseInt(match[3]||'0');
  let total=0; const rolls=[];
  for(let i=0;i<count;i++){ const r=Math.floor(Math.random()*sides)+1; rolls.push(r); total+=r; }
  total+=bonus;
  showDiceResult(total,`${name} schade: ${expr} [${rolls.join('+')}]`,sides);
  switchTab('dice');

  // Thrown wapen: verlaag inventory teller op naam
  if(thrown){
    const itemName = name.trim().toLowerCase();
    const ammoItem = state.inventory.find(it => it.isAmmo && it.name.trim().toLowerCase() === itemName);
    if(ammoItem){
      ammoItem.qty--;
      renderInventory();
      renderAmmoTrackers();
      saveData();
      if(ammoItem.qty === 0){
        toast(`⚠️ Laatste ${name} gegooid — je kunt hem niet meer in melee gebruiken!`);
      } else if(ammoItem.qty === 1){
        toast(`⚠️ Nog maar 1 ${name} over — als je gooit kun je hem niet meer in melee gebruiken!`);
      }
    }
  }
}

function addWeapon(){ state.weapons.push({name:'',mastery:'',atkBonus:'+0',damage:'1d6',type:'',notes:'',thrown:false}); renderWeapons(); saveData(); }

function pickWeapon(name){
  if(!name) return;
  const wpn = WEAPON_DATA.find(w => w.name === name);
  if(!wpn) return;
  // Bereken attack bonus op basis van type
  const isFinesse = wpn.type.includes('finesse');
  const isRanged = wpn.type.includes('ranged');
  let mod;
  if(isFinesse){ mod = Math.max(getMod(state.abilities.STR), getMod(state.abilities.DEX)); }
  else if(isRanged){ mod = getMod(state.abilities.DEX); }
  else { mod = getMod(state.abilities.STR); }
  const pb = getProfBonus();
  const atkBonus = mod + pb;
  const atkStr = (atkBonus >= 0 ? '+' : '') + atkBonus;

  state.weapons.push({
    name: wpn.name,
    mastery: wpn.mastery || '',
    atkBonus: atkStr,
    damage: wpn.damage,
    type: wpn.type,
    notes: '',
    thrown: false
  });
  renderWeapons(); saveData();
  toast(`&#x1F5E1;&#xFE0F; ${wpn.name} toegevoegd!`);
}

function populateWeaponPicker(){
  const sel = document.getElementById('weapon-picker');
  if(!sel || !WEAPON_DATA) return;
  // Bewaar eerste optie
  sel.innerHTML = '<option value="">&#x1F5E1;&#xFE0F; Kies wapen&hellip;</option>';
  let lastGroup = '';
  WEAPON_DATA.forEach(w => {
    if(w.group !== lastGroup){
      if(lastGroup) sel.innerHTML += '</optgroup>';
      sel.innerHTML += `<optgroup label="${w.group}">`;
      lastGroup = w.group;
    }
    sel.innerHTML += `<option value="${w.name}">${w.name} (${w.damage})</option>`;
  });
  if(lastGroup) sel.innerHTML += '</optgroup>';
}
function removeWeapon(i){ state.weapons.splice(i,1); renderWeapons(); saveData(); }

// ════════════════════════════════════════════════════
//   FEAT RESOURCES (feats met beperkt gebruik in Combat)
// ════════════════════════════════════════════════════
function renderFeatResources(){
  const card=document.getElementById('feat-resources-card');
  const grid=document.getElementById('feat-resources-grid');
  if(!card||!grid) return;

  const feats=(state.features&&state.features.feat)||[];
  const usableFeats=feats.filter(f=>f.maxUses&&f.maxUses>0);

  if(usableFeats.length===0){ card.style.display='none'; return; }
  card.style.display='block';
  grid.innerHTML='';

  usableFeats.forEach((f,i)=>{
    const usesLeft=f.uses!==undefined?f.uses:f.maxUses;
    const rechargeMap={'long':'Long Rest','short':'Short Rest','dawn':'Dawn','none':''};
    const rechargeStr=rechargeMap[f.recharge||'long']||'';
    const restTag=f.recharge==='short'
      ?'<span class="cr-rest-tag short">Short of Long Rest</span>'
      :f.recharge==='long'?'<span class="cr-rest-tag long">Long Rest</span>':'';
    let pips='<div class="cr-pip-row">';
    for(let p=0;p<f.maxUses;p++){
      pips+=`<div class="cr-pip c-gold ${p<usesLeft?'used':''}" onclick="useFeatResource(${i},${p})"></div>`;
    }
    pips+=`</div><div class="cr-sublabel">${usesLeft}/${f.maxUses} beschikbaar${rechargeStr?' &middot; '+rechargeStr:''}</div>`;
    grid.innerHTML+=`<div class="cr-item">
      <div class="cr-header"><div class="cr-name">${f.name||'Feat'}</div>${restTag}</div>
      ${pips}
    </div>`;
  });
}

function useFeatResource(featIdx, pipIdx){
  const feats=(state.features&&state.features.feat)||[];
  const usableFeats=feats.filter(f=>f.maxUses&&f.maxUses>0);
  const feat=usableFeats[featIdx];
  if(!feat) return;
  // Vind de werkelijke index in state.features.feat
  const realIdx=state.features.feat.findIndex(f=>f===feat);
  if(realIdx===-1) return;
  const f=state.features.feat[realIdx];
  if(f.uses===undefined) f.uses=f.maxUses;
  f.uses = pipIdx < f.uses ? pipIdx : pipIdx+1;
  saveData(); renderFeatResources(); renderFeatures();
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   FEATURES (generic, all species/class)
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
let currentFeatureEdit = null; // {type, index}

function renderFeatures(){
  const types=['class','subclass','species','feat','background'];

  // Subklasse card tonen/verbergen + badge updaten
  const subCard = document.getElementById('features-subclass-card');
  const subBadge = document.getElementById('subclass-name-badge');
  const sub = state.charSubclass || '';
  if(subCard){
    const hasSubFeatures = (state.features.subclass||[]).length > 0;
    subCard.style.display = (sub && hasSubFeatures) ? 'block' : 'none';
    if(subBadge) subBadge.textContent = sub;
  }
  types.forEach(type=>{
    const container=document.getElementById('features-'+type);
    const empty=document.getElementById('features-'+type+'-empty');
    if(!container) return;
    container.innerHTML='';
    const features=state.features[type]||[];
    if(features.length===0){
      if(empty) empty.style.display='block';
      return;
    }
    if(empty) empty.style.display='none';
    features.forEach((f,i)=>{
      const hasUses=f.maxUses&&f.maxUses>0;
      const usesLeft=hasUses?(f.uses!==undefined?f.uses:f.maxUses):null;
      let usesHTML='';
      if(hasUses){
        const pips=Array.from({length:f.maxUses},(_,idx)=>`<div style="width:14px;height:14px;border-radius:50%;border:2px solid var(--accent-gold);background:${idx<usesLeft?'var(--accent-gold)':'transparent'};cursor:pointer;display:inline-block;margin:0 2px;" onclick="useFeature('${type}',${i},${idx})"></div>`).join('');
        const rechargeStr={'long':'Long Rest','short':'Short Rest','dawn':'Dawn','none':''}[f.recharge||'long']||'';
        usesHTML=`<div style="display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap;">${pips}<span style="font-family:var(--font-display);font-size:0.6rem;color:var(--text-muted);">${usesLeft}/${f.maxUses} ${rechargeStr?'&middot; '+rechargeStr:''}</span></div>`;
      }
      container.innerHTML+=`
        <div class="feature-block">
          <div class="feature-name" style="display:flex;align-items:center;gap:8px;">
            <span>${f.name||'Naamloos'}</span>
            <button onclick="editFeature('${type}',${i})" style="font-family:var(--font-display);font-size:0.55rem;letter-spacing:0.06em;padding:2px 6px;border:1px solid var(--border);border-radius:3px;background:var(--surface2);cursor:pointer;color:var(--text-muted);">&#x270F;&#xFE0F;</button>
          </div>
          <div class="feature-desc">${(f.desc||'').replace(/\n/g,'<br>')}</div>
          ${usesHTML}
        </div>`;
    });
  });
}

function useFeature(type,idx,pipIdx){
  const f=state.features[type][idx];
  if(!f) return;
  if(f.uses===undefined) f.uses=f.maxUses;
  // Toggle: if clicking the last filled pip, reduce; else set to pipIdx+1
  if(pipIdx===f.uses-1) f.uses=Math.max(0,f.uses-1);
  else f.uses=pipIdx+1;
  renderFeatures(); saveData();
}

function addFeature(type){
  currentFeatureEdit={type, index:-1};
  document.getElementById('feature-modal-title').textContent='Nieuwe '+
    ({class:'Klasse Feature',species:'Species Trait',feat:'Feat',background:'Achtergrond Feature'}[type]);
  document.getElementById('feature-modal-name').value='';
  document.getElementById('feature-modal-desc').value='';
  document.getElementById('feature-modal-uses-check').checked=false;
  document.getElementById('feature-modal-uses-row').style.display='none';
  document.getElementById('feature-modal-max-uses').value=1;
  document.getElementById('feature-modal-delete').style.display='none';
  // Zoekbalk alleen tonen bij feats
  const searchRow=document.getElementById('feat-search-row');
  if(searchRow) searchRow.style.display=type==='feat'?'block':'none';
  const searchInput=document.getElementById('feat-search-input');
  if(searchInput) searchInput.value='';
  const searchResults=document.getElementById('feat-search-results');
  if(searchResults) searchResults.innerHTML='';
  document.getElementById('feature-modal').classList.add('open');
  setTimeout(()=>{
    const focusEl = type==='feat'
      ? document.getElementById('feat-search-input')
      : document.getElementById('feature-modal-name');
    if(focusEl) focusEl.focus();
  },100);
}

function renderFeatSearchResults(query){
  const container=document.getElementById('feat-search-results');
  if(!container) return;
  if(!query||query.length<1){ container.innerHTML=''; return; }
  const results=searchFeats(query).slice(0,8);
  if(!results.length){
    container.innerHTML='<div style="font-size:0.8rem;color:var(--text-muted);padding:6px 8px;">Geen feats gevonden.</div>';
    return;
  }
  container.innerHTML=results.map(f=>`
    <div onclick="fillFeatFromData(${JSON.stringify(f).replace(/"/g,'&quot;')})"
         style="padding:6px 10px;cursor:pointer;border-bottom:1px solid var(--border);font-family:var(--font-body);">
      <div style="display:flex;align-items:center;gap:6px;">
        <span style="font-family:var(--font-display);font-size:0.82rem;">${f.name}</span>
        ${f.origin?'<span style="font-size:0.6rem;font-family:var(--font-display);letter-spacing:0.06em;padding:1px 5px;border-radius:3px;background:var(--accent-gold);color:var(--bg);">ORIGIN</span>':''}
        ${f.maxUses>0?'<span style="font-size:0.6rem;color:var(--text-muted);">'+f.maxUses+'× '+f.recharge+'</span>':''}
      </div>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-top:2px;line-height:1.3;">${f.desc.slice(0,90)}${f.desc.length>90?'…':''}</div>
    </div>`).join('');
}

function fillFeatFromData(f){
  document.getElementById('feature-modal-name').value=f.name;
  document.getElementById('feature-modal-desc').value=f.desc;
  const hasUses=f.maxUses>0;
  document.getElementById('feature-modal-uses-check').checked=hasUses;
  document.getElementById('feature-modal-uses-row').style.display=hasUses?'block':'none';
  if(hasUses){
    document.getElementById('feature-modal-max-uses').value=f.maxUses;
    document.getElementById('feature-modal-recharge').value=f.recharge||'long';
  }
  // Verberg zoekresultaten
  const r=document.getElementById('feat-search-results');
  if(r) r.innerHTML='';
  const si=document.getElementById('feat-search-input');
  if(si) si.value=f.name;
}

function editFeature(type,idx){
  const f=state.features[type][idx];
  currentFeatureEdit={type,index:idx};
  document.getElementById('feature-modal-title').textContent='Feature Bewerken';
  document.getElementById('feature-modal-name').value=f.name||'';
  document.getElementById('feature-modal-desc').value=f.desc||'';
  const hasUses=!!(f.maxUses&&f.maxUses>0);
  document.getElementById('feature-modal-uses-check').checked=hasUses;
  document.getElementById('feature-modal-uses-row').style.display=hasUses?'block':'none';
  document.getElementById('feature-modal-max-uses').value=f.maxUses||1;
  document.getElementById('feature-modal-recharge').value=f.recharge||'long';
  document.getElementById('feature-modal-delete').style.display='inline-flex';
  // Zoekbalk verbergen bij bewerken
  const searchRow=document.getElementById('feat-search-row');
  if(searchRow) searchRow.style.display='none';
  document.getElementById('feature-modal').classList.add('open');
}

function saveFeatureModal(){
  if(!currentFeatureEdit) return;
  const {type,index}=currentFeatureEdit;
  const hasUses=document.getElementById('feature-modal-uses-check').checked;
  const feat={
    name: document.getElementById('feature-modal-name').value,
    desc: document.getElementById('feature-modal-desc').value,
    maxUses: hasUses?parseInt(document.getElementById('feature-modal-max-uses').value)||1:0,
    recharge: document.getElementById('feature-modal-recharge').value,
    uses: hasUses?parseInt(document.getElementById('feature-modal-max-uses').value)||1:undefined,
  };
  if(!state.features[type]) state.features[type]=[];
  if(index===-1) state.features[type].push(feat);
  else state.features[type][index]=feat;
  closeFeatureModal(); renderFeatures(); saveData();
  if(type==='feat'){
    // Check of Tough net is toegevoegd
    if(feat.name === 'Tough' && index === -1) applyToughBonus(true);
    updateFeatBonuses();
  }
}

function deleteCurrentFeature(){
  if(!currentFeatureEdit||currentFeatureEdit.index===-1) return;
  const {type,index}=currentFeatureEdit;
  const deletedFeat = state.features[type][index];
  state.features[type].splice(index,1);
  closeFeatureModal(); renderFeatures(); saveData();
  if(type==='feat'){
    // Check of Tough net is verwijderd
    if(deletedFeat && deletedFeat.name === 'Tough') applyToughBonus(false);
    updateFeatBonuses();
  }
}

function closeFeatureModal(){ document.getElementById('feature-modal').classList.remove('open'); currentFeatureEdit=null; }

document.getElementById('feature-modal-uses-check')?.addEventListener('change',function(){
  document.getElementById('feature-modal-uses-row').style.display=this.checked?'block':'none';
});

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   SPELLS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
let spellFilter='all';
let currentSpellEdit=null;

// 2024 PHB spell slot table by class type and level
// Full caster (Wizard, Cleric, Druid, Bard, Sorcerer)
const FULL_CASTER_SLOTS={
  1:{1:2}, 2:{1:3}, 3:{1:4,2:2}, 4:{1:4,2:3}, 5:{1:4,2:3,3:2},
  6:{1:4,2:3,3:3}, 7:{1:4,2:3,3:3,4:1}, 8:{1:4,2:3,3:3,4:2},
  9:{1:4,2:3,3:3,4:3,5:1}, 10:{1:4,2:3,3:3,4:3,5:2},
  11:{1:4,2:3,3:3,4:3,5:2,6:1}, 12:{1:4,2:3,3:3,4:3,5:2,6:1},
  13:{1:4,2:3,3:3,4:3,5:2,6:1,7:1}, 14:{1:4,2:3,3:3,4:3,5:2,6:1,7:1},
  15:{1:4,2:3,3:3,4:3,5:2,6:1,7:1,8:1}, 16:{1:4,2:3,3:3,4:3,5:2,6:1,7:1,8:1},
  17:{1:4,2:3,3:3,4:3,5:2,6:1,7:1,8:1,9:1}, 18:{1:4,2:3,3:3,4:3,5:3,6:1,7:1,8:1,9:1},
  19:{1:4,2:3,3:3,4:3,5:3,6:2,7:1,8:1,9:1}, 20:{1:4,2:3,3:3,4:3,5:3,6:2,7:2,8:1,9:1}
};

function updateSpellStats(){
  const ab=document.getElementById('spell-ability-select')?.value||'none';
  state.spellAbility=ab;
  const pb=getProfBonus();
  let dc='&mdash;', atk='&mdash;', abDisp='&mdash;';
  if(ab&&ab!=='none'){
    const mod=getMod(state.abilities[ab]);
    dc=8+pb+mod;
    atk=(pb+mod>=0?'+':'')+(pb+mod);
    abDisp=ab;
  }
  const dispAb=document.getElementById('spell-ability-disp'); if(dispAb) dispAb.innerHTML=abDisp;
  const dispDC=document.getElementById('spell-dc-disp'); if(dispDC) dispDC.innerHTML=dc;
  const dispAtk=document.getElementById('spell-atk-disp'); if(dispAtk) dispAtk.innerHTML=atk;
}

function renderSpellSlots(){
  const grid=document.getElementById('spell-slots-grid');
  if(!grid) return;
  grid.innerHTML='';
  for(let lvl=1;lvl<=9;lvl++){
    const slot=state.spellSlots[lvl];
    if(!slot) continue;
    const max=slot.max||0;
    const used=slot.used||0;
    let pips='';
    for(let i=0;i<max;i++){
      pips+=`<div class="spell-slot-pip${i<used?' spent':''}" onclick="toggleSpellSlot(${lvl},${i})" title="${i<used?'Herstellen':'Gebruiken'}"></div>`;
    }
    const extraBtns=`<button style="font-family:var(--font-display);font-size:0.6rem;padding:2px 6px;border:1px solid var(--border);border-radius:3px;cursor:pointer;background:var(--surface2);margin-left:4px;" onclick="changeSlotMax(${lvl},-1)">&#x2212;</button><button style="font-family:var(--font-display);font-size:0.6rem;padding:2px 6px;border:1px solid var(--border);border-radius:3px;cursor:pointer;background:var(--surface2);" onclick="changeSlotMax(${lvl},1)">+</button>`;
    grid.innerHTML+=`<div class="spell-level-row">
      <div class="spell-level-label">Lvl ${lvl}</div>
      <div class="spell-slot-pips" id="slots-lvl-${lvl}">${pips}</div>
      <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);margin-left:4px;">${max-used}/${max}</span>
      ${extraBtns}
    </div>`;
  }
  // Show add row
  grid.innerHTML+=`<div style="display:flex;gap:6px;margin-top:6px;align-items:center;font-family:var(--font-display);font-size:0.65rem;color:var(--text-muted);">Slots instellen: klik &plusmn; per niveau</div>`;
}

function changeSlotMax(lvl,delta){
  if(!state.spellSlots[lvl]) state.spellSlots[lvl]={max:0,used:0};
  const newMax=Math.max(0,Math.min(4,(state.spellSlots[lvl].max||0)+delta));
  state.spellSlots[lvl].max=newMax;
  if(state.spellSlots[lvl].used>newMax) state.spellSlots[lvl].used=newMax;
  renderSpellSlots(); saveData();
}

function toggleSpellSlot(lvl,idx){
  if(!state.spellSlots[lvl]) return;
  const used=state.spellSlots[lvl].used||0;
  if(idx<used) state.spellSlots[lvl].used=idx; // restore
  else state.spellSlots[lvl].used=idx+1; // spend
  renderSpellSlots(); saveData();
  if(state.watKanOpen) renderWatKanIkDoen();
}

function refillSpellSlots(){
  for(let lvl=1;lvl<=9;lvl++){ if(state.spellSlots[lvl]) state.spellSlots[lvl].used=0; }
  renderSpellSlots(); saveData();
  if(state.watKanOpen) renderWatKanIkDoen();
}

function setSpellFilter(filter,btn){
  spellFilter=filter;
  document.querySelectorAll('.spell-filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderSpells();
}

// Set bijhouden welke spells uitgeklapt zijn
const expandedSpells = new Set();

function renderSpells(){
  const list=document.getElementById('spells-list');
  if(!list) return;

  let spells=[...state.spells];
  if(spellFilter==='cantrip') spells=spells.filter(s=>s.level===0);
  else if(spellFilter==='prepared') spells=spells.filter(s=>s.prepared);
  else if(spellFilter==='concentration') spells=spells.filter(s=>s.concentration);
  else if(spellFilter==='no-conc') spells=spells.filter(s=>!s.concentration);
  else if(spellFilter==='ritual') spells=spells.filter(s=>s.ritual);
  else if(spellFilter==='action') spells=spells.filter(s=>{const ct=(s.castTime||'').toLowerCase();return ct.includes('action')&&!ct.includes('bonus')&&!ct.includes('reaction');});
  else if(spellFilter==='bonus') spells=spells.filter(s=>(s.castTime||'').toLowerCase().includes('bonus'));
  else if(spellFilter==='reaction') spells=spells.filter(s=>(s.castTime||'').toLowerCase().includes('reaction'));

  // Group by level
  const byLevel={};
  spells.forEach(s=>{
    const lvl=s.level||0;
    if(!byLevel[lvl]) byLevel[lvl]=[];
    byLevel[lvl].push(s);
  });

  list.innerHTML='';
  if(spells.length===0){
    list.innerHTML='<div style="text-align:center;padding:20px;font-family:var(--font-body);font-size:0.9rem;color:var(--text-muted);font-style:italic;">Geen spreuken gevonden. Klik &ldquo;+ Spreuk&rdquo;.</div>';
    return;
  }

  const levels=Object.keys(byLevel).map(Number).sort((a,b)=>a-b);
  levels.forEach(lvl=>{
    const lvlLabel=lvl===0?'Cantrips':`${lvl}e Niveau`;
    list.innerHTML+=`<div style="font-family:var(--font-display);font-size:0.65rem;letter-spacing:0.15em;color:var(--text-muted);text-transform:uppercase;padding:8px 0 4px;border-bottom:1px solid var(--border);margin-bottom:4px;">${lvlLabel}</div>`;
    byLevel[lvl].forEach(s=>{
      const globalIdx=state.spells.indexOf(s);
      const concActive=s.concentration&&state.concentrating&&state.concentrationSpell===s.name;
      const comps=[(s.compV?'V':''), (s.compS?'S':''), (s.compM?'M':'')].filter(Boolean).join(', ');
      const isExpanded=expandedSpells.has(globalIdx);
      const hasMeta=s.castTime||s.range||s.duration||comps;
      const hasDesc=s.desc&&s.desc.trim();

      list.innerHTML+=`
        <div class="spell-row${s.prepared?' prepared':''}${s.concentration?' concentration':''}" data-idx="${globalIdx}">
          <div class="spell-prepared-dot${s.prepared?' prepared':''}" onclick="toggleSpellPrepared(${globalIdx})" title="${s.prepared?'Unprepare':'Prepare'}"></div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
              <span style="font-family:var(--font-display);font-size:0.82rem;font-weight:600;cursor:pointer;" onclick="toggleSpellExpand(${globalIdx})">${s.name||'Naamloos'}</span>
              ${s.concentration?`<span class="spell-badge conc${concActive?' active':''}" onclick="castConcentration(${globalIdx})" title="Concentratie">C</span>`:''}
              ${s.ritual?`<span class="spell-badge ritual" title="Ritueel">R</span>`:''}
              ${s.school?`<span style="font-family:var(--font-display);font-size:0.55rem;color:var(--text-muted);letter-spacing:0.05em;">${s.school}</span>`:''}
              ${hasDesc||hasMeta?`<span class="spell-expand-arrow" onclick="toggleSpellExpand(${globalIdx})" style="font-size:0.55rem;color:var(--text-muted);cursor:pointer;margin-left:2px;">${isExpanded?'&#x25B2;':'&#x25BC;'}</span>`:''}
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted);margin-top:2px;">
              ${s.castTime?s.castTime+' &middot; ':''}${s.range?s.range+' &middot; ':''}${s.duration||''}${comps?' &middot; '+comps:''}
            </div>
          </div>
          <button onclick="editSpell(${globalIdx})" title="Bewerken" style="background:none;border:1px solid var(--border);border-radius:3px;padding:2px 6px;font-size:0.65rem;cursor:pointer;color:var(--text-muted);flex-shrink:0;">&#x270F;&#xFE0F;</button>
          ${lvl>0?`<div class="spell-cast-wrap" style="position:relative;display:inline-flex;flex-shrink:0;"><button class="spell-cast-btn" onclick="castSpell(${globalIdx})" title="Cast op laagste beschikbare slot">Cast</button><button class="spell-cast-arrow" onclick="openUpcastMenu(event,${globalIdx})" title="Kies slot niveau">&#x25BE;</button></div>`:``}
        </div>
        <div class="spell-expand-body" style="display:${isExpanded?'block':'none'};background:var(--surface2);border:1px solid var(--border);border-top:none;border-radius:0 0 4px 4px;padding:8px 12px;margin-bottom:4px;">
          ${hasMeta?`<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:6px;">
            ${s.castTime?`<span style="font-family:var(--font-display);font-size:0.65rem;"><span style="color:var(--text-muted);">CAST TIME</span> ${s.castTime}</span>`:''}
            ${s.range?`<span style="font-family:var(--font-display);font-size:0.65rem;"><span style="color:var(--text-muted);">RANGE</span> ${s.range}</span>`:''}
            ${s.duration?`<span style="font-family:var(--font-display);font-size:0.65rem;"><span style="color:var(--text-muted);">DURATION</span> ${s.duration}</span>`:''}
            ${comps?`<span style="font-family:var(--font-display);font-size:0.65rem;"><span style="color:var(--text-muted);">COMP</span> ${comps}${s.compMDesc?` <span style="color:var(--text-muted);font-size:0.6rem;">(${s.compMDesc})</span>`:''}</span>`:''}
          </div>`:''}
          ${hasDesc?`<div style="font-family:var(--font-body);font-size:0.82rem;line-height:1.5;color:var(--text);">${s.desc.replace(/\n/g,'<br>')}</div>`:`<div style="font-family:var(--font-body);font-size:0.82rem;color:var(--text-muted);font-style:italic;">Geen beschrijving.</div>`}
        </div>`;
    });
  });

  // Update cantrips known display
  const cantripCount=state.spells.filter(s=>s.level===0).length;
  const cantripDisp=document.getElementById('cantrips-known-disp');
  if(cantripDisp) cantripDisp.textContent=cantripCount;
}

function toggleSpellExpand(idx){
  if(expandedSpells.has(idx)) expandedSpells.delete(idx);
  else expandedSpells.add(idx);
  // Alleen het bewuste spell-item in/uitklappen zonder volledige re-render
  const row = document.querySelector(`.spell-row[data-idx="${idx}"]`);
  if(!row) return;
  const body = row.nextElementSibling;
  if(!body || !body.classList.contains('spell-expand-body')) return;
  const isOpen = expandedSpells.has(idx);
  body.style.display = isOpen ? 'block' : 'none';
  const arrow = row.querySelector('.spell-expand-arrow');
  if(arrow) arrow.innerHTML = isOpen ? '&#x25B2;' : '&#x25BC;';
}

function castSpell(idx){
  const s=state.spells[idx];
  if(!s||s.level===0) return;
  // Find lowest available slot >= spell level
  for(let lvl=s.level;lvl<=9;lvl++){
    const slot=state.spellSlots[lvl];
    if(slot&&slot.max>0&&slot.used<slot.max){
      slot.used++;
      renderSpellSlots();
      toast(`&#x2728; ${s.name||'Spreuk'} gecast met lvl ${lvl} slot!${lvl > s.level ? ` <span style="opacity:0.7">(upcast)</span>` : ''}`);
      if(s.concentration){ castConcentration(idx); }
      saveData();
      return;
    }
  }
  toast('&#x26A0;&#xFE0F; Geen spell slots beschikbaar!');
}

function openUpcastMenu(event, idx){
  event.stopPropagation();
  // Remove any existing menu
  document.querySelectorAll('.upcast-menu').forEach(m => m.remove());
  const s = state.spells[idx];
  if(!s || s.level === 0) return;
  // Build list of available slots >= spell level
  const options = [];
  for(let lvl = s.level; lvl <= 9; lvl++){
    const slot = state.spellSlots[lvl];
    if(slot && slot.max > 0){
      const remaining = slot.max - slot.used;
      options.push({ lvl, remaining });
    }
  }
  if(options.length === 0){ toast('&#x26A0;&#xFE0F; Geen spell slots beschikbaar!'); return; }
  const menu = document.createElement('div');
  menu.className = 'upcast-menu';
  options.forEach(({ lvl, remaining }) => {
    const btn = document.createElement('button');
    btn.className = 'upcast-option' + (remaining === 0 ? ' upcast-empty' : '');
    btn.innerHTML = `<span>Niveau ${lvl}</span><span class="upcast-pips">${remaining}/${state.spellSlots[lvl].max}</span>`;
    btn.disabled = remaining === 0;
    btn.onclick = (e) => { e.stopPropagation(); castSpellAt(idx, lvl); menu.remove(); };
    menu.appendChild(btn);
  });
  // Position below the arrow button
  const rect = event.target.getBoundingClientRect();
  menu.style.top = (rect.bottom + window.scrollY + 4) + 'px';
  menu.style.left = (rect.right + window.scrollX - 140) + 'px';
  document.body.appendChild(menu);
  // Close on outside click
  setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 0);
}

function castSpellAt(idx, slotLevel){
  const s = state.spells[idx];
  if(!s) return;
  const slot = state.spellSlots[slotLevel];
  if(!slot || slot.used >= slot.max){ toast('&#x26A0;&#xFE0F; Geen slot beschikbaar op niveau ' + slotLevel + '!'); return; }
  slot.used++;
  renderSpellSlots();
  const upcast = slotLevel > s.level ? ` <span style="opacity:0.7">(upcast lvl ${slotLevel})</span>` : '';
  toast(`&#x2728; ${s.name||'Spreuk'} gecast met lvl ${slotLevel} slot!${upcast}`);
  if(s.concentration){ castConcentration(idx); }
  saveData();
}

function castConcentration(idx){
  const s=state.spells[idx];
  if(!s) return;
  if(state.concentrating&&state.concentrationSpell===s.name){
    state.concentrating=false; state.concentrationSpell='';
    updateConcentrationDisplay();
    toast('Concentratie verbroken.');
  } else {
    state.concentrating=true; state.concentrationSpell=s.name;
    updateConcentrationDisplay();
    toast(`&#x1F300; Concentratie: ${s.name}`);
  }
  saveData(); renderSpells();
}

function toggleConcentration(){
  if(state.concentrating){
    state.concentrating=false; state.concentrationSpell='';
    updateConcentrationDisplay(); saveData(); renderSpells();
    toast('Concentratie verbroken.');
  }
}

function updateConcentrationDisplay(){
  const el=document.getElementById('concentration-tracker');
  if(!el) return;
  if(state.concentrating&&state.concentrationSpell){
    el.innerHTML='&#x1F300; '+state.concentrationSpell;
    el.style.background='rgba(196,154,42,0.15)';
    el.style.color='var(--accent-gold)';
  } else {
    el.textContent='VRIJ';
    el.style.background='var(--surface2)';
    el.style.color='var(--text-muted)';
  }
  // Highlight "Vrij" filter button when concentrating
  document.querySelectorAll('.spell-filter-btn').forEach(btn=>{
    if(btn.textContent.trim()==='Vrij'){
      if(state.concentrating) btn.classList.add('conc-hint');
      else btn.classList.remove('conc-hint');
    }
  });
}

function toggleSpellPrepared(idx){
  if(!state.spells[idx]) return;
  state.spells[idx].prepared=!state.spells[idx].prepared;
  renderSpells(); saveData();
}

function addSpell(){
  currentSpellEdit=-1;
  clearSpellModal();
  document.getElementById('spell-modal-delete').style.display='none';
  document.getElementById('spell-modal').classList.add('open');
  // Toon direct klasse-spells als browse-modus (klassefilter staat standaard aan)
  setTimeout(()=>{
    renderSpellSearchResults('');
    document.getElementById('spell-search-input').focus();
  },100);
}

// â”€â”€â”€ Spell zoeken vanuit JSON-database â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderSpellSearchResults(query){
  const container = document.getElementById('spell-search-results');
  if(!container) return;
  if(typeof searchSpells !== 'function' || !SPELLS_DATA.length){
    container.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);padding:4px;">Geen spellenlijst geladen.</div>';
    return;
  }
  const cls = state.charClass;
  const classFilterOn = document.getElementById('spell-class-filter')?.checked && cls;

  // Update label text
  const labelText = document.getElementById('spell-class-filter-text');
  if(labelText) labelText.textContent = cls ? cls : 'Mijn klasse';
  const labelWrap = document.getElementById('spell-class-filter-label');
  if(labelWrap) labelWrap.style.display = cls ? 'flex' : 'none';

  // Als klassefilter aan en geen query: toon alle klasse-spells (browse modus)
  let results;
  if(classFilterOn && (!query || query.length < 2)){
    results = SPELLS_DATA.filter(s => s.classes && s.classes.includes(cls));
  } else if(!query || query.length < 2){
    container.innerHTML = '';
    return;
  } else {
    results = searchSpells(query);
    if(classFilterOn) results = results.filter(s => s.classes && s.classes.includes(cls));
  }

  // Sorteer: klasse-spells eerst, dan op level, dan op naam
  results.sort((a,b)=>{
    const aHas = a.classes?.includes(cls) ? 0 : 1;
    const bHas = b.classes?.includes(cls) ? 0 : 1;
    if(aHas !== bHas) return aHas - bHas;
    if(a.level !== b.level) return a.level - b.level;
    return a.name.localeCompare(b.name);
  });

  const maxResults = classFilterOn ? 20 : 8;
  const totalCount = results.length;
  results = results.slice(0, maxResults);

  if(!results.length){
    container.innerHTML = '<div style="font-size:0.8rem;color:var(--text-muted);padding:8px;">Geen spells gevonden.</div>';
    return;
  }

  let html = '';
  if(totalCount > maxResults){
    html += '<div style="font-size:0.65rem;color:var(--text-muted);padding:4px 8px;border-bottom:1px solid var(--border);">' + totalCount + ' resultaten &mdash; typ meer om te verfijnen</div>';
  }
  html += results.map(s=>{
    const lvlLabel = s.level===0 ? 'Cantrip' : 'Lvl '+s.level;
    const isClassSpell = s.classes?.includes(cls);
    return `
    <div onclick="fillSpellFromData(${JSON.stringify(s).replace(/"/g,'&quot;')})"
         style="padding:6px 8px;cursor:pointer;border-bottom:1px solid var(--border);font-family:var(--font-body);">
      <span style="font-family:var(--font-display);font-size:0.82rem;">${s.name}</span>
      <span style="font-size:0.75rem;color:var(--text-muted);margin-left:8px;">${lvlLabel} &middot; ${s.school}</span>
      ${isClassSpell?'<span style="font-size:0.65rem;color:var(--accent-purple);margin-left:4px;">&#x2713; '+cls+'</span>':''}
    </div>`;
  }).join('');
  container.innerHTML = html;
}

function fillSpellFromData(s){
  document.getElementById('spell-modal-name').value = s.name;
  document.getElementById('spell-modal-level').value = s.level;
  document.getElementById('spell-modal-school').value = s.school || 'Evocation';
  document.getElementById('spell-modal-cast-time').value = s.castTime || '';
  document.getElementById('spell-modal-range').value = s.range || '';
  document.getElementById('spell-modal-duration').value = s.duration || '';
  document.getElementById('spell-modal-comp-v').checked = !!s.compV;
  document.getElementById('spell-modal-comp-s').checked = !!s.compS;
  document.getElementById('spell-modal-comp-m').checked = !!s.compM;
  document.getElementById('spell-modal-comp-m-desc').value = s.compMDesc || '';
  document.getElementById('spell-modal-conc').checked = !!s.concentration;
  document.getElementById('spell-modal-ritual').checked = !!s.ritual;
  document.getElementById('spell-modal-desc').value = s.desc || '';
  // Verberg zoekresultaten na invullen
  const r = document.getElementById('spell-search-results');
  if(r) r.innerHTML = '';
  const si = document.getElementById('spell-search-input');
  if(si) si.value = s.name;
}

function editSpell(idx){
  const s=state.spells[idx];
  if(!s) return;
  currentSpellEdit=idx;
  document.getElementById('spell-modal-name').value=s.name||'';
  document.getElementById('spell-modal-level').value=s.level||0;
  document.getElementById('spell-modal-school').value=s.school||'Evocation';
  document.getElementById('spell-modal-cast-time').value=s.castTime||'';
  document.getElementById('spell-modal-range').value=s.range||'';
  document.getElementById('spell-modal-duration').value=s.duration||'';
  document.getElementById('spell-modal-comp-v').checked=!!s.compV;
  document.getElementById('spell-modal-comp-s').checked=!!s.compS;
  document.getElementById('spell-modal-comp-m').checked=!!s.compM;
  document.getElementById('spell-modal-comp-m-desc').value=s.compMDesc||'';
  document.getElementById('spell-modal-conc').checked=!!s.concentration;
  document.getElementById('spell-modal-ritual').checked=!!s.ritual;
  document.getElementById('spell-modal-desc').value=s.desc||'';
  document.getElementById('spell-modal-delete').style.display='inline-flex';
  document.getElementById('spell-modal').classList.add('open');
}

function clearSpellModal(){
  ['name','cast-time','range','duration','comp-m-desc','desc'].forEach(f=>document.getElementById('spell-modal-'+f).value='');
  document.getElementById('spell-modal-level').value=0;
  document.getElementById('spell-modal-school').value='Evocation';
  ['comp-v','comp-s','comp-m','conc','ritual'].forEach(f=>document.getElementById('spell-modal-'+f).checked=false);
}

function saveSpellModal(){
  const spell={
    name: document.getElementById('spell-modal-name').value,
    level: parseInt(document.getElementById('spell-modal-level').value),
    school: document.getElementById('spell-modal-school').value,
    castTime: document.getElementById('spell-modal-cast-time').value,
    range: document.getElementById('spell-modal-range').value,
    duration: document.getElementById('spell-modal-duration').value,
    compV: document.getElementById('spell-modal-comp-v').checked,
    compS: document.getElementById('spell-modal-comp-s').checked,
    compM: document.getElementById('spell-modal-comp-m').checked,
    compMDesc: document.getElementById('spell-modal-comp-m-desc').value,
    concentration: document.getElementById('spell-modal-conc').checked,
    ritual: document.getElementById('spell-modal-ritual').checked,
    desc: document.getElementById('spell-modal-desc').value,
    prepared: currentSpellEdit>=0?state.spells[currentSpellEdit].prepared:false,
  };
  if(currentSpellEdit===-1) state.spells.push(spell);
  else state.spells[currentSpellEdit]=spell;
  closeSpellModal();
  // Reset filter naar 'Alles' zodat de net toegevoegde spell zichtbaar is
  spellFilter='all';
  document.querySelectorAll('.spell-filter-btn').forEach(b=>b.classList.remove('active'));
  const allBtn=document.querySelector('.spell-filter-btn');
  if(allBtn) allBtn.classList.add('active');
  renderSpells(); saveData();
}

function deleteCurrentSpell(){
  if(currentSpellEdit>=0){ state.spells.splice(currentSpellEdit,1); }
  closeSpellModal(); renderSpells(); saveData();
}

function closeSpellModal(){ document.getElementById('spell-modal').classList.remove('open'); currentSpellEdit=null; }

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   INVENTORY
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â

// ════════════════════════════════════════════════════════════════════════════
//   PACKS
// ════════════════════════════════════════════════════════════════════════════
function renderPacks(){
  const el = document.getElementById('packs-list');
  if(!el) return;
  if(!state.packs) state.packs = [];

  if(state.packs.length === 0){
    el.innerHTML = '<div class="packs-empty">Geen packs &mdash; voeg er &eacute;&eacute;n toe via de knop.</div>';
    return;
  }

  el.innerHTML = state.packs.map((pack, i) => {
    const contents = (typeof PACK_CONTENTS !== 'undefined' && PACK_CONTENTS[pack.name]) ? PACK_CONTENTS[pack.name] : [];
    const chips = contents.map(item => `<span class="pack-chip">${item}</span>`).join('');
    return `<div class="pack-card">
      <div class="pack-header" onclick="togglePack(${i})">
        <span class="pack-toggle${pack.expanded?' open':''}">&#x25B6;</span>
        <span class="pack-name">${pack.name}</span>
        <span class="pack-count">${contents.length} items</span>
        <button class="pack-remove-btn" onclick="removePack(event,${i})" title="Pack verwijderen">&#x2715;</button>
      </div>
      <div class="pack-body${pack.expanded?' open':''}">
        <div class="pack-chips">${chips}</div>
        <div class="pack-footer">
          <span class="pack-footer-hint">Uitpakken voegt alle items toe aan je inventory.</span>
          <button class="btn btn-success" style="font-size:0.65rem;padding:5px 12px;flex-shrink:0;" onclick="unpackPack(${i})">&#x1F4E4; Uitpakken</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function togglePack(i){
  if(!state.packs[i]) return;
  state.packs[i].expanded = !state.packs[i].expanded;
  renderPacks();
  saveData();
}

function removePack(event, i){
  event.stopPropagation();
  const name = state.packs[i]?.name || 'Pack';
  state.packs.splice(i, 1);
  renderPacks();
  saveData();
  toast('&#x1F4E6; ' + name + ' verwijderd');
}

function unpackPack(i){
  const pack = state.packs[i];
  if(!pack) return;
  const contents = (typeof PACK_CONTENTS !== 'undefined' && PACK_CONTENTS[pack.name]) ? PACK_CONTENTS[pack.name] : [];
  contents.forEach(itemName => {
    const existing = state.inventory.find(it => it.name.trim().toLowerCase() === itemName.toLowerCase());
    if(existing){
      existing.qty = (existing.qty||0) + 1;
    } else {
      state.inventory.push({ name: itemName, qty: 1, isAmmo: false, ammoMax: 20, ammoModifier: '', isPotion: false, healingDice: '2d4+2' });
    }
  });
  state.packs.splice(i, 1);
  renderPacks();
  renderInventory();
  renderAmmoTrackers();
  saveData();
  toast('&#x2705; ' + pack.name + ' uitgepakt (' + contents.length + ' items toegevoegd)');
}

function openPackModal(){
  if(!state.packs) state.packs = [];
  const packData = (typeof PACK_CONTENTS !== 'undefined') ? PACK_CONTENTS : {};
  const optionsEl = document.getElementById('pack-modal-options');
  if(!optionsEl) return;
  optionsEl.innerHTML = Object.keys(packData).map(name => {
    const already = state.packs.some(p => p.name === name);
    const count = packData[name].length;
    return `<div class="pack-modal-option${already?' already-added':''}" ${already?'':"onclick=\"addPackFromModal('" + name + "')\""} >
      <span class="pack-modal-option-name">${name}</span>
      <span class="pack-modal-option-count">${count} items${already?' &check;':''}</span>
    </div>`;
  }).join('');
  const backdrop = document.getElementById('pack-modal-backdrop');
  if(backdrop){ backdrop.style.display='flex'; backdrop.style.alignItems='center'; backdrop.style.justifyContent='center'; }
}

function closePackModal(e){
  if(e && e.target !== document.getElementById('pack-modal-backdrop')) return;
  const backdrop = document.getElementById('pack-modal-backdrop');
  if(backdrop) backdrop.style.display='none';
}

function addPackFromModal(name){
  if(!state.packs) state.packs = [];
  if(state.packs.some(p => p.name === name)) return;
  state.packs.push({ name, expanded: false });
  renderPacks();
  saveData();
  const backdrop = document.getElementById('pack-modal-backdrop');
  if(backdrop) backdrop.style.display='none';
  toast('[Pack] ' + name + ' toegevoegd');
}

function renderInventory(){
  const list=document.getElementById('inventory-list');
  if(!list) return;
  list.innerHTML='';
  state.inventory.forEach((item,i)=>{
    const div=document.createElement('div');
    div.className='inventory-item';
    const ammoCheckbox=`<label title="${item.isAmmo?'Dit item is ammo en verschijnt in Combat':'Markeer als ammo voor Combat tracking'}" style="display:flex;align-items:center;gap:3px;cursor:pointer;flex-shrink:0;"><input type="checkbox" ${item.isAmmo?'checked':''} onchange="toggleItemAmmo(${i})" style="cursor:pointer;"><span style="font-family:var(--font-display);font-size:0.6rem;color:var(--text-muted);">Ammo</span></label>`;
    const ammoEditBtn=item.isAmmo?`<button class="btn" onclick="openAmmoEditor(${i})" style="font-size:0.6rem;padding:2px 6px;" title="Bewerk ammo modifier">&#x270F;&#xFE0F;</button>`:'';
    const potionCheckbox=`<label title="Markeer als drankje voor quick-use healing" style="display:flex;align-items:center;gap:3px;cursor:pointer;flex-shrink:0;"><input type="checkbox" ${item.isPotion?'checked':''} onchange="toggleItemPotion(${i})" style="cursor:pointer;"><span style="font-family:var(--font-display);font-size:0.6rem;color:var(--text-muted);">&#x1F9EA;</span></label>`;
    const potionControls=item.isPotion?`<input value="${item.healingDice||'2d4+2'}" placeholder="2d4+2" title="Healing dobbelstenen (bijv. 2d4+2)" style="width:72px;font-family:var(--font-mono);font-size:0.75rem;" oninput="state.inventory[${i}].healingDice=this.value;saveData()"><button class="btn" onclick="usePotion(${i})" style="font-size:0.75rem;padding:3px 8px;border-color:#2a6b3a;color:#2a6b3a;flex-shrink:0;" title="Gebruik drankje: rolt healing en past HP aan">&#x1F9EA; Drink</button>`:'';
    const descBtn=item.desc?`<button class="btn inv-desc-btn" onclick="toggleInvDesc(${i})" title="Bekijk beschrijving" data-open="${item._descOpen?'true':'false'}">&#x2139;&#xFE0F;</button>`:'';
    const descRow=item.desc&&item._descOpen?`<div class="inv-item-desc">${item.desc}</div>`:'';
    div.innerHTML=`<input value="${item.name||''}" placeholder="Item naam..." oninput="state.inventory[${i}].name=this.value;saveData()"><input type="number" class="inventory-qty" value="${item.qty||1}" min="0" oninput="const v=parseInt(this.value)||0;state.inventory[${i}].qty=v;if(state.inventory[${i}].isAmmo&&v>=(state.inventory[${i}].ammoMax||0)){state.inventory[${i}].ammoMax=v;renderAmmoTrackers();}saveData()">${ammoCheckbox}${ammoEditBtn}${potionCheckbox}${potionControls}${descBtn}<button class="remove-btn" onclick="removeInventoryItem(${i})">&#x2715;</button>${descRow}`;
    list.appendChild(div);
  });
}

function toggleInvDesc(i){
  const item=state.inventory[i];
  if(!item) return;
  item._descOpen=!item._descOpen;
  renderInventory();
}

function addInventoryItem(){ state.inventory.push({name:'',qty:1,isAmmo:false,ammoMax:20,ammoModifier:'',isPotion:false,healingDice:'2d4+2'}); renderInventory(); saveData(); setTimeout(()=>{ const inputs=document.querySelectorAll('#inventory-list .inventory-item input'); if(inputs.length) inputs[inputs.length-3].focus(); },50); }
function removeInventoryItem(i){ state.inventory.splice(i,1); renderInventory(); renderAmmoTrackers(); saveData(); }
function toggleItemPotion(i){ const item=state.inventory[i]; if(!item) return; item.isPotion=!item.isPotion; if(item.isPotion&&!item.healingDice) item.healingDice='2d4+2'; renderInventory(); saveData(); }

// ════════════════════════════════════════════════════════════════════════════
//   INVENTORY ITEM ZOEKBALK
// ════════════════════════════════════════════════════════════════════════════
function renderInventorySearch(){
  const q = (document.getElementById('inv-search-input')?.value || '').toLowerCase().trim();
  const catFilter = document.getElementById('inv-cat-filter')?.value || '';
  const resultsEl = document.getElementById('inv-search-results');
  if(!resultsEl) return;

  if(!q && !catFilter){ resultsEl.innerHTML=''; resultsEl.style.display='none'; return; }

  const db = (typeof ITEMS_DATABASE !== 'undefined') ? ITEMS_DATABASE : [];
  const matches = db.filter(item => {
    const matchesQ = !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.notes||'').toLowerCase().includes(q) ||
      (item.desc||'').toLowerCase().includes(q);
    const matchesCat = !catFilter || item.category === catFilter;
    return matchesQ && matchesCat;
  }).slice(0, 50);

  if(!matches.length){
    resultsEl.innerHTML='<div style="padding:8px 12px;color:var(--text-muted);font-size:0.8rem;">Geen items gevonden</div>';
    resultsEl.style.display='block';
    return;
  }

  resultsEl.innerHTML = matches.map((item, idx) => {
    const p = item.cost || 0;
    const costStr = p === 0 ? 'gratis' : p >= 1 ? p + ' gp' : p >= 0.1 ? Math.round(p*10) + ' sp' : Math.round(p*100) + ' cp';
    const weightStr = item.weight > 0 ? item.weight + ' lb' : '—';
    const safeData = encodeURIComponent(JSON.stringify(item));
    const descBlock = item.desc
      ? `<div style="margin-top:5px;" onclick="event.stopPropagation()">
           <button class="inv-desc-btn" style="width:auto;padding:2px 8px;font-size:0.68rem;height:auto;"
                   onclick="const el=this.nextElementSibling;const open=el.style.display!=='block';el.style.display=open?'block':'none';this.dataset.open=String(open)">
             &#x2139;&#xFE0F; Beschrijving
           </button>
           <div class="inv-item-desc" style="display:none;">${item.desc}</div>
         </div>`
      : '';
    return `<div class="inv-result-row" onclick="addItemFromSearch(decodeURIComponent('${safeData}'))">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
        <span style="font-weight:600;font-size:0.85rem;">${item.name}</span>
        <span style="font-size:0.7rem;color:var(--text-muted);white-space:nowrap;flex-shrink:0;">${costStr} &bull; ${weightStr}</span>
      </div>
      <div style="font-size:0.7rem;color:var(--accent-gold,#c49a2a);font-family:var(--font-display);letter-spacing:0.05em;margin-top:1px;">${item.category}</div>
      ${item.notes ? `<div style="font-size:0.71rem;color:var(--text-muted);margin-top:1px;">${item.notes}</div>` : ''}
      ${descBlock}
    </div>`;
  }).join('');
  resultsEl.style.display='block';
}

function addItemFromSearch(encodedData){
  let itemData;
  try { itemData = JSON.parse(encodedData); } catch(e){ return; }

  const name = itemData.name;
  let qty = 1;
  let isAmmo = false;
  let ammoMax = 20;
  let isPotion = false;
  let healingDice = '2d4+2';

  if(itemData.category === 'Ammunition'){
    isAmmo = true;
    const m = name.match(/\((\d+)\)/);
    if(m){ qty = parseInt(m[1]); ammoMax = qty; }
  }

  if(name === 'Potion of Healing' || itemData.category === 'Medisch & Consumables' && name.toLowerCase().includes('potion')){
    isPotion = true;
    if(name.includes('Greater'))       healingDice = '4d4+4';
    else if(name.includes('Superior')) healingDice = '8d4+8';
    else if(name.includes('Supreme'))  healingDice = '10d4+20';
    else                               healingDice = '2d4+2';
  }

  // Duplicaat: qty ophogen
  const existing = state.inventory.find(it => it.name.trim().toLowerCase() === name.toLowerCase());
  if(existing){
    existing.qty = (existing.qty||0) + qty;
    renderInventory();
    if(isAmmo) renderAmmoTrackers();
    saveData();
    toast('&#x2795; ' + name + ' (qty +' + qty + ')');
  } else {
    state.inventory.push({ name, qty, isAmmo, ammoMax, ammoModifier:'', isPotion, healingDice, desc: itemData.desc || '' });
    renderInventory();
    if(isAmmo) renderAmmoTrackers();
    saveData();
    toast('&#x2705; ' + name + ' toegevoegd');
  }

  // Sluit resultaten, laat input leeg voor snel doorzoeken
  const results = document.getElementById('inv-search-results');
  if(results){ results.style.display='none'; results.innerHTML=''; }
  const input = document.getElementById('inv-search-input');
  if(input){ input.value=''; input.focus(); }
}

function clearInventorySearch(){
  const input = document.getElementById('inv-search-input');
  const results = document.getElementById('inv-search-results');
  if(input) input.value='';
  if(results){ results.style.display='none'; results.innerHTML=''; }
  const cat = document.getElementById('inv-cat-filter');
  if(cat) cat.value='';
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   DROPDOWNS (Class/Species/Background)
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function populateDropdowns(){
  // Gebruik config-gefilterde lijsten (loader.js), met fallback naar hardcoded
  const classes     = (typeof getEnabledClasses     === 'function') ? getEnabledClasses()     : CLASSES_2024;
  const species     = (typeof getEnabledSpecies     === 'function') ? getEnabledSpecies()     : SPECIES_2024;
  const backgrounds = (typeof getEnabledBackgrounds === 'function') ? getEnabledBackgrounds() : BACKGROUNDS_2024;

  const clsSel = document.getElementById('char-class');
  if(clsSel){ clsSel.innerHTML='<option value="">&mdash; Kies klasse &mdash;</option>'; classes.forEach(c=>{ const o=document.createElement('option'); o.value=c; o.textContent=c; clsSel.appendChild(o); }); if(state.charClass) clsSel.value=state.charClass; }
  const spSel = document.getElementById('char-species');
  if(spSel){ spSel.innerHTML='<option value="">&mdash; Kies species &mdash;</option>'; species.forEach(s=>{ const o=document.createElement('option'); o.value=s; o.textContent=s; spSel.appendChild(o); }); if(state.charSpecies) spSel.value=state.charSpecies; }
  const bgSel = document.getElementById('char-background');
  if(bgSel){ bgSel.innerHTML='<option value="">&mdash; Kies achtergrond &mdash;</option>'; backgrounds.forEach(b=>{ const o=document.createElement('option'); o.value=b; o.textContent=b; bgSel.appendChild(o); }); if(state.charBackground) bgSel.value=state.charBackground; }
}

function updateSubclassOptions(){
  const cls=document.getElementById('char-class')?.value;
  const subSel=document.getElementById('char-subclass');
  if(!subSel) return;
  subSel.innerHTML='<option value="">&mdash; Kies subklasse &mdash;</option>';
  // Gebruik classes.json als beschikbaar, anders hardcoded fallback
  const clsData = (typeof getClassData === 'function') ? getClassData(cls) : null;
  const subs = clsData?.subclasses || SUBCLASSES_2024[cls] || [];
  subs.forEach(sub=>{ const o=document.createElement('option'); o.value=sub; o.textContent=sub; subSel.appendChild(o); });
  subSel.value=state.charSubclass||'';
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   SPECIES AUTO-POPULATE
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function autoPopulateSpeciesFeatures(species, skipConfirm){
  if(!species||!SPECIES_FEATURES_2024[species]) { return; }
  const hasFeatures = state.features.species && state.features.species.length > 0;
  if(!skipConfirm){
    if(hasFeatures){
      const msg = `Je hebt al ${state.features.species.length} species trait(s).\n\n${species} traits laden?\n\nDit VERVANGT je huidige features.`;
      if(!confirm(msg)) { return; }
    } else {
      const msg = `${species} traits automatisch toevoegen?\n\n${SPECIES_FEATURES_2024[species].length} traits worden toegevoegd aan Features tab.\n\n(Je kan ze later bewerken/verwijderen)`;
      if(!confirm(msg)) { return; }
    }
  }
  state.features.species = SPECIES_FEATURES_2024[species].map(f => ({ ...f, uses: f.maxUses || 0 }));
  renderFeatures();
  saveData();
  const count = state.features.species.length;
  toast(`&#x2728; ${count} ${species} trait${count===1?'':`s`} geladen!`);
}

// Stille versie: laad species traits zonder confirm (gebruikt bij dropdown wissel)
function autoLoadSpeciesFeatures(species){
  if(!species||!SPECIES_FEATURES_2024[species]) return;
  state.features.species = SPECIES_FEATURES_2024[species].map(f => ({ ...f, uses: f.maxUses || 0 }));
  renderFeatures();
  saveData();
  const count = state.features.species.length;
  toast(`&#x2728; ${count} ${species} trait${count===1?'':`s`} geladen!`);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//   MANUAL CLASS FEATURES LOADER
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function loadClassFeatures(){
  const cls = state.charClass || document.getElementById('char-class')?.value;
  const level = state.level || parseInt(state.level) || 1;
  if(!cls){ toast('&#x26A0;&#xFE0F; Kies eerst een klasse in Stats tab'); return; }
  if(!CLASS_FEATURES_2024[cls]){ toast('&#x26A0;&#xFE0F; Geen features beschikbaar voor ' + cls); return; }
  const hasExisting = state.features.class && state.features.class.length > 0;
  if(hasExisting){
    if(!confirm(`${cls} features voor level 1-${level} laden?\n\nDit VERVANGT je ${state.features.class.length} huidige class features.`)){
      return;
    }
  }
  state.features.class = [];
  for(let lvl = 1; lvl <= level; lvl++){
    if(CLASS_FEATURES_2024[cls][lvl]){
      CLASS_FEATURES_2024[cls][lvl].forEach(feature => {
        state.features.class.push({ ...feature, uses: feature.maxUses || 0 });
      });
    }
  }
  renderFeatures();
  saveData();
  toast(`&#x2728; ${state.features.class.length} ${cls} features geladen (lvl 1-${level})!`);
}

// Stille versie: laad klasse features zonder confirm (gebruikt bij dropdown wissel)
function autoLoadClassFeatures(cls, level){
  if(!cls||!CLASS_FEATURES_2024[cls]) return;
  state.features.class = [];
  for(let lvl = 1; lvl <= level; lvl++){
    if(CLASS_FEATURES_2024[cls][lvl]){
      CLASS_FEATURES_2024[cls][lvl].forEach(feature => {
        state.features.class.push({ ...feature, uses: feature.maxUses || 0 });
      });
    }
  }
  renderFeatures();
  saveData();
  toast(`&#x2728; ${state.features.class.length} ${cls} features geladen (lvl 1-${level})!`);
}

// Hook into species dropdown (handmatige knop in Features tab)
function refreshSpeciesFeatures(){
  const species=state.charSpecies||document.getElementById('char-species')?.value;
  if(!species){ toast('&#x26A0;&#xFE0F; Kies eerst een species in de Stats tab'); return; }
  autoPopulateSpeciesFeatures(species);
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   AMMO TRACKING
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function renderAmmoTrackers(){
  const container=document.getElementById('ammo-trackers-list');
  if(!container) return;
  container.innerHTML='';
  const ammoItems=state.inventory.filter(item=>item.isAmmo);
  if(ammoItems.length===0){ container.innerHTML='<div style="padding:8px;font-family:var(--font-body);font-size:0.85rem;color:var(--text-muted);font-style:italic;text-align:center;">Geen ammo. Markeer items als "ammo" in Inventory tab.</div>'; return; }
  ammoItems.forEach(item=>{
    const actualIdx=state.inventory.indexOf(item);
    const modDesc=item.ammoModifier?`<div style="font-size:0.75rem;color:var(--accent-gold);font-family:var(--font-body);margin-top:2px;">${item.ammoModifier}</div>`:'';
    container.innerHTML+=`<div class="counter" style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;"><div style="display:flex;flex-direction:column;justify-content:center;"><div class="counter-label">&#x1F3F9; ${item.name||'Ammo'}</div>${modDesc}</div><div class="counter-controls"><button class="counter-btn minus" onclick="changeAmmo(${actualIdx},-1)">&#x2212;</button><span class="counter-value">${item.qty||0}</span><span class="counter-max">/ ${item.ammoMax||item.qty||20}</span><button class="counter-btn plus" onclick="changeAmmo(${actualIdx},1)">+</button></div></div>`;
  });
}

function changeAmmo(idx,delta){
  const item=state.inventory[idx];
  if(!item||!item.isAmmo) return;
  const max=item.ammoMax||item.qty||20;
  item.qty=Math.max(0,Math.min(max,item.qty+delta));
  renderAmmoTrackers(); renderInventory(); saveData();
  if(item.qty===0) toast(`&#x26A0;&#xFE0F; ${item.name||'Ammo'} op!`);
}

function toggleItemAmmo(idx){
  const item=state.inventory[idx];
  if(!item) return;
  item.isAmmo=!item.isAmmo;
  if(item.isAmmo&&!item.ammoMax) item.ammoMax=item.qty||20;
  renderInventory(); renderAmmoTrackers(); saveData();
}

function openAmmoEditor(idx){
  const item=state.inventory[idx];
  if(!item) return;
  const newMod=prompt(`Ammo modifier voor "${item.name||'item'}"\n\nVoorbeeld:\n+1d4 piercing (Manticore Feathers)\n+1 attack\n+10 ft range\n\nLaat leeg voor standaard:`, item.ammoModifier||'');
  if(newMod===null) return;
  item.ammoModifier=newMod.trim();
  const newMax=prompt(`Max aantal voor "${item.name||'item'}":`, item.ammoMax||item.qty||20);
  if(newMax!==null){ const num=parseInt(newMax); if(!isNaN(num)&&num>0) item.ammoMax=num; }
  renderInventory(); renderAmmoTrackers(); saveData();
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
// ════════════════════════════════════════════════════
//   ACTIVE EFFECTS
// ════════════════════════════════════════════════════
function renderActiveEffects(){
  const card = document.getElementById('active-effects-card');
  if(!card) return;
  const show = state.showActiveEffects !== false;
  card.style.display = show ? '' : 'none';
  if(!show) return;

  const container = document.getElementById('active-effects-list');
  if(!container) return;

  const effects = getSyncedEffects();

  container.innerHTML = effects.map(e => {
    const active = e.active;
    return `<div class="ae-row${active ? ' ae-active' : ''}" onclick="toggleEffect('${e.id}')">
      <div class="ae-toggle${active ? ' on' : ''}"></div>
      <div class="ae-info">
        <span class="ae-name">${e.name}</span>
        <span class="ae-bonus">${e.bonus}</span>
        <span class="ae-note">${e.note}</span>
      </div>
    </div>`;
  }).join('');

  // Update AC display badge
  const acBadge = document.getElementById('ac-effect-badge');
  const effectiveAC = getEffectiveAC();
  const baseAC = parseInt(document.getElementById('stat-ac')?.value) || 10;
  if(acBadge){
    if(effectiveAC !== baseAC){
      acBadge.textContent = effectiveAC;
      acBadge.style.display = '';
    } else {
      acBadge.style.display = 'none';
    }
  }
  renderSaves();
}

function toggleEffect(id){
  const effects = getSyncedEffects();
  const effect = effects.find(e => e.id === id);
  if(!effect) return;
  effect.active = !effect.active;
  state.activeEffects = effects;
  saveData();
  renderActiveEffects();
  renderQuickRolls();
}

//   DEATH SAVES
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function toggleDeathSave(type, index){
  if(!state.deathSaves) state.deathSaves = { successes: 0, failures: 0 };
  const current = state.deathSaves[type];
  // Clicking the already-last filled pip resets that category by 1, clicking unfilled adds 1
  state.deathSaves[type] = (index < current) ? index : index + 1;
  renderDeathSaves();
  saveData();
  // Check win/lose conditions
  if(state.deathSaves.failures >= 3){
    toast('&#x2620;&#xFE0F; 3 mislukkingen &mdash; karakter is gestorven!', 5000);
  } else if(state.deathSaves.successes >= 3){
    toast('&#x2764;&#xFE0F; Gestabiliseerd! 3 successen behaald.', 5000);
  }
}

function renderDeathSaves(){
  if(!state.deathSaves) state.deathSaves = { successes: 0, failures: 0 };
  ['successes','failures'].forEach(type => {
    const id = type === 'successes' ? 'death-success' : 'death-failure';
    const container = document.getElementById(id);
    if(!container) return;
    const pips = container.querySelectorAll('.skill-prof');
    pips.forEach((pip, i) => {
      pip.classList.toggle('proficient', i < state.deathSaves[type]);
      // Ensure onclick is set (backup for HTML-defined onclick)
      pip.onclick = () => toggleDeathSave(type, i);
    });
  });
}

function resetDeathSaves(){
  state.deathSaves = { successes: 0, failures: 0 };
  renderDeathSaves();
  saveData();
  toast('Death saves gereset');
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   DICE
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
// ════════════════════════════════════════════════════
//   ACTIE-ECONOMIE TRACKER
// ════════════════════════════════════════════════════
const ACTION_TYPES = [
  {
    key: 'action',
    label: 'Actie',
    icon: '⚔️',
    cls: 'ae-action',
    tip: 'Je hoofdactie per beurt. Aanvallen, spreuken uitspreken, Dash, Dodge, Help en meer. Klik om als gebruikt te markeren.'
  },
  {
    key: 'bonusAction',
    label: 'Bonus Actie',
    icon: '⚡',
    cls: 'ae-bonus',
    tip: 'Een extra actie die alleen gebruikt kan worden als een feature, spreuk of item dit specifiek toestaat. Klik om als gebruikt te markeren.'
  },
  {
    key: 'reaction',
    label: 'Reactie',
    icon: '🛡️',
    cls: 'ae-reaction',
    tip: 'Één reactie per ronde (ook buiten je eigen beurt). Bijv. Opportunity Attack of Shield-spreuk. Reset aan het begin van je volgende beurt. Klik om als gebruikt te markeren.'
  },
  {
    key: 'movement',
    label: 'Beweging',
    icon: '🏃',
    cls: 'ae-movement',
    tip: 'Je bewegingssnelheid per beurt (zie Speed in Stats). Je mag voor en na elke aanval bewegen. Klik om als gebruikt te markeren.'
  }
];

function renderActionEconomy(){
  const grid = document.getElementById('action-economy-grid');
  if(!grid) return;
  if(!state.actionEconomy) state.actionEconomy = {action:false,bonusAction:false,reaction:false,movement:false};
  const ae = state.actionEconomy;
  grid.className = 'ae-grid';
  grid.innerHTML = ACTION_TYPES.map(t => {
    const used = ae[t.key];
    return `<button
      class="ae-btn ${t.cls}${used?' ae-used':''}"
      onclick="toggleActionEconomy('${t.key}')"
      title="${t.tip}"
      aria-pressed="${used}">
      ${used ? '<span class=\"ae-used-badge\">gebruikt</span>' : ''}
      <span class="ae-icon">${t.icon}</span>
      <span class="ae-label-main">${t.label}</span>
      <span class="ae-label">${used ? 'klik om vrij te geven' : 'klik om te gebruiken'}</span>
    </button>`;
  }).join('');
}

function toggleActionEconomy(key){
  if(!state.actionEconomy) state.actionEconomy = {action:false,bonusAction:false,reaction:false,movement:false};
  state.actionEconomy[key] = !state.actionEconomy[key];
  renderActionEconomy();
  if(state.watKanOpen) renderWatKanIkDoen();
  saveData();
}

function resetActionEconomy(){
  state.actionEconomy = {action:false,bonusAction:false,reaction:false,movement:false};
  // Reset per-beurt class resources
  const perTurnKeys = ['cr_sneak_active','cr_cunning','cr_uncanny','cr_stunning'];
  perTurnKeys.forEach(key => {
    if(state.classResources && state.classResources[key]) {
      state.classResources[key].on = false;
      state.classResources[key].lastRoll = null;
    }
  });
  renderActionEconomy();
  renderClassResources();
  // Refresh het paneel als het open staat
  if(state.watKanOpen) renderWatKanIkDoen();
  saveData();
  toast('⏱️ Nieuwe beurt — acties hersteld!');
}

// ════════════════════════════════════════════════════
//   WAT KAN IK NU DOEN? PANEEL
// ════════════════════════════════════════════════════
function toggleWatKanIkDoen(){
  state.watKanOpen = !state.watKanOpen;
  const panel = document.getElementById('wat-kan-ik-doen');
  const btn = document.getElementById('wat-kan-toggle-btn');
  if(!panel) return;
  if(state.watKanOpen){
    panel.style.display = 'block';
    renderWatKanIkDoen();
    if(btn) btn.style.background = 'rgba(200,160,40,0.12)';
  } else {
    panel.style.display = 'none';
    if(btn) btn.style.background = '';
  }
}

function renderWatKanIkDoen(){
  const panel = document.getElementById('wat-kan-ik-doen');
  if(!panel || !state.watKanOpen) return;

  const ae = state.actionEconomy || {};
  const cls = state.charClass || '';
  const lvl = parseInt(state.level) || 1;
  let html = '';

  // ── 1. ACTIES ──
  const actionLabels = [
    { key:'action',      label:'Actie',       icon:'⚔️' },
    { key:'bonusAction', label:'Bonus Actie',  icon:'⚡' },
    { key:'reaction',    label:'Reactie',      icon:'🛡️' },
    { key:'movement',    label:'Beweging',     icon:'👟' },
  ];
  const actionTags = actionLabels.map(a => {
    const used = ae[a.key];
    return `<span class="wkid-tag ${used?'used':'available'}">${a.icon} ${a.label}</span>`;
  }).join('');
  html += `<div class="wkid-section"><div class="wkid-heading">Beurt</div><div class="wkid-tags">${actionTags}</div></div>`;

  // ── 2. SPELL SLOTS ──
  const slots = state.spellSlots || {};
  const hasSlots = Object.values(slots).some(s => (s.max||0) > 0);
  if(hasSlots){
    let slotHtml = '<div class="wkid-slot-row">';
    let anyAvailable = false;
    for(let i=1;i<=9;i++){
      const s = slots[i] || {max:0,used:0};
      if(!s.max) continue;
      const avail = s.max - (s.used||0);
      anyAvailable = anyAvailable || avail > 0;
      for(let p=0;p<s.max;p++){
        const filled = p < avail;
        slotHtml += `<div class="wkid-slot-pip${filled?'':' empty'}" title="Niveau ${i} slot${filled?'':' (gebruikt)'}">${i}</div>`;
      }
    }
    slotHtml += '</div>';
    if(!anyAvailable) slotHtml = '<div class="wkid-empty">Geen spell slots meer beschikbaar</div>';
    html += `<div class="wkid-section"><div class="wkid-heading">✨ Spell Slots</div>${slotHtml}</div>`;
  }

  // ── 3. CLASS RESOURCES ──
  const crTags = buildCrSummary(cls, lvl);
  if(crTags.length){
    const tagsHtml = crTags.map(t =>
      `<span class="wkid-tag resource${t.used?' used':''}" title="${t.desc||''}">${t.icon||'◆'} ${t.label}: ${t.value}</span>`
    ).join('');
    html += `<div class="wkid-section"><div class="wkid-heading">${cls} Resources</div><div class="wkid-tags">${tagsHtml}</div></div>`;
  }

  // ── 4. FEAT RESOURCES ──
  const feats = (state.features && state.features.feat) || [];
  const usableFeats = feats.filter(f => f.maxUses && f.maxUses > 0);
  if(usableFeats.length){
    const featTags = usableFeats.map(f => {
      const left = f.uses !== undefined ? f.uses : f.maxUses;
      const used = left === 0;
      return `<span class="wkid-tag feat${used?' used':''}" title="${f.desc||''}">${f.name}: ${left}/${f.maxUses}</span>`;
    }).join('');
    html += `<div class="wkid-section"><div class="wkid-heading">🌟 Feat Resources</div><div class="wkid-tags">${featTags}</div></div>`;
  }

  panel.innerHTML = html;
}

// Bouwt een kompakt overzicht van class resources op basis van crState
function buildCrSummary(cls, lvl){
  if(!cls || !state.classResources) return [];
  const tags = [];
  function cs(key, def){ return crState(key, def); }

  if(cls === 'Barbarian'){
    const rageMax = lvl>=20?99:lvl>=17?6:lvl>=13?5:lvl>=9?4:lvl>=6?4:lvl>=3?3:2;
    const ru = cs('cr_rage_uses',{used:0});
    const left = rageMax >= 99 ? Infinity : (rageMax - (ru.used||0));
    const leftStr = rageMax>=99 ? '∞' : `${left}/${rageMax}`;
    tags.push({label:'Rage', value: leftStr, icon:'🔥', used: left===0, desc:'Bonus action. Resistantie B/P/S + schade bonus.'});
    const ra = cs('cr_rage_active',{on:false});
    if(ra.on) tags.push({label:'Rage ACTIEF', value:'🔥', icon:'', desc:'Rage is momenteel actief'});
  }

  if(cls === 'Rogue'){
    const sa = cs('cr_sneak_active',{on:false});
    // sa.on = true betekent "al gebruikt deze beurt", niet "actief voordeel"
    tags.push({label:'Sneak Attack', value: sa.on ? 'gebruikt' : 'beschikbaar', icon:'🗡️', used: sa.on, desc:`${Math.ceil(lvl/2)}d6 extra. Vereist voordeel of bondgenoot naast doel.`});
    if(lvl>=2){
      const ca = cs('cr_cunning',{on:false});
      tags.push({label:'Cunning Action', value: ca.on ? 'gebruikt' : 'beschikbaar', icon:'💨', used: ca.on, desc:'Bonus action: Dash, Disengage of Hide.'});
    }
    if(lvl>=5){
      const ud = cs('cr_uncanny',{on:false});
      tags.push({label:'Uncanny Dodge', value: ud.on ? 'gebruikt' : 'beschikbaar', icon:'🛡️', used: ud.on, desc:'Reactie: halveer schade van zichtbare aanvaller.'});
    }
  }

  if(cls === 'Warlock'){
    const slots = lvl>=11?4:lvl>=5?2:2;
    const slotLvl = lvl>=9?5:lvl>=7?4:lvl>=5?3:lvl>=3?2:1;
    const ps = cs('cr_pact_slots',{used:0});
    const left = slots - (ps.used||0);
    tags.push({label:`Pact Slots (niv.${slotLvl})`, value:`${left}/${slots}`, icon:'🔮', used: left===0, desc:'Herstellen bij Short Rest.'});
  }

  if(cls === 'Monk'){
    const ki = cs('cr_ki',{used:0});
    const left = lvl - (ki.used||0);
    tags.push({label:'Ki', value:`${left}/${lvl}`, icon:'☯️', used: left===0, desc:'Flurry of Blows, Patient Defense, Step of the Wind.'});
    if(lvl>=5){
      const ss = cs('cr_stunning',{on:false});
      tags.push({label:'Stunning Strike', value: ss.on ? 'gebruikt' : 'beschikbaar', icon:'⚡', used: ss.on, desc:'1 Ki · CON save of Stunned'});
    }
  }

  if(cls === 'Fighter'){
    const surges = lvl>=17?2:1;
    const as = cs('cr_action_surge',{used:0});
    const leftSurge = surges - (as.used||0);
    tags.push({label:'Action Surge', value:`${leftSurge}/${surges}`, icon:'⚡', used: leftSurge===0, desc:'Extra volledige actie op je beurt. Herstel bij Short Rest.'});
    const sw = cs('cr_second_wind',{on:false});
    tags.push({label:'Second Wind', value: sw.on ? 'gebruikt' : 'beschikbaar', icon:'💚', used: sw.on, desc:'Bonus action: herstel 1d10+'+lvl+' HP. Herstel bij Short Rest.'});
    if(lvl>=3 && state.charSubclass==='Battle Master'){
      const sup = cs('cr_superiority',{used:0});
      const supMax = lvl>=15?6:lvl>=7?5:4;
      const leftSup = supMax-(sup.used||0);
      tags.push({label:'Superiority Dice', value:`${leftSup}/${supMax}`, icon:'🎲', used: leftSup===0, desc:'Combat Maneuvers. Herstel bij Short Rest.'});
    }
  }

  if(cls === 'Paladin'){
    const lohMax = lvl*5;
    const ls = cs('cr_loh',{current:lohMax});
    tags.push({label:'Lay on Hands', value:`${ls.current||0}/${lohMax} HP`, icon:'✋', used: (ls.current||0)===0, desc:'Herstel HP of neutralize poison/disease. 5HP=1.'});
    const ds = cs('cr_divine_smite',{on:false});
    tags.push({label:'Divine Smite', value: ds.on ? 'gebruikt' : 'beschikbaar', icon:'⚡', used: ds.on, desc:'Na raak: gebruik spell slot voor 2d8+1d8/niveau extra schade.'});
  }

  if(cls === 'Wizard'){
    const ar = cs('cr_arcane_recovery',{on:false});
    tags.push({label:'Arcane Recovery', value: ar.on ? 'gebruikt' : 'beschikbaar', icon:'📚', used: ar.on, desc:`Herstel ${Math.ceil(lvl/2)} slot niveaus na Short Rest. 1× per Long Rest.`});
  }

  return tags;
}

function rollDice(sides){
  const count=parseInt(document.getElementById('dice-count')?.value||1);
  const mod=parseInt(document.getElementById('dice-mod')?.value||0);
  const adv=document.getElementById('dice-advantage')?.checked;
  const dis=document.getElementById('dice-disadvantage')?.checked;
  let result, rollDesc;
  if(adv||dis){
    // Roll the full set of dice twice, take highest (adv) or lowest (dis) total
    const rollSet=()=>{ let t=0,rs=[]; for(let i=0;i<count;i++){ const r=Math.floor(Math.random()*sides)+1; rs.push(r); t+=r; } return {t,rs}; };
    const a=rollSet(), b=rollSet();
    const useA=adv ? a.t>=b.t : a.t<=b.t;
    const chosen=useA?a:b, other=useA?b:a;
    result=chosen.t+mod;
    const label=adv?'adv':'dis';
    const prefix=count>1?`${count}d${sides}`:`d${sides}`;
    rollDesc=`${prefix} ${label} [${chosen.rs.join('+')}] vs [${other.rs.join('+')}]`;
  } else {
    const rolls=[]; let total=0;
    for(let i=0;i<count;i++){ const r=Math.floor(Math.random()*sides)+1; rolls.push(r); total+=r; }
    result=total+mod; rollDesc=`${count}d${sides}${mod!==0?(mod>0?'+':'')+mod:''}`;
  }
  showDiceResult(result,rollDesc,sides);
}

function quickRoll(name,expr){
  const match=expr.match(/(\d+)d(\d+)([+-]\d+)?/);
  if(!match) return;
  const count=parseInt(match[1]), sides=parseInt(match[2]), bonus=parseInt(match[3]||'0');
  let total=0; const rolls=[];
  for(let i=0;i<count;i++){ const r=Math.floor(Math.random()*sides)+1; rolls.push(r); total+=r; }
  total+=bonus;
  showDiceResult(total,`${name}: ${expr} [${rolls.join(',')}]`,sides);
}

function quickRollSneak(){
  const n=getSneakDice();
  quickRoll('Sneak Attack',n+'d6');
}

function showDiceResult(result,desc,sides){
  const el=document.getElementById('dice-result');
  const label=document.getElementById('dice-result-label');
  if(el){ el.textContent=result; el.className='dice-result-number dice-roll-anim'; setTimeout(()=>el.className='dice-result-number',500); }
  if(label) label.textContent=desc;
  const hist=document.getElementById('dice-history');
  if(hist){
    const t=new Date().toLocaleTimeString('nl',{hour:'2-digit',minute:'2-digit'});
    const line=document.createElement('div');
    line.textContent=`[${t}] ${desc} = ${result}`;
    hist.insertBefore(line,hist.firstChild);
    if(hist.children.length>15) hist.removeChild(hist.lastChild);
  }
  if(sides===20){
    const rawRoll=result-parseInt(document.getElementById('dice-mod')?.value||0);
    if(rawRoll===20) toast('&#x1F389; NATURAL 20! Critical Hit!');
    else if(rawRoll===1) toast('&#x1F480; Natural 1... Pech.');
  }
}

function renderQuickRolls(){
  const grid=document.getElementById('quick-rolls-grid');
  if(!grid) return;

  const pb=getProfBonus();
  const atkEffectBonus = getEffectBonus('attack');
  const dmgEffectBonus = getEffectBonus('damage');
  const atkReminders = getReminderLabels('attack');
  const dmgReminders = getReminderLabels('damage');
  const exPen = getExhaustionPenalty();
  const exNote = exPen ? ` (Exhaustion ${exPen})` : '';

  function ms(n){ return (n>=0?'+':'')+n; }

  // 1. Wapens
  let html='';
  const weaponBtns=[];
  state.weapons.forEach(w=>{
    if(w.name&&w.atkBonus){
      const baseAtk=parseInt(w.atkBonus)||0;
      const totalAtk=baseAtk+atkEffectBonus+exPen;
      const hasEx=exPen!==0;
      const atkBadge=(atkReminders.length||hasEx)?' &#x2756;':'';
      weaponBtns.push(`<button class="btn${(atkEffectBonus!==0||hasEx)?' btn-effect':''}" onclick="quickRoll('${w.name} Atk','1d20${ms(totalAtk)}')" title="${atkReminders.join(', ')}${exNote}">&#x2694;&#xFE0F; ${w.name} Atk (${ms(totalAtk)}${atkBadge})</button>`);
    }
    if(w.name&&w.damage){
      // Feat damage bonuses (GWM, Sharpshooter)
      const wtype=(w.type||'').toLowerCase();
      const isHeavy=wtype.includes('heavy')||wtype.includes('zwaar');
      const isRanged=wtype.includes('ranged')||wtype.includes('afstand');
      let featDmg=0;
      if(isHeavy) featDmg+=getFeatBonus('damage_heavy');
      if(isRanged) featDmg+=getFeatBonus('damage_ranged');
      const totalDmg=dmgEffectBonus+featDmg;
      const hasBonuses=totalDmg!==0||dmgReminders.length;
      const dmgBadge=hasBonuses?' &#x2756;':'';
      const dmgExpr=totalDmg!==0?`${w.damage}${ms(totalDmg)}`:w.damage;
      weaponBtns.push(`<button class="btn${hasBonuses?' btn-effect':''}" onclick="quickRoll('${w.name} Schade','${dmgExpr}')" title="${dmgReminders.join(', ')}${featDmg?' + Feat bonus':''}">&#x1F4A5; ${w.name} Schade${dmgBadge}</button>`);
    }
  });
  if(weaponBtns.length){
    html+=`<div style="grid-column:1/-1;font-family:var(--font-display);font-size:0.6rem;letter-spacing:0.12em;color:var(--text-muted);text-transform:uppercase;padding-top:4px;">Wapens</div>`;
    html+=weaponBtns.join('');
  }

  // 2. Initiative (exhaustion penalty geldt ook voor initiative — het is een d20 roll)
  const initMod=getMod(state.abilities.DEX)+getFeatBonus('initiative')+exPen;
  html+=`<div style="grid-column:1/-1;font-family:var(--font-display);font-size:0.6rem;letter-spacing:0.12em;color:var(--text-muted);text-transform:uppercase;padding-top:4px;">Initiative &amp; Saves</div>`;
  html+=`<button class="btn${(getFeatBonus('initiative')||exPen)?' btn-effect':''}" style="border-color:var(--accent-gold);color:var(--accent-gold);" onclick="quickRoll('Initiative','1d20${ms(initMod)}')" title="${getFeatBonusLabels('initiative').join(', ')}${exNote}">&#x26A1; Initiative (${ms(initMod)})</button>`;

  // 3. Saving throws (exhaustion al inbegrepen via getSaveTotal)
  const saveReminders=getReminderLabels('saves_all');
  abilityNames.forEach(ab=>{
    const total=getSaveTotal(ab);
    const hasEffect=getEffectBonus('saves_all')!==0||getSyncedEffects().find(e=>e.active&&e.id==='aura_prot')||exPen!==0;
    const badge=(saveReminders.length||hasEffect)?' &#x2756;':'';
    html+=`<button class="btn${hasEffect?' btn-effect':''}" onclick="quickRoll('${abilityFull[ab]} Save','1d20${ms(total)}')" title="${saveReminders.join(', ')}${exNote}">${ab} Save (${ms(total)}${badge})</button>`;
  });

  // 4. Skills (exhaustion penalty meenemen)
  html+=`<div style="grid-column:1/-1;font-family:var(--font-display);font-size:0.6rem;letter-spacing:0.12em;color:var(--text-muted);text-transform:uppercase;padding-top:4px;">Skills</div>`;
  const skillReminders=getReminderLabels('skill');
  const allSkills=Object.keys(skillDisplayNames)
    .map(k=>({k,name:skillDisplayNames[k],mod:getSkillMod(k)+exPen}))
    .sort((a,b)=>b.mod-a.mod||a.name.localeCompare(b.name));
  allSkills.forEach(s=>{
    const hasMod=skillReminders.length||exPen!==0;
    const badge=hasMod?' &#x2756;':'';
    html+=`<button class="btn${hasMod?' btn-effect':''}" onclick="quickRoll('${s.name}','1d20${ms(s.mod)}')" title="${skillReminders.join(', ')}${exNote}">${s.name} (${ms(s.mod)}${badge})</button>`;
  });

  grid.innerHTML=html;
}
function openDiceQuick(){ switchTab('dice'); }

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   LEVEL UP WIZARD
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
// ════════════════════════════════════════════════════
//   LEVEL-UP WIZARD DATA — alle 12 klassen, levels 2–10
// ════════════════════════════════════════════════════

const ASI_CHOICE = {type:'choice',title:'Ability Score Improvement / Feat',desc:'Kies een optie:',options:[
  {title:'+2 op één ability',desc:'Bijv. STR 16 → 18. Maximum is 20.'},
  {title:'+1 op twee abilities',desc:'Bijv. DEX +1 en CON +1. Maximum is 20.'},
  {title:'Feat nemen',desc:'Kies een feat via de Features tab (+ Feat knop).'}
]};

// Subklasse-opties worden ingevuld door buildAllLevelData() op basis van SUBCLASSES_2024
const SUB = {type:'subclass',title:'Subklasse',desc:'Kies je subklasse:',options:[]};

const BARBARIAN_LEVELS={
  2:{title:'Level 2 \u2014 Reckless Attack & Danger Sense',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Reckless Attack',desc:'Eerste Attack actie per beurt: advantage op melee weapon attacks (STR). Vijanden hebben ook advantage op jou tot je volgende beurt.'},
    {type:'info',title:'Danger Sense',desc:'Advantage op DEX saving throws (traps, Fireball) zolang je niet blind/deaf/incapacitated bent.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Primal Knowledge',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    SUB,
    {type:'info',title:'Primal Knowledge',desc:'Proficiency in 2 extra skills naar keuze: Animal Handling, Athletics, Intimidation, Nature, Perception of Survival.'},
    {type:'info',title:'Rage Uses',desc:'Nu 3 Rage uses per Long Rest (was 2).'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Extra Attack & Fast Movement',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Extra Attack',desc:'Attack actie: 2 attacks in plaats van 1.'},
    {type:'info',title:'Fast Movement',desc:'Snelheid +10 ft (geen Heavy Armor).'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature & Rage Upgrade',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Rage Uses',desc:'Nu 4 Rage uses per Long Rest (was 3).'},
    {type:'info',title:'Rage Damage Bonus',desc:'Stijgt naar +3 schade (was +2).'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuwe feature van jouw Primal Path.'},
  ]},
  7:{title:'Level 7 \u2014 Feral Instinct & Instinctive Pounce',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Feral Instinct',desc:'Advantage op Initiative. Als je surprised bent: kan alsnog normaal acteren als je Rage activeert.'},
    {type:'info',title:'Instinctive Pounce',desc:'Bij activeren Rage: beweeg tot halve speed als onderdeel van de Bonus Action.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Brutal Strike',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Brutal Strike',desc:'Na een Reckless Attack hit: geen advantage-voordeel maar kies een Brutal Strike effect: Forceful Blow (15 ft teruggeduwd) of Hamstring Blow (speed -15 ft tot jouw volgende beurt).'},
    {type:'info',title:'Rage',desc:'Damage blijft +3. Uses blijft 4.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d12 of 7 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuwe feature van jouw Primal Path.'},
  ]},
};

const BARD_LEVELS={
  2:{title:'Level 2 \u2014 Jack of All Trades & Song of Rest',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Jack of All Trades',desc:'Halve Proficiency Bonus bij alle ability checks zonder proficiency.'},
    {type:'info',title:'Song of Rest',desc:'Na Short Rest muziek maken: jij en allies herstellen extra 1d6 HP (stijgt op hogere levels).'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Expertise',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'info',title:'Expertise',desc:'Kies 2 skills: die krijgen dubbele Proficiency Bonus.'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Font of Inspiration & Bardic Inspiration d8',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Bardic Inspiration',desc:'Stijgt naar d8! Herstelt nu na Short of Long Rest (Font of Inspiration).'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature & Countercharm',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw College feature — check de Features tab.'},
    {type:'info',title:'Countercharm',desc:'Actie: performance starten — jij en allies binnen 30 ft hebben advantage op saves vs Frightened en Charmed.'},
  ]},
  7:{title:'Level 7 \u2014 Level 4 Spell Slots',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 4 spell slots. Leer 1 nieuwe spell (mag level 4 zijn).'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Song of Rest d8 & Level 5 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Song of Rest',desc:'Stijgt naar d8 extra HP.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 5 spell slots.'},
  ]},
  10:{title:'Level 10 \u2014 Bardic Inspiration d10 & Magical Secrets',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Bardic Inspiration',desc:'Stijgt naar d10!'},
    {type:'info',title:'Expertise',desc:'Kies nog 2 skills voor dubbele Proficiency Bonus.'},
    {type:'info',title:'Magical Secrets',desc:'Leer 2 spells van willekeurige spellijst (niet alleen Bard).'},
  ]},
};

const CLERIC_LEVELS={
  2:{title:'Level 2 \u2014 Channel Divinity',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Channel Divinity',desc:'Gebruik Divine Spark (2d8 heal/damage, 30 ft) of je domein-power. Proficiency Bonus \u00d7 per Long Rest.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Level 2 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 2 spell slots.'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Sear Undead & Level 3 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Sear Undead',desc:'Als je Turn Undead gebruikt: overlevende undead nemen radiant schade = WIS modifier.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 spell slots.'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature & Channel Divinity +1',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw domein feature — check de Features tab.'},
    {type:'info',title:'Channel Divinity',desc:'Nu 3 uses per Long Rest.'},
  ]},
  7:{title:'Level 7 \u2014 Blessed Strikes & Level 4 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'choice',title:'Blessed Strikes',desc:'Kies een permanent voordeel:',options:[
      {title:'Divine Strike',desc:'1\u00d7 per beurt: +1d8 schade van domein-type bij weapon attack.'},
      {title:'Potent Spellcasting',desc:'Voeg WIS modifier toe aan Cleric cantrip schade.'},
    ]},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 4 spell slots.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Level 5 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 5 spell slots (Flame Strike, Raise Dead, etc.).'},
  ]},
  10:{title:'Level 10 \u2014 Divine Intervention',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Divine Intervention',desc:'Actie: vraag je godheid om hulp \u2014 die grijpt in naar DM\u2019s keuze. 1\u00d7 per Long Rest.'},
  ]},
};

const DRUID_LEVELS={
  2:{title:'Level 2 \u2014 Subklasse & Wild Shape',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'info',title:'Wild Shape',desc:'2\u00d7 per Short Rest: transformeer in een dier (CR \u2264 Druid level \u00f7 3). Duurt 1 uur. Bij 0 HP: terug naar eigen HP.'},
    {type:'info',title:'Wild Companion',desc:'Optioneel: spend Wild Shape gebruik voor Find Familiar (geen slot nodig).'},
  ]},
  3:{title:'Level 3 \u2014 Level 2 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 2 Druid spell slots.'},
  ]},
  4:{title:'Level 4 \u2014 ASI & Wild Shape (zwemmen)',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Wild Shape',desc:'Kan nu ook dieren met zwemsnelheid kiezen (bijv. Crocodile).'},
  ]},
  5:{title:'Level 5 \u2014 Level 3 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 Druid spell slots (Call Lightning, Plant Growth, etc.).'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Circle feature \u2014 check de Features tab.'},
  ]},
  7:{title:'Level 7 \u2014 Level 4 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 4 Druid spell slots (Polymorph, etc.).'},
  ]},
  8:{title:'Level 8 \u2014 ASI & Wild Shape (vliegen)',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Wild Shape',desc:'Kan nu ook dieren met vliegsnelheid kiezen (bijv. Giant Eagle).'},
  ]},
  9:{title:'Level 9 \u2014 Level 5 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 5 Druid spell slots.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Circle feature \u2014 check de Features tab.'},
  ]},
};

const FIGHTER_LEVELS={
  2:{title:'Level 2 \u2014 Action Surge & Tactical Mind',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Action Surge',desc:'Extra volledige actie op je beurt. 1\u00d7 per Short of Long Rest.'},
    {type:'info',title:'Tactical Mind',desc:'Mislukte Initiative roll: gooi een INT check en voeg dat toe als bonus.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    SUB,
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Extra Attack & Tactical Shift',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Extra Attack',desc:'Attack actie: 2 attacks in plaats van 1.'},
    {type:'info',title:'Tactical Shift',desc:'Als je Second Wind gebruikt: beweeg tot halve Speed zonder Opportunity Attacks uit te lokken.'},
    {type:'info',title:'Second Wind',desc:'Nu 3 uses (was 2). Herstel 1 use per Short Rest, alle bij Long Rest.'},
  ]},
  6:{title:'Level 6 \u2014 ASI & Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Archetype feature \u2014 check de Features tab.'},
  ]},
  7:{title:'Level 7 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Archetype feature \u2014 check de Features tab.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Indomitable & Tactical Master',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Indomitable',desc:'1\u00d7 per Long Rest: hergooi een mislukte saving throw (moet nieuw resultaat gebruiken).'},
    {type:'info',title:'Tactical Master',desc:'Bij wapens met Push/Sap/Slow mastery: vervang het effect door Push, Sap of Slow naar keuze.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature & Second Wind upgrade',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Archetype feature \u2014 check de Features tab.'},
    {type:'info',title:'Second Wind',desc:'Nu 4 uses (was 3). Herstel 1 use per Short Rest, alle bij Long Rest.'},
  ]},
};

const MONK_LEVELS={
  2:{title:'Level 2 \u2014 Ki Points & Unarmored Movement',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Ki Points',desc:'2 Ki (= Monk level). Herstellen na Short/Long Rest. Flurry of Blows (2 Unarmed Strikes, Bonus Action), Patient Defense (Dodge, Bonus Action), Step of the Wind (Dash/Disengage, Bonus Action).'},
    {type:'info',title:'Unarmored Movement',desc:'Snelheid +10 ft (geen armor/shield). Stijgt op levels 6, 10, 14, 18.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Deflect Attacks',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'info',title:'Deflect Attacks',desc:'Reaction: verminder schade met 1d10 + DEX + Monk level. Bij 0 schade: gooi terug als Ranged Unarmed Strike (1 Ki).'},
  ]},
  4:{title:'Level 4 \u2014 ASI & Slow Fall',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Slow Fall',desc:'Reaction bij vallen: verminder valschade met 5 \u00d7 Monk level.'},
  ]},
  5:{title:'Level 5 \u2014 Extra Attack & Stunning Strike',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Extra Attack',desc:'Attack actie: 2 attacks.'},
    {type:'info',title:'Stunning Strike',desc:'Na een hit: spend 1 Ki \u2014 CON save of doel is Stunned tot einde van zijn volgende beurt.'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature & Empowered Strikes',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Tradition feature \u2014 check de Features tab.'},
    {type:'info',title:'Empowered Strikes',desc:'Je Unarmed Strikes tellen als magical.'},
    {type:'info',title:'Unarmored Movement',desc:'Stijgt naar +15 ft. Je kan ook over vloeistofoppervlakken bewegen.'},
  ]},
  7:{title:'Level 7 \u2014 Evasion & Stillness of Mind',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Evasion',desc:'DEX save voor halve schade: succes = 0 schade, mislukking = helft.'},
    {type:'info',title:'Stillness of Mind',desc:'Actie: verwijder Charmed of Frightened van jezelf.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Acrobatic Movement',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Acrobatic Movement',desc:'Klimmen tegen verticale oppervlakken en ondersteboven bewegen zonder extra movement cost.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature & Self-Restoration',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Tradition feature \u2014 check de Features tab.'},
    {type:'info',title:'Unarmored Movement',desc:'Stijgt naar +20 ft.'},
    {type:'info',title:'Self-Restoration',desc:'Na Short Rest: spend 1 Ki om Poisoned, Stunned of 1 Exhaustion level te verwijderen.'},
  ]},
};

const PALADIN_LEVELS={
  2:{title:'Level 2 \u2014 Divine Smite & Fighting Style',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Divine Smite',desc:'Na een melee hit: spend een spell slot (level 1+) voor 2d8 + 1d8/extra level extra radiant schade. +1d8 vs undead/fiends.'},
    {type:'choice',title:'Fighting Style',desc:'Kies een vechtstijl:',options:[
      {title:'Defense',desc:'+1 AC als je armor draagt.'},
      {title:'Dueling',desc:'+2 schade met 1-handed weapon (geen andere weapon in andere hand).'},
      {title:'Great Weapon Fighting',desc:'Hergooi 1 of 2 op damage dice bij two-handed wapens.'},
      {title:'Protection',desc:'Reaction: geef een aanvaller op een ally naast jou disadvantage.'},
    ]},
    {type:'info',title:'Spells',desc:'Ontgrendel level 1 Paladin spell slots. Prepare CHA mod + Paladin level spells.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Divine Health',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    SUB,
    {type:'info',title:'Divine Health',desc:'Immuun voor ziekte.'},
    {type:'info',title:'Lay on Hands',desc:'HP pool = Paladin level \u00d7 5. Herstel HP of genees ziekte/vergiftiging (5 HP).'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Extra Attack & Level 2 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Extra Attack',desc:'Attack actie: 2 attacks.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 2 Paladin spell slots.'},
  ]},
  6:{title:'Level 6 \u2014 Aura of Protection',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Aura of Protection',desc:'Jij en vrienden binnen 10 ft voegen jouw CHA mod (min +1) toe aan alle saving throws. Breidt uit naar 30 ft op level 18.'},
  ]},
  7:{title:'Level 7 \u2014 Subklasse Aura',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Subklasse Aura',desc:'Je Eed geeft een Aura feature \u2014 check de Features tab.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Level 3 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 Paladin spell slots (Dispel Magic, Remove Curse, etc.).'},
  ]},
  10:{title:'Level 10 \u2014 Aura of Courage',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Aura of Courage',desc:'Jij en vrienden binnen 10 ft zijn immuun voor Frightened. Breidt uit naar 30 ft op level 18.'},
  ]},
};

const RANGER_LEVELS={
  2:{title:'Level 2 \u2014 Fighting Style & Spells',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'choice',title:'Fighting Style',desc:'Kies een vechtstijl:',options:[
      {title:'Archery',desc:'+2 op ranged attack rolls.'},
      {title:'Defense',desc:'+1 AC met armor.'},
      {title:'Druidic Warrior',desc:'Leer 2 Druid cantrips.'},
      {title:'Thrown Weapon Fighting',desc:'Gooi wapen terug als Bonus Action na een gooi-aanval.'},
    ]},
    {type:'info',title:'Spells',desc:'Ontgrendel level 1 Ranger spell slots. Prepare WIS mod spells.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Deft Explorer',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    SUB,
    {type:'info',title:'Deft Explorer',desc:'Expertise in 1 skill. Spreek 2 extra talen. Stijgt op level 6 (Roving) en 10 (Tireless).'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Extra Attack & Level 2 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Extra Attack',desc:'Attack actie: 2 attacks.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 2 Ranger spell slots.'},
  ]},
  6:{title:'Level 6 \u2014 Roving',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Roving',desc:'Snelheid +5 ft. Klimmen en zwemmen kost geen extra movement.'},
  ]},
  7:{title:'Level 7 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Conclave feature \u2014 check de Features tab.'},
  ]},
  8:{title:'Level 8 \u2014 ASI & Level 3 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 Ranger spell slots.'},
  ]},
  9:{title:'Level 9 \u2014 Conjure Barrage',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Conjure Barrage',desc:'1\u00d7 per Long Rest gratis: 60 ft cone, 3d8 schade (DEX save, helft bij succes).'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature & Tireless',changes:[
    {type:'info',title:'HP',desc:'+1d10 of 6 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Conclave feature \u2014 check de Features tab.'},
    {type:'info',title:'Tireless',desc:'Bonus Action: tijdelijke HP = 1d8 + WIS mod. Proficiency Bonus \u00d7 per Long Rest.'},
  ]},
};

const ROGUE_LEVELS={
  3:{title:'Level 3 \u2014 Subklasse & Sneak Attack 2d6',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'info',title:'Sneak Attack',desc:'Nu 2d6.'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Sneak Attack',desc:'Nog steeds 2d6.'},
  ]},
  5:{title:'Level 5 \u2014 Uncanny Dodge & Proficiency +3',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Uncanny Dodge',desc:'Reaction: neem halve schade van een aanvaller die je kan zien.'},
    {type:'info',title:'Sneak Attack',desc:'Nu 3d6.'},
  ]},
  6:{title:'Level 6 \u2014 Expertise',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'choice',title:'Expertise (2 skills)',desc:'Kies 2 skills voor dubbele Proficiency Bonus:',options:[
      {title:'Acrobatics + Stealth',desc:'Maximale DEX utility.'},
      {title:'Perception + Insight',desc:'Betere WIS.'},
      {title:'Deception + Persuasion',desc:'Social boost.'},
      {title:'Andere combinatie',desc:'Naar eigen keuze.'},
    ]},
    {type:'info',title:'Sneak Attack',desc:'Nog steeds 3d6.'},
  ]},
  7:{title:'Level 7 \u2014 Evasion',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Evasion',desc:'DEX save voor halve schade: succes = 0 schade, mislukking = helft. Niet bij incapacitated.'},
    {type:'info',title:'Sneak Attack',desc:'Nu 4d6.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Sneak Attack',desc:'Nog steeds 4d6.'},
  ]},
  9:{title:'Level 9 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Archetype feature \u2014 check de Features tab.'},
    {type:'info',title:'Sneak Attack',desc:'Nu 5d6.'},
  ]},
  10:{title:'Level 10 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Sneak Attack',desc:'Nu 5d6.'},
  ]},
};

const SORCERER_LEVELS={
  2:{title:'Level 2 \u2014 Font of Magic & Sorcery Points',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Sorcery Points',desc:'2 punten (= Sorcerer level). Herstellen na Long Rest. Gebruik voor Flexible Casting (convert \u2194 spell slots) en Metamagic (level 3).'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Metamagic',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    SUB,
    {type:'choice',title:'Metamagic (kies 2)',desc:'Kies 2 Metamagic opties:',options:[
      {title:'Careful Spell',desc:'Tot CHA mod creatures slagen automatisch op de save (1 punt).'},
      {title:'Distant Spell',desc:'Verdubbel range of touch \u2192 30 ft (1 punt).'},
      {title:'Empowered Spell',desc:'Hergooi tot CHA mod damage dice (1 punt).'},
      {title:'Subtle Spell',desc:'Cast zonder verbal/somatic components (1 punt).'},
    ]},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Level 3 Spell Slots',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 spell slots (Fireball, Counterspell, etc.).'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Origin feature \u2014 check de Features tab.'},
  ]},
  7:{title:'Level 7 \u2014 Level 4 Spell Slots',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 4 spell slots.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Level 5 Spells & Metamagic',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 5 spell slots.'},
    {type:'info',title:'Metamagic',desc:'Leer 1 extra Metamagic optie.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Origin feature \u2014 check de Features tab.'},
  ]},
};

const WARLOCK_LEVELS={
  2:{title:'Level 2 \u2014 Eldritch Invocations',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'choice',title:'Eldritch Invocations (kies 2)',desc:'Kies 2 Invocations:',options:[
      {title:'Agonizing Blast',desc:'Voeg CHA mod toe aan Eldritch Blast schade per straal.'},
      {title:'Armor of Shadows',desc:'Cast Mage Armor at will op jezelf (geen slot).'},
      {title:'Devil\'s Sight',desc:'Zie normaal in magical darkness tot 120 ft.'},
      {title:'Repelling Blast',desc:'Eldritch Blast duwt doel 10 ft terug.'},
    ]},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Pact Boon',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    SUB,
    {type:'choice',title:'Pact Boon',desc:'Kies je Pact Boon:',options:[
      {title:'Pact of the Blade',desc:'Schep een magisch wapen als Bonus Action. Telt als magic weapon.'},
      {title:'Pact of the Chain',desc:'Find Familiar (verbeterd): ook Imp, Pseudodragon, Quasit of Sprite mogelijk.'},
      {title:'Pact of the Tome',desc:'Book of Shadows: 3 extra cantrips van elke spellijst.'},
      {title:'Pact of the Talisman',desc:'Amulet: draager voegt d4 toe aan mislukte ability checks.'},
    ]},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  5:{title:'Level 5 \u2014 Level 3 Pact Slots',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Pact Magic',desc:'Pact Slots stijgen naar level 3. Leer 1 extra Invocation.'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Patron feature \u2014 check de Features tab.'},
  ]},
  7:{title:'Level 7 \u2014 Level 4 Pact Slots',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Pact Magic',desc:'Pact Slots stijgen naar level 4. Leer 1 extra Invocation.'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    ASI_CHOICE,
  ]},
  9:{title:'Level 9 \u2014 Level 5 Pact Slots',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Pact Magic',desc:'Pact Slots stijgen naar level 5 (het maximum). Leer 1 extra Invocation.'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d8 of 5 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Patron feature \u2014 check de Features tab.'},
    {type:'info',title:'Eldritch Invocations',desc:'Leer 1 extra Invocation.'},
  ]},
};

const WIZARD_LEVELS={
  2:{title:'Level 2 \u2014 Scholar',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Scholar',desc:'Bij INT checks (Arcana, History, Nature, Religion): voeg Proficiency Bonus toe ook al ben je al proficient (soort Expertise).'},
    {type:'info',title:'Spellbook',desc:'Voeg 2 nieuwe Wizard spells gratis toe aan je spellbook.'},
  ]},
  3:{title:'Level 3 \u2014 Subklasse & Level 2 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    SUB,
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 2 spell slots.'},
  ]},
  4:{title:'Level 4 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Spellbook',desc:'Voeg 2 nieuwe spells gratis toe.'},
  ]},
  5:{title:'Level 5 \u2014 Level 3 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +3!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 3 spell slots (Fireball, Counterspell, etc.).'},
  ]},
  6:{title:'Level 6 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Tradition feature \u2014 check de Features tab.'},
  ]},
  7:{title:'Level 7 \u2014 Level 4 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 4 spell slots (Polymorph, Arcane Eye, etc.).'},
  ]},
  8:{title:'Level 8 \u2014 ASI',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    ASI_CHOICE,
    {type:'info',title:'Spellbook',desc:'Voeg 2 nieuwe spells gratis toe.'},
  ]},
  9:{title:'Level 9 \u2014 Level 5 Spells',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Proficiency Bonus',desc:'Stijgt naar +4!'},
    {type:'info',title:'Spell Slots',desc:'Ontgrendel level 5 spell slots (Bigby\'s Hand, Telekinesis, etc.).'},
  ]},
  10:{title:'Level 10 \u2014 Subklasse Feature',changes:[
    {type:'info',title:'HP',desc:'+1d6 of 4 + CON mod.'},
    {type:'info',title:'Subklasse Feature',desc:'Nieuw Tradition feature \u2014 check de Features tab.'},
    {type:'info',title:'Spellbook',desc:'Voeg 2 nieuwe spells gratis toe.'},
  ]},
};

const ALL_LEVEL_DATA={
  'Barbarian':BARBARIAN_LEVELS,'Bard':BARD_LEVELS,'Cleric':CLERIC_LEVELS,
  'Druid':DRUID_LEVELS,'Fighter':FIGHTER_LEVELS,'Monk':MONK_LEVELS,
  'Paladin':PALADIN_LEVELS,'Ranger':RANGER_LEVELS,'Rogue':ROGUE_LEVELS,
  'Sorcerer':SORCERER_LEVELS,'Warlock':WARLOCK_LEVELS,'Wizard':WIZARD_LEVELS,
};

// Haal level-wizard data op en vul subklasse-opties in vanuit SUBCLASSES_2024
function buildLevelData(cls, level) {
  if(!cls) return null;
  const clsData = (typeof getClassData === 'function') ? getClassData(cls) : null;
  const subclassLevel = clsData ? clsData.subclassLevel : 3;
  const subclasses = clsData ? clsData.subclasses : (SUBCLASSES_2024[cls] || []);

  // Haal handgeschreven data op, of val terug op generieke fallback
  const clsLevels = ALL_LEVEL_DATA[cls] || {};
  let data = clsLevels[level];

  if(!data){
    // Generieke fallback voor levels zonder handgeschreven data
    const hitDieMap = {Barbarian:'d12',Fighter:'d10',Paladin:'d10',Ranger:'d10',
      Bard:'d8',Cleric:'d8',Druid:'d8',Monk:'d8',Rogue:'d8',Warlock:'d8',
      Sorcerer:'d6',Wizard:'d6'};
    const hitDie = hitDieMap[cls] || 'd8';
    const avgHp = Math.floor(parseInt(hitDie.replace('d','')) / 2) + 1;
    const profBonusLevels = {5:3,9:4,13:5,17:6};
    const changes = [{type:'info', title:'HP', desc:'Roll ' + hitDie + ' + CON mod, of neem gemiddeld (' + avgHp + ' + CON mod).'}];
    if(profBonusLevels[level]) changes.push({type:'info', title:'Proficiency Bonus', desc:'Stijgt naar +' + profBonusLevels[level] + '!'});
    if(level === subclassLevel && subclasses.length > 0){
      const opts = subclasses.map(sub => {
        const sf = SUBCLASS_FEATURES_2024[sub] ? (SUBCLASS_FEATURES_2024[sub][subclassLevel]||[]) : [];
        return {title:sub, desc:sf.length>0?sf.map(f=>f.name).join(', '):'Zie PHB.'};
      });
      changes.push({type:'subclass', title:'Subklasse', desc:'Kies je subklasse:', options:opts});
    }
    (CLASS_FEATURES_2024[cls]||{})[level]?.forEach(f => changes.push({type:'info',title:f.name,desc:f.desc}));
    return {title:'Level ' + level + ' — ' + cls, changes};
  }

  // Vul subklasse-opties in voor alle SUB placeholders in deze entry
  // (deep copy zodat de originele SUB const niet wordt overschreven)
  data = JSON.parse(JSON.stringify(data));
  data.changes = data.changes.map(change => {
    if(change.type === 'subclass' && change.options.length === 0 && subclasses.length > 0){
      change.options = subclasses.map(sub => {
        const sf = SUBCLASS_FEATURES_2024[sub] ? (SUBCLASS_FEATURES_2024[sub][subclassLevel]||[]) : [];
        return {title:sub, desc:sf.length>0?sf.map(f=>f.name).join(', '):'Zie PHB.'};
      });
    }
    return change;
  });
  return data;
}

function renderLevelUp(){
  const content=document.getElementById('levelup-content');
  if(!content) return;
  
  const currentLevel = parseInt(state.level || 1);
  const nextLevel = currentLevel + 1;
  
  const cls = state.charClass || '';
  const data = buildLevelData(cls, nextLevel);

  if(!data){
    content.innerHTML = '<div style="text-align:center;padding:24px;font-family:var(--font-body);">Kies eerst een klasse in de Stats tab.</div>';
    return;
  }
  
  // Has wizard data, show full wizard
  let html = `<div style="background:var(--text);color:var(--bg);border-radius:var(--radius);padding:12px 16px;margin-bottom:16px;"><div style="font-family:var(--font-display);font-size:1rem;color:var(--accent-gold);">${data.title}</div></div>`;
  
  data.changes.forEach((change,ci) => {
    if(change.type === 'info'){
      html += `<div class="feature-block"><div class="feature-name">&#x2705; ${change.title}</div><div class="feature-desc">${change.desc}</div></div>`;
    } else if(change.type === 'subclass'){
      const key = `${nextLevel}_subclass`;
      let optHtml = `<div class="feature-block"><div class="feature-name">&#x2728; ${change.title}</div><div class="feature-desc" style="margin-bottom:8px;">${change.desc}</div><div class="wizard-options">`;
      change.options.forEach((opt,oi) => {
        const sel = state.levelupChoices[key] === oi;
        optHtml += `<div class="wizard-option${sel?' selected':''}" onclick="selectLevelupChoice('${key}',${oi},this)"><div class="wizard-option-title">${opt.title}</div><div class="wizard-option-desc">${opt.desc}</div></div>`;
      });
      optHtml += `</div></div>`;
      html += optHtml;
    } else {
      const key = `${nextLevel}_${ci}`;
      const isASI = change.title && change.title.includes('Ability Score Improvement');
      const chosenIdx = state.levelupChoices[key];
      let optHtml = `<div class="feature-block"><div class="feature-name">&#x1F4D8; ${change.title}</div><div class="feature-desc" style="margin-bottom:8px;">${change.desc}</div><div class="wizard-options">`;
      change.options.forEach((opt,oi) => {
        const sel = state.levelupChoices[key] === oi;
        optHtml += `<div class="wizard-option${sel?' selected':''}" onclick="selectLevelupChoice('${key}',${oi},this)"><div class="wizard-option-title">${opt.title}</div><div class="wizard-option-desc">${opt.desc}</div></div>`;
      });
      optHtml += `</div>`;
      if(isASI){
        optHtml += `<div id="asi-picker-${key}">`;
        if(chosenIdx !== undefined) optHtml += renderASIPickerHTML(key, chosenIdx);
        optHtml += `</div>`;
      }
      optHtml += `</div>`;
      html += optHtml;
    }
  });
  
  html += `<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;">
    <button class="btn btn-success" onclick="doLevelUp(${nextLevel},'average')">&#x2B06;&#xFE0F; Level Up (Gemiddeld)</button>
    <button class="btn" onclick="doLevelUp(${nextLevel},'roll')" style="border-color:var(--accent-gold);color:var(--accent-gold);">&#x1F3B2; Level Up (Dobbelen)</button>
    <button class="btn" onclick="renderLevelUp()">&#x1F504; Ververs</button>
  </div>`;
  content.innerHTML = html;
}

function selectLevelupChoice(key,idx,el){
  state.levelupChoices[key]=idx;
  el.closest('.wizard-options').querySelectorAll('.wizard-option').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected'); saveData();
  // Als ASI gekozen: toon inline ability picker
  renderASIPicker(key, idx);
}

function renderASIPickerHTML(key, idx){
  // Geeft HTML-string terug (voor gebruik in template literals bij initiële render)
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  if(idx === 0){
    const cur = state.levelupChoices[key + '_ab1'] || '';
    let html = '<div style="margin-top:10px;"><div style="font-family:var(--font-display);font-size:0.7rem;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">KIES ABILITY (+2):</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
    abilities.forEach(ab => {
      const val = state.abilities[ab] || 10;
      const capped = val >= 20;
      const sel = cur === ab;
      html += '<button ' + (capped ? 'disabled ' : '') + 'onclick="selectASIAbility(\'' + key + '\',\'' + ab + '\',0)" style="font-family:var(--font-display);font-size:0.75rem;padding:4px 10px;border-radius:4px;border:2px solid ' + (sel ? 'var(--accent-gold)' : 'var(--border)') + ';background:' + (sel ? 'var(--accent-gold)' : 'var(--surface2)') + ';color:' + (sel ? 'var(--bg)' : (capped ? 'var(--text-muted)' : 'var(--text)')) + ';cursor:' + (capped ? 'not-allowed' : 'pointer') + ';">' + ab + ' (' + val + (capped ? ' MAX' : '') + ')</button>';
    });
    return html + '</div></div>';
  } else if(idx === 1){
    const sel1 = state.levelupChoices[key + '_ab1'] || '';
    const sel2 = state.levelupChoices[key + '_ab2'] || '';
    let html = '<div style="margin-top:10px;"><div style="font-family:var(--font-display);font-size:0.7rem;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">KIES 2 ABILITIES (+1 elk) \u2014 ' + ([sel1,sel2].filter(Boolean).join(' + ') || 'nog niets gekozen') + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
    abilities.forEach(ab => {
      const val = state.abilities[ab] || 10;
      const capped = val >= 20;
      const sel = sel1 === ab || sel2 === ab;
      html += '<button ' + (capped ? 'disabled ' : '') + 'onclick="selectASIAbility(\'' + key + '\',\'' + ab + '\',1)" style="font-family:var(--font-display);font-size:0.75rem;padding:4px 10px;border-radius:4px;border:2px solid ' + (sel ? 'var(--accent-gold)' : 'var(--border)') + ';background:' + (sel ? 'var(--accent-gold)' : 'var(--surface2)') + ';color:' + (sel ? 'var(--bg)' : (capped ? 'var(--text-muted)' : 'var(--text)')) + ';cursor:' + (capped ? 'not-allowed' : 'pointer') + ';">' + ab + ' (' + val + (capped ? ' MAX' : '') + ')</button>';
    });
    return html + '</div></div>';
  } else if(idx === 2){
    return '<div style="margin-top:8px;font-family:var(--font-body);font-size:0.85rem;color:var(--text-muted);">&#x2139;&#xFE0F; Voeg de feat toe via de Features tab (+ Feat knop).</div>';
  }
  return '';
}

function renderASIPicker(key, idx){
  // key = bijv. "4_1" (level_changeIndex), idx = 0 (+2), 1 (+1/+1), 2 (feat)
  const container = document.getElementById('asi-picker-' + key);
  if(!container) return;
  const abilities = ['STR','DEX','CON','INT','WIS','CHA'];
  const labels = {STR:'STR',DEX:'DEX',CON:'CON',INT:'INT',WIS:'WIS',CHA:'CHA'};

  if(idx === 0){
    // +2 op één ability
    const cur = state.levelupChoices[key + '_ab1'] || '';
    let html = '<div style="margin-top:10px;"><div style="font-family:var(--font-display);font-size:0.7rem;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">KIES ABILITY (+2):</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
    abilities.forEach(ab => {
      const val = state.abilities[ab] || 10;
      const capped = val >= 20;
      const sel = cur === ab;
      html += '<button '
        + (capped ? 'disabled ' : '')
        + 'onclick="selectASIAbility(\'' + key + '\',\'' + ab + '\',0)" '
        + 'style="font-family:var(--font-display);font-size:0.75rem;padding:4px 10px;border-radius:4px;border:2px solid '
        + (sel ? 'var(--accent-gold)' : 'var(--border)')
        + ';background:' + (sel ? 'var(--accent-gold)' : 'var(--surface2)')
        + ';color:' + (sel ? 'var(--bg)' : (capped ? 'var(--text-muted)' : 'var(--text)'))
        + ';cursor:' + (capped ? 'not-allowed' : 'pointer') + ';">'
        + labels[ab] + ' (' + val + (capped ? ' MAX' : '') + ')</button>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  } else if(idx === 1){
    // +1 op twee abilities
    const sel1 = state.levelupChoices[key + '_ab1'] || '';
    const sel2 = state.levelupChoices[key + '_ab2'] || '';
    let html = '<div style="margin-top:10px;"><div style="font-family:var(--font-display);font-size:0.7rem;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">KIES 2 ABILITIES (+1 elk) — geselecteerd: '
      + [sel1,sel2].filter(Boolean).join(' + ') + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
    abilities.forEach(ab => {
      const val = state.abilities[ab] || 10;
      const capped = val >= 20;
      const isSel1 = sel1 === ab, isSel2 = sel2 === ab;
      const sel = isSel1 || isSel2;
      html += '<button '
        + (capped ? 'disabled ' : '')
        + 'onclick="selectASIAbility(\'' + key + '\',\'' + ab + '\',1)" '
        + 'style="font-family:var(--font-display);font-size:0.75rem;padding:4px 10px;border-radius:4px;border:2px solid '
        + (sel ? 'var(--accent-gold)' : 'var(--border)')
        + ';background:' + (sel ? 'var(--accent-gold)' : 'var(--surface2)')
        + ';color:' + (sel ? 'var(--bg)' : (capped ? 'var(--text-muted)' : 'var(--text)'))
        + ';cursor:' + (capped ? 'not-allowed' : 'pointer') + ';">'
        + labels[ab] + ' (' + val + (capped ? ' MAX' : '') + ')</button>';
    });
    html += '</div></div>';
    container.innerHTML = html;
  } else {
    // Feat
    container.innerHTML = '<div style="margin-top:8px;font-family:var(--font-body);font-size:0.85rem;color:var(--text-muted);">&#x2139;&#xFE0F; Voeg de feat toe via de Features tab (+ Feat knop).</div>';
  }
}

function selectASIAbility(key, ab, mode){
  if(mode === 0){
    // +2: sla de keuze op
    state.levelupChoices[key + '_ab1'] = ab;
    delete state.levelupChoices[key + '_ab2'];
  } else {
    // +1/+1: toggle selectie, max 2 abilities
    const sel1 = state.levelupChoices[key + '_ab1'] || '';
    const sel2 = state.levelupChoices[key + '_ab2'] || '';
    if(sel1 === ab){
      // Deselecteer ab1, schuif ab2 op naar ab1
      state.levelupChoices[key + '_ab1'] = sel2;
      delete state.levelupChoices[key + '_ab2'];
    } else if(sel2 === ab){
      delete state.levelupChoices[key + '_ab2'];
    } else if(!sel1){
      state.levelupChoices[key + '_ab1'] = ab;
    } else if(!sel2 && sel1 !== ab){
      state.levelupChoices[key + '_ab2'] = ab;
    } else {
      toast('Je hebt al 2 abilities gekozen. Klik op een geselecteerde om te deselecteren.');
      return;
    }
  }
  saveData();
  renderASIPicker(key, mode);
}

function doLevelUp(newLevel, hpMethod){
  const currentLevel = state.level;
  
  // Validate level up
  if(newLevel <= currentLevel){
    toast('&#x26A0;&#xFE0F; Je bent al level ' + currentLevel);
    return;
  }
  
  if(newLevel > currentLevel + 1){
    toast('&#x26A0;&#xFE0F; Je kan maar 1 level tegelijk omhoog');
    return;
  }

  // Valideer verplichte keuzes (subklasse, etc.)
  const cls = state.charClass;
  const clsDataVal = (typeof getClassData === 'function') ? getClassData(cls) : null;
  const subclassLevelVal = clsDataVal ? clsDataVal.subclassLevel : 3;

  // C1: Valideer ASI keuze als dit een ASI-level is
  const asiData = buildLevelData(cls, newLevel);
  if(asiData && asiData.changes){
    for(let ci=0; ci<asiData.changes.length; ci++){
      const change = asiData.changes[ci];
      if(change.type === 'choice' && change.title && change.title.includes('Ability Score Improvement')){
        const choiceKey = newLevel + '_' + ci;
        const chosenIdx = state.levelupChoices[choiceKey];
        if(chosenIdx === undefined){
          toast('\u26a0\ufe0f Kies eerst een ASI optie hierboven (+2, +1/+1 of Feat)!');
          const wizardOptions = document.querySelectorAll('.wizard-options');
          wizardOptions.forEach(el => {
            el.style.outline = '2px solid var(--accent-gold)';
            el.style.borderRadius = 'var(--radius)';
            setTimeout(() => { el.style.outline = ''; }, 2500);
          });
          return;
        }
        if(chosenIdx === 0 && !state.levelupChoices[choiceKey + '_ab1']){
          toast('\u26a0\ufe0f Kies welke ability +2 krijgt!');
          return;
        }
        if(chosenIdx === 1 && (!state.levelupChoices[choiceKey + '_ab1'] || !state.levelupChoices[choiceKey + '_ab2'])){
          toast('\u26a0\ufe0f Kies 2 abilities voor +1/+1!');
          return;
        }
      }
    }
  }

  if(newLevel === subclassLevelVal){
    const subKey = newLevel + '_subclass';
    if(state.levelupChoices[subKey] === undefined){
      toast('&#x26A0;&#xFE0F; Kies eerst een subklasse (Primal Path / College / etc.) hierboven!');
      // Highlight de subklasse-keuze zodat de speler weet waar te kijken
      const wizardOptions = document.querySelectorAll('.wizard-options');
      wizardOptions.forEach(el => {
        el.style.outline = '2px solid var(--accent-gold)';
        el.style.borderRadius = 'var(--radius)';
        setTimeout(() => { el.style.outline = ''; }, 2500);
      });
      return;
    }
  }
  
  // Get hit dice from state or default
  const hitDice = state.hitDice || '1d8';
  const diceMatch = hitDice.match(/1d(\d+)/);
  const diceSize = diceMatch ? parseInt(diceMatch[1]) : 8;
  const conMod = getMod(state.abilities.CON);
  
  // HP gain choice
  const average = Math.floor(diceSize / 2) + 1;
  const avgWithCon = average + conMod;
  
  let hpGain;
  if(hpMethod === 'roll'){
    const roll = Math.floor(Math.random() * diceSize) + 1;
    hpGain = roll + conMod;
    toast(`&#x1F3B2; Je rolde ${roll} op de d${diceSize}! +${conMod} CON = ${hpGain} HP`);
  } else {
    // Default: average
    hpGain = avgWithCon;
  }

  // Tough feat: +2 HP per level
  const toughBonus = getFeatBonus('hp_per_level');
  if(toughBonus > 0){
    hpGain += toughBonus;
    toast(`&#x1F4AA; Tough feat: +${toughBonus} HP extra bij level up!`);
  }
  
  // Apply level up
  state.level = newLevel;
  state.hpMax += hpGain;
  state.hpCurrent += hpGain;
  
  // Update UI - Level
  const levelDisp = document.getElementById('char-level-display');
  if(levelDisp) levelDisp.textContent = newLevel;
  const headerLevel = document.getElementById('header-level');
  if(headerLevel) headerLevel.textContent = newLevel;
  
  // Update UI - HP (both Stats and Combat tabs)
  const hpMaxInput = document.getElementById('stat-hp-max');
  if(hpMaxInput) hpMaxInput.value = state.hpMax;
  
  const pb = getProfBonus();
  const pbEl = document.getElementById('prof-bonus');
  if(pbEl) pbEl.textContent = '+' + pb;

  // C1: Pas ASI toe op ability scores (vóór renders zodat modifiers direct kloppen)
  if(asiData && asiData.changes){
    asiData.changes.forEach((change, ci) => {
      if(change.type === 'choice' && change.title && change.title.includes('Ability Score Improvement')){
        const choiceKey = newLevel + '_' + ci;
        const chosenIdx = state.levelupChoices[choiceKey];
        if(chosenIdx === 0){
          const ab1 = state.levelupChoices[choiceKey + '_ab1'];
          if(ab1 && state.abilities[ab1] !== undefined){
            const old = state.abilities[ab1];
            state.abilities[ab1] = Math.min(20, old + 2);
            toast('\u2b06\ufe0f ' + ab1 + ': ' + old + ' \u2192 ' + state.abilities[ab1] + ' (+2)');
          }
        } else if(chosenIdx === 1){
          const ab1 = state.levelupChoices[choiceKey + '_ab1'];
          const ab2 = state.levelupChoices[choiceKey + '_ab2'];
          if(ab1 && state.abilities[ab1] !== undefined){
            const old = state.abilities[ab1];
            state.abilities[ab1] = Math.min(20, old + 1);
            toast('\u2b06\ufe0f ' + ab1 + ': ' + old + ' \u2192 ' + state.abilities[ab1] + ' (+1)');
          }
          if(ab2 && state.abilities[ab2] !== undefined){
            const old = state.abilities[ab2];
            state.abilities[ab2] = Math.min(20, old + 1);
            toast('\u2b06\ufe0f ' + ab2 + ': ' + old + ' \u2192 ' + state.abilities[ab2] + ' (+1)');
          }
        }
      }
    });
  }

  refreshHPDisplay();
  renderSkills();
  renderSaves();
  renderAbilityScores();
  updateSneakLabel();
  renderClassResources();
  saveData();
  // Ververs de level up wizard zodat het volgende level direct zichtbaar is
  setTimeout(() => renderLevelUp(), 50);

  // Auto-refresh: voeg nieuwe class features voor dit level automatisch toe
  // (cls is al gedeclareerd bovenaan deze functie)
  if(cls && CLASS_FEATURES_2024[cls] && CLASS_FEATURES_2024[cls][newLevel]){
    const newFeatures = CLASS_FEATURES_2024[cls][newLevel];
    newFeatures.forEach(feature => {
      const exists = state.features.class.some(f => f.name === feature.name);
      if(!exists){
        state.features.class.push({ ...feature, uses: feature.maxUses || 0 });
      }
    });
    renderFeatures();
    const names = newFeatures.map(f => f.name).join(', ');
    toast(`&#x1F389; Level Up! Nu level ${newLevel}. +${hpGain} HP max.<br>&#x2728; Nieuwe features: ${names}`);
  } else {
    toast('&#x1F389; Level Up! Nu level ' + newLevel + '. +' + hpGain + ' HP max.');
  }

  // Verwerk subklasse keuze uit de level-up wizard
  const clsDataLU = (typeof getClassData === 'function') ? getClassData(state.charClass) : null;
  const subclassLevelLU = clsDataLU ? clsDataLU.subclassLevel : 3;
  if(newLevel === subclassLevelLU){
    const subKey = newLevel + '_subclass';
    const chosenIdx = state.levelupChoices[subKey];
    if(chosenIdx !== undefined){
      const clsSubs = clsDataLU ? clsDataLU.subclasses : (SUBCLASSES_2024[state.charClass] || []);
      const chosenSub = clsSubs[chosenIdx];
      if(chosenSub){
        state.charSubclass = chosenSub;
        const subSel = document.getElementById('char-subclass');
        if(subSel){ updateSubclassOptions(); subSel.value = chosenSub; }
        state.features.subclass = [];
        if(SUBCLASS_FEATURES_2024[chosenSub] && SUBCLASS_FEATURES_2024[chosenSub][newLevel]){
          SUBCLASS_FEATURES_2024[chosenSub][newLevel].forEach(feature => {
            state.features.subclass.push({ ...feature, uses: feature.maxUses || 0 });
          });
        }
        renderFeatures();
        toast('&#x2728; Subklasse: ' + chosenSub + ' gekozen! Features geladen in Features tab.');
      }
    }
  } else {
    // Niet het subklasse-level: voeg nieuwe subklasse features toe voor huidig level
    const curSub = state.charSubclass;
    if(curSub && SUBCLASS_FEATURES_2024[curSub] && SUBCLASS_FEATURES_2024[curSub][newLevel]){
      SUBCLASS_FEATURES_2024[curSub][newLevel].forEach(feature => {
        const exists = state.features.subclass.some(f => f.name === feature.name);
        if(!exists) state.features.subclass.push({ ...feature, uses: feature.maxUses || 0 });
      });
      renderFeatures();
      toast('&#x2728; ' + curSub + ': nieuwe features ontgrendeld op level ' + newLevel + '!');
    }
  }

  saveData();
  // Ververs de level up wizard zodat het volgende level direct zichtbaar is
  setTimeout(() => renderLevelUp(), 100);
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   HEADER
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function updateHeader(){
  const name=document.getElementById('char-name')?.value||'Karakter';
  const cls=document.getElementById('char-class')?.value||'';
  const species=document.getElementById('char-species')?.value||'';
  const nameEl=document.getElementById('header-name');
  const subEl=document.getElementById('header-subtitle');
  if(nameEl) nameEl.textContent=name;
  const sub=[species,cls].filter(Boolean).join(' ');
  if(subEl) subEl.innerHTML=`${sub?sub+' &middot; ':''}Level <span id="header-level">${state.level}</span>`;
}

function updateInitiative(){
  const dexMod=getMod(state.abilities.DEX);
  const featBonus=getFeatBonus('initiative');
  const total=dexMod+featBonus;
  const el=document.getElementById('disp-init');
  if(el) el.textContent=(total>=0?'+':'')+total;
  // Feat badge
  const badge=document.getElementById('init-feat-badge');
  if(badge){
    if(featBonus!==0){
      badge.textContent='('+getFeatBonusLabels('initiative').join(', ')+')';
      badge.style.display='';
    } else { badge.style.display='none'; }
  }
}

function updateLevel(){
  const lvl=parseInt(state.level||1);
  const dispEl=document.getElementById('char-level-display');
  if(dispEl) dispEl.textContent=lvl;
  const hlEl=document.getElementById('header-level');
  if(hlEl) hlEl.textContent=lvl;
  const pb=getProfBonus();
  const pbEl=document.getElementById('prof-bonus'); if(pbEl) pbEl.textContent='+'+pb;
  renderSkills(); renderSaves(); renderPassiveScores(); updateSneakLabel(); updateInitiative(); updateSpellStats(); renderQuickRolls();
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
//   TABS
// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
function switchTab(name){
  // Verberg alle panels (inclusief overlay panels)
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  const panel=document.getElementById('tab-'+name);
  if(panel) panel.classList.add('active');
  // Markeer actieve tab-knop (alleen de 4 hoofdtabs hebben knoppen)
  document.querySelectorAll('.tab-btn').forEach(b=>{ if(b.getAttribute('onclick')?.includes("'"+name+"'")) b.classList.add('active'); });
  // Render logica per tab
  if(name==='actie' || name==='combat') { updateClassSpecificSections(); renderClassResources(); renderFeatResources(); renderActiveEffects(); renderInitiative(); }
  if(name==='karakter' || name==='stats') { renderActiveEffects(); renderFeatures(); }
  if(name==='levelup') renderLevelUp();
  if(name==='dice') renderQuickRolls();
  if(name==='spells') { renderSpells(); renderSpellSlots(); }
  if(name==='inventory') { renderInventory && renderInventory(); }
  _currentTab = name;
  updateStickyHP();
  window.scrollTo({top:0});
}

// Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
// ════════════════════════════════════════════════════
//   TALEN TAG-PICKER
// ════════════════════════════════════════════════════

// Zorg dat state.languageList altijd een array is
// Migratie: oude string "Common, Elvish" → array ['Common','Elvish']
function getLanguageList(){
  if(Array.isArray(state.languageList)) return state.languageList;
  // Migreer vanuit oude string (state.languages)
  const old = state.languages || '';
  if(old.trim()){
    return old.split(',').map(s=>s.trim()).filter(Boolean);
  }
  return [];
}

function renderLanguageTags(){
  const container = document.getElementById('language-tags');
  if(!container) return;
  const list = getLanguageList();
  container.innerHTML = list.map((lang, i) =>
    `<span style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px 3px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:12px;font-family:var(--font-body);font-size:0.85rem;color:var(--text);">
      ${lang}
      <button onclick="removeLanguageTag(${i})" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-size:0.9rem;line-height:1;padding:0 2px;" title="Verwijder">&times;</button>
    </span>`
  ).join('');
}

function addLanguageTag(lang){
  if(!lang || !lang.trim()) return;
  lang = lang.trim();
  if(!Array.isArray(state.languageList)) state.languageList = getLanguageList();
  // Geen duplicaten
  if(state.languageList.some(l => l.toLowerCase() === lang.toLowerCase())) return;
  state.languageList.push(lang);
  // Sync ook state.languages string voor backward compatibility
  state.languages = state.languageList.join(', ');
  renderLanguageTags();
  saveData();
}

function removeLanguageTag(idx){
  if(!Array.isArray(state.languageList)) state.languageList = getLanguageList();
  state.languageList.splice(idx, 1);
  state.languages = state.languageList.join(', ');
  renderLanguageTags();
  saveData();
}

// ════════════════════════════════════════════════════
//   INITIATIVE TRACKER
// ════════════════════════════════════════════════════

function renderInitiative(){
  const container = document.getElementById('initiative-list');
  if(!container) return;
  if(!state.initiativeList) state.initiativeList = [];
  const list = [...state.initiativeList].sort((a,b) => b.value - a.value);

  if(!list.length){
    container.innerHTML = '<div style="font-family:var(--font-body);font-size:0.85rem;color:var(--text-muted);font-style:italic;padding:4px 0;">Geen combatanten — voeg toe of gooi initiatief.</div>';
    return;
  }

  container.innerHTML = list.map((c, i) => {
    const isActive = state.initiativeActive === c.id;
    const isPlayer = c.isPlayer;
    return `<div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:5px;border:1px solid ${isActive ? 'var(--accent-gold)' : 'var(--border)'};background:${isActive ? 'color-mix(in srgb, var(--accent-gold) 10%, var(--surface))' : 'var(--surface2)'};">
      <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;min-width:32px;text-align:center;color:${isPlayer ? 'var(--accent2)' : 'var(--text)'};">${c.value}</div>
      <div style="flex:1;font-family:var(--font-body);font-size:0.95rem;${isPlayer?'font-weight:600;color:var(--accent2);':''}">
        ${isPlayer ? '&#x1F9D9; ' : ''}${c.name}
        ${isActive ? '<span style="font-family:var(--font-display);font-size:0.55rem;letter-spacing:0.08em;color:var(--accent-gold);margin-left:6px;">&#x25B6; AAN DE BEURT</span>' : ''}
      </div>
      <button onclick="setInitiativeActive('${c.id}')" style="font-family:var(--font-display);font-size:0.55rem;letter-spacing:0.06em;padding:3px 8px;border:1px solid var(--border);border-radius:3px;background:${isActive?'var(--accent-gold)':'var(--surface)'};color:${isActive?'white':'var(--text-muted)'};cursor:pointer;">&#x25B6;</button>
      <button onclick="removeInitiativeCombatant('${c.id}')" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-size:0.9rem;padding:2px 4px;" title="Verwijder">&times;</button>
    </div>`;
  }).join('');
}

function rollMyInitiative(){
  const dexMod = getMod(state.abilities.DEX);
  const roll = Math.floor(Math.random() * 20) + 1;
  const total = roll + dexMod;
  const charName = state.charName || 'Mijn karakter';
  if(!state.initiativeList) state.initiativeList = [];
  // Vervang bestaande speler-entry als die er al is
  state.initiativeList = state.initiativeList.filter(c => !c.isPlayer);
  state.initiativeList.push({ id: 'player', name: charName, value: total, isPlayer: true });
  saveData();
  renderInitiative();
  toast(`&#x26A1; Initiative: d20(${roll}) + DEX(${dexMod>=0?'+'+dexMod:dexMod}) = <strong>${total}</strong>`);
}

function addInitiativeCombatant(){
  const nameEl = document.getElementById('initiative-name-input');
  const valEl = document.getElementById('initiative-value-input');
  const name = nameEl?.value.trim();
  const value = parseInt(valEl?.value);
  if(!name) { toast('&#x26A0;&#xFE0F; Voer een naam in.'); return; }
  if(isNaN(value)) { toast('&#x26A0;&#xFE0F; Voer een getal in voor initiatief.'); return; }
  if(!state.initiativeList) state.initiativeList = [];
  state.initiativeList.push({ id: 'c_' + Date.now(), name, value, isPlayer: false });
  if(nameEl) nameEl.value = '';
  if(valEl) valEl.value = '';
  saveData();
  renderInitiative();
}

function removeInitiativeCombatant(id){
  if(!state.initiativeList) return;
  state.initiativeList = state.initiativeList.filter(c => c.id !== id);
  if(state.initiativeActive === id) state.initiativeActive = null;
  saveData();
  renderInitiative();
}

function setInitiativeActive(id){
  state.initiativeActive = state.initiativeActive === id ? null : id;
  saveData();
  renderInitiative();
}

function clearInitiative(){
  state.initiativeList = [];
  state.initiativeActive = null;
  saveData();
  renderInitiative();
}

// ════════════════════════════════════════════════════
//   STICKY HP BAR (mobiel)
// ════════════════════════════════════════════════════
let _currentTab = 'stats';

function updateStickyHP(){
  const bar = document.getElementById('sticky-hp-bar');
  if(!bar) return;
  // Alleen tonen in combat tab op mobiel (CSS verbergt op desktop al)
  if(_currentTab !== 'combat'){
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');

  const cur = document.getElementById('sticky-hp-current');
  const maxEl = document.getElementById('sticky-hp-max');
  const fill = document.getElementById('sticky-hp-fill');
  if(cur) cur.textContent = state.hpCurrent;
  if(maxEl) maxEl.textContent = state.hpMax;
  if(fill){
    const pct = Math.max(0, Math.min(100, (state.hpCurrent / state.hpMax) * 100));
    fill.style.width = pct + '%';
    fill.className = 'sticky-hp-fill' + (pct > 50 ? '' : pct > 25 ? ' mid' : ' low');
  }
}

function stickyChangeHP(dir){
  const delta = parseInt(document.getElementById('sticky-hp-delta')?.value || 1);
  const old = state.hpCurrent;
  const oldTemp = state.tempHp || 0;
  if(!state.hpUndoStack) state.hpUndoStack = [];
  state.hpUndoStack.push({hp: old, temp: oldTemp});
  if(state.hpUndoStack.length > 10) state.hpUndoStack.shift();

  if(dir < 0){
    let remaining = delta;
    if(state.tempHp > 0){
      const tempAbsorbed = Math.min(state.tempHp, remaining);
      state.tempHp -= tempAbsorbed;
      remaining -= tempAbsorbed;
      const tempEl = document.getElementById('stat-temp-hp');
      if(tempEl) tempEl.value = state.tempHp;
    }
    state.hpCurrent = Math.max(0, state.hpCurrent - remaining);
  } else {
    state.hpCurrent = Math.min(state.hpMax, state.hpCurrent + delta);
  }

  const mainDelta = document.getElementById('hp-delta');
  if(mainDelta) mainDelta.value = delta;
  const undoBtn = document.getElementById('hp-undo-btn');
  if(undoBtn) undoBtn.disabled = false;
  logHP((dir<0?`-${delta} schade`:`+${delta} healing`)+`: ${old} \u2192 ${state.hpCurrent}`);
  refreshHPDisplay(dir < 0 ? 'damage' : 'heal');
  updateStickyHP();
  saveData();
  if(state.hpCurrent === 0) toast('\u26A0\uFE0F 0 HP! Death saving throws!');
}

// switchTab update nu direct _currentTab en updateStickyHP (geïntegreerd in de hoofdfunctie hierboven)

// Initialiseer bij laden
document.addEventListener('DOMContentLoaded', () => {
  updateStickyHP();
  // Event delegation voor tool-rol knoppen (data-attributen, geen onclick)
  document.addEventListener('click', function(e){
    const btn = e.target.closest('.tool-roll-btn');
    if(btn){
      e.stopPropagation();
      rollToolAction(btn.dataset.tool, btn.dataset.action, parseInt(btn.dataset.dc), btn.dataset.ability);
    }
  });

  // Extra render om zeker te stellen dat actie-economie emblems zichtbaar zijn na DOM-load
  if(typeof renderActionEconomy === 'function') renderActionEconomy();
  if(typeof populateWeaponPicker === 'function') populateWeaponPicker();
  // Vul inventory categorie-filter vanuit ITEMS_DATABASE
  const catSel = document.getElementById('inv-cat-filter');
  if(catSel && typeof ITEMS_CATEGORIES !== 'undefined'){
    ITEMS_CATEGORIES.forEach(cat => {
      const o = document.createElement('option');
      o.value = cat; o.textContent = cat;
      catSel.appendChild(o);
    });
  }
});

// ════════════════════════════════════════════════════
//   VALIDATIELAAG
// ════════════════════════════════════════════════════
function renderValidation(){
  const banner = document.getElementById('validation-banner');
  if(!banner) return;

  // Lees altijd live uit DOM zodat state-timing geen rol speelt
  const name       = document.getElementById('char-name')?.value?.trim() || state.charName || '';
  const cls        = document.getElementById('char-class')?.value || state.charClass || '';
  const species    = document.getElementById('char-species')?.value || state.charSpecies || '';
  const background = document.getElementById('char-background')?.value || state.charBackground || '';

  const issues = [];
  if(!name || name === 'Naamloos Karakter')
    issues.push('<strong>Naam ontbreekt</strong> — vul een karakternaam in bij Karakter Info.');
  if(!cls)
    issues.push('<strong>Klasse ontbreekt</strong> — kies een klasse bij Karakter Info.');
  if(!species)
    issues.push('<strong>Ras ontbreekt</strong> — kies een ras bij Karakter Info.');
  if(!background)
    issues.push('<strong>Achtergrond ontbreekt</strong> — kies een achtergrond bij Karakter Info.');
  if(cls && state.level){
    const CASTER_CLASSES = ['Bard','Cleric','Druid','Sorcerer','Wizard','Paladin','Ranger','Warlock'];
    if(CASTER_CLASSES.includes(cls)){
      const totalSlots = Object.values(state.spellSlots||{}).reduce((sum,s)=>sum+(s.max||0),0);
      if(totalSlots === 0)
        issues.push(`<strong>Geen spell slots</strong> — ${cls} level ${state.level} zou spell slots moeten hebben. Stel ze in via de Spreuken-tab.`);
    }
  }
  if(issues.length === 0){ banner.style.display='none'; return; }
  banner.style.display = 'block';
  banner.innerHTML = `<div class="val-title">&#x26A0;&#xFE0F; KARAKTERBLAD INCOMPLEET</div><ul>${issues.map(i=>`<li>${i}</li>`).join('')}</ul>`;
}

// ════════════════════════════════════════════════════
//   ARMOR & AC BEREKENING
// ════════════════════════════════════════════════════
function onArmorChange(armorName){
  state.selectedArmor = armorName;
  state.shieldEquipped = document.getElementById('shield-checkbox')?.checked || false;
  updateAC();
  saveData();
}

function updateAC(){
  const armor = ARMOR_DATA.find(a => a.name === state.selectedArmor);
  const dexMod = getMod(state.abilities.DEX || 10);
  const strScore = state.abilities.STR || 10;
  const shield = state.shieldEquipped ? 2 : 0;
  const cls = state.charClass || '';

  // Medium Armor Master: DEX cap +3 ipv +2
  const medDexCapBonus = getFeatBonus('medium_dex_cap');

  let ac = 10 + dexMod + shield; // fallback

  if(armor){
    if(armor.type === 'heavy'){
      ac = armor.baseAC + shield;
    } else if(armor.type === 'medium'){
      const cap = (armor.dexCap || 2) + medDexCapBonus;
      ac = armor.baseAC + Math.min(dexMod, cap) + shield;
    } else {
      // light of none
      ac = armor.baseAC + dexMod + shield;
    }

    // Unarmored Defense: Barbarian (10+STR+DEX+shield), Monk (10+DEX+WIS)
    if(!armor || armor.type === 'none'){
      if(cls === 'Barbarian'){
        const strMod = getMod(state.abilities.STR || 10);
        ac = 10 + dexMod + strMod + shield;
      } else if(cls === 'Monk'){
        const wisMod = getMod(state.abilities.WIS || 10);
        ac = 10 + dexMod + wisMod;
      }
    }
  }

  // Dual Wielder: +1 AC als je twee wapens draagt
  const dualWieldBonus = getFeatBonus('ac_dual_wield');
  if(dualWieldBonus > 0){
    // Heuristiek: speler heeft 2+ wapens ingesteld
    const wpnCount = (state.weapons || []).filter(w => w.name && w.name.trim()).length;
    if(wpnCount >= 2) ac += dualWieldBonus;
  }

  // Update display
  const dispAC = document.getElementById('disp-ac');
  if(dispAC) dispAC.textContent = ac;

  // Update state (ook voor collectFormData)
  state.ac = ac;

  // Feat indicator
  const featNote = document.getElementById('ac-feat-note');
  if(featNote){
    const labels = [];
    if(medDexCapBonus > 0 && armor && armor.type === 'medium') labels.push('Medium Armor Master: DEX cap +3');
    if(dualWieldBonus > 0 && (state.weapons||[]).filter(w=>w.name&&w.name.trim()).length>=2) labels.push('Dual Wielder: +1 AC');
    featNote.textContent = labels.length ? labels.join(' · ') : '';
    featNote.style.display = labels.length ? '' : 'none';
  }

  // Proficiency waarschuwing
  showArmorWarning(armor, strScore, cls);
}

function showArmorWarning(armor, strScore, cls){
  const warning = document.getElementById('armor-warning');
  if(!warning) return;

  const msgs = [];

  if(armor && armor.type !== 'none'){
    // Proficiency check
    const profs = CLASS_ARMOR_PROF[cls] || null;
    if(profs !== null && !profs.includes(armor.type)){
      const typeLabel = armor.type === 'light' ? 'Light' : armor.type === 'medium' ? 'Medium' : 'Heavy';
      msgs.push(`⚠️ ${cls} heeft geen ${typeLabel} Armor proficiency — disadvantage op ability checks, saves en attack rolls.`);
    }

    // Schild proficiency
    if(state.shieldEquipped && profs !== null && !profs.includes('shield')){
      msgs.push(`⚠️ ${cls} heeft geen Shield proficiency.`);
    }

    // STR requirement
    if(armor.strReq > 0 && strScore < armor.strReq){
      msgs.push(`⚠️ ${armor.name} vereist STR ${armor.strReq} — jouw speed is −10 ft.`);
    }
  }

  if(msgs.length > 0){
    warning.style.display = 'block';
    warning.innerHTML = msgs.join('<br>');
  } else {
    warning.style.display = 'none';
  }
}

function restoreArmorUI(){
  const sel = document.getElementById('armor-select');
  const chk = document.getElementById('shield-checkbox');
  if(sel) sel.value = state.selectedArmor || '';
  if(chk) chk.checked = state.shieldEquipped || false;
  updateAC();
}

// ════════════════════════════════════════════════════
//   FEAT BONUS BADGES — update alle visuele indicatoren
// ════════════════════════════════════════════════════
function updateFeatBonuses(){
  // Initiative badge (wordt al bijgewerkt in updateInitiative)
  updateInitiative();

  // Speed badge
  const speedBadge = document.getElementById('speed-feat-badge');
  const speedBonus = getFeatBonus('speed');
  if(speedBadge){
    if(speedBonus > 0){
      speedBadge.textContent = `+${speedBonus} ft (Speedy)`;
      speedBadge.style.display = '';
    } else {
      speedBadge.style.display = 'none';
    }
  }

  // HP badge (Tough: +2 per level) — informatief, de daadwerkelijke HP wordt bij
  // level-up meegeteld en bij feat-toevoeging/verwijdering bijgewerkt via applyToughBonus()
  const hpBadge = document.getElementById('hp-feat-badge');
  const hpPerLevel = getFeatBonus('hp_per_level');
  if(hpBadge){
    if(hpPerLevel > 0){
      const lvl = parseInt(state.level || 1);
      hpBadge.textContent = `Tough: +${hpPerLevel * lvl} HP inbegrepen`;
      hpBadge.style.display = '';
    } else {
      hpBadge.style.display = 'none';
    }
  }

  // Passive scores kaart
  renderPassiveScores();

  // AC wordt bijgewerkt via updateAC() (Dual Wielder, Medium Armor Master)
  updateAC();

  // GWM/Sharpshooter worden afgehandeld in Quick Rolls
  renderQuickRolls();
  renderWeapons();
}

// Tough feat: pas HP max aan wanneer de feat wordt toegevoegd of verwijderd.
// Wordt aangeroepen vanuit saveFeatureModal/deleteCurrentFeature.
function applyToughBonus(added){
  const lvl = parseInt(state.level || 1);
  const delta = 2 * lvl; // Tough = +2 HP per level
  if(added){
    state.hpMax += delta;
    state.hpCurrent += delta;
    toast(`&#x1F4AA; Tough: +${delta} HP toegevoegd (${lvl} levels &times; 2)!`);
  } else {
    state.hpMax = Math.max(1, state.hpMax - delta);
    state.hpCurrent = Math.min(state.hpCurrent, state.hpMax);
    toast(`&#x1F4AA; Tough verwijderd: &minus;${delta} HP.`);
  }
  const hpMaxInput = document.getElementById('stat-hp-max');
  if(hpMaxInput) hpMaxInput.value = state.hpMax;
  refreshHPDisplay();
  saveData();
}
