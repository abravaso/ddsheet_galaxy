// ════════════════════════════════════════════════════
//   SETTINGS & THEME
// ════════════════════════════════════════════════════
function openSettings(){
  renderCharacterSlots();
  // Sync exhaustion toggle
  const isExhOn=state.showExhaustion!==false;
  const optOn=document.getElementById('exhaustion-opt-on');
  const optOff=document.getElementById('exhaustion-opt-off');
  if(optOn) optOn.classList.toggle('selected', isExhOn);
  if(optOff) optOff.classList.toggle('selected', !isExhOn);
  // Sync active effects toggle
  const isAEOn=state.showActiveEffects!==false;
  const aeOn=document.getElementById('activeeffects-opt-on');
  const aeOff=document.getElementById('activeeffects-opt-off');
  if(aeOn) aeOn.classList.toggle('selected', isAEOn);
  if(aeOff) aeOff.classList.toggle('selected', !isAEOn);
  // Sync spells tab toggle
  const isSpellsOn=state.showSpellsTab!==false;
  const stOn=document.getElementById('spellstab-opt-on');
  const stOff=document.getElementById('spellstab-opt-off');
  if(stOn) stOn.classList.toggle('selected', isSpellsOn);
  if(stOff) stOff.classList.toggle('selected', !isSpellsOn);
  // Sync electrum toggle
  const isEPOn=state.showElectrum===true;
  const epOn=document.getElementById('electrum-opt-on');
  const epOff=document.getElementById('electrum-opt-off');
  if(epOn) epOn.classList.toggle('selected', isEPOn);
  if(epOff) epOff.classList.toggle('selected', !isEPOn);
  // Sync CP/PP toggle
  const isCPPPOn=state.showCPPP===true;
  const cpppOn=document.getElementById('cppp-opt-on');
  const cpppOff=document.getElementById('cppp-opt-off');
  if(cpppOn) cpppOn.classList.toggle('selected', isCPPPOn);
  if(cpppOff) cpppOff.classList.toggle('selected', !isCPPPOn);
  // Sync mastery toggle
  const isMasteryOn=state.showMastery!==false;
  const mOn=document.getElementById('mastery-opt-on');
  const mOff=document.getElementById('mastery-opt-off');
  if(mOn) mOn.classList.toggle('selected', isMasteryOn);
  if(mOff) mOff.classList.toggle('selected', !isMasteryOn);
  // Sync death saves toggle
  const isDSOn=state.showDeathSaves!==false;
  const dsOn=document.getElementById('deathsaves-opt-on');
  const dsOff=document.getElementById('deathsaves-opt-off');
  if(dsOn) dsOn.classList.toggle('selected', isDSOn);
  if(dsOff) dsOff.classList.toggle('selected', !isDSOn);
  // Sync background features toggle
  const isBGFOn=state.showBackgroundFeatures!==false;
  const bgfOn=document.getElementById('bgfeatures-opt-on');
  const bgfOff=document.getElementById('bgfeatures-opt-off');
  if(bgfOn) bgfOn.classList.toggle('selected', isBGFOn);
  if(bgfOff) bgfOff.classList.toggle('selected', !isBGFOn);
  // Sync beurt tracker toggle (default UIT)
  const isBeurtOn=state.showBeurt===true;
  const bOn=document.getElementById('beurt-opt-on');
  const bOff=document.getElementById('beurt-opt-off');
  if(bOn) bOn.classList.toggle('selected', isBeurtOn);
  if(bOff) bOff.classList.toggle('selected', !isBeurtOn);
  // Sync initiative tracker toggle (default UIT)
  const isInitOn=state.showInitiative===true;
  const iOn=document.getElementById('initiative-opt-on');
  const iOff=document.getElementById('initiative-opt-off');
  if(iOn) iOn.classList.toggle('selected', isInitOn);
  if(iOff) iOff.classList.toggle('selected', !isInitOn);
  // Sync theme
  document.querySelectorAll('.setting-opt[onclick^="setTheme"]').forEach(el=>{
    el.classList.toggle('selected', el.textContent.includes(state.theme==='dark'?'Dungeon':'Perkament'));
  });
  document.getElementById('settings-modal').classList.add('open');
}

function setShowActiveEffects(visible, el){
  state.showActiveEffects=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  renderActiveEffects();
  saveData();
}

function setShowSpellsTab(visible, el){
  state.showSpellsTab=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applySpellsTabVisibility();
  saveData();
}

function applySpellsTabVisibility(){
  const btn=document.getElementById('tab-btn-spells');
  const panel=document.getElementById('tab-spells');
  // Klassen die spreuken kunnen casten (PHB 2024)
  const CASTER_CLASSES=['Bard','Cleric','Druid','Paladin','Ranger','Sorcerer','Warlock','Wizard'];
  const cls = state.charClass || '';
  const isCaster = CASTER_CLASSES.includes(cls);
  // Handmatige override in instellingen heeft prioriteit
  // Als showSpellsTab expliciet true: altijd tonen
  // Als showSpellsTab expliciet false: altijd verbergen
  // Als showSpellsTab undefined (geen handmatige keuze): auto op basis van klasse
  let visible;
  if(state.showSpellsTab === true) visible = true;
  else if(state.showSpellsTab === false) visible = false;
  else visible = isCaster; // auto
  if(btn) btn.style.display=visible?'':'none';
  if(panel&&!visible&&panel.classList.contains('active')){
    switchTab('karakter');
  }
}

function setShowElectrum(visible, el){
  state.showElectrum=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyElectrumVisibility();
  saveData();
}

function applyElectrumVisibility(){
  const col=document.getElementById('coin-ep-col');
  if(col) col.style.display=state.showElectrum===true?'':'none';
}

function setShowCPPP(visible, el){
  state.showCPPP=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyCPPPVisibility();
  saveData();
}

function applyCPPPVisibility(){
  const show=state.showCPPP===true;
  const cp=document.getElementById('coin-cp-col');
  const pp=document.getElementById('coin-pp-col');
  if(cp) cp.style.display=show?'':'none';
  if(pp) pp.style.display=show?'':'none';
}

function setShowMastery(visible, el){
  state.showMastery=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyMasteryVisibility();
  saveData();
}

function applyMasteryVisibility(){
  const visible=state.showMastery!==false;
  // Kolom header
  const hdr=document.getElementById('mastery-col-header');
  if(hdr) hdr.style.display=visible?'':'none';
  // Alle mastery cellen in de wapentabel
  document.querySelectorAll('.weapon-mastery-cell').forEach(td=>{ td.style.display=visible?'':'none'; });
}

function setShowBackgroundFeatures(visible, el){
  state.showBackgroundFeatures=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyBackgroundFeaturesVisibility();
  saveData();
}

function applyBackgroundFeaturesVisibility(){
  const visible=state.showBackgroundFeatures!==false;
  const card=document.getElementById('background-features-card');
  if(card) card.style.display=visible?'':'none';
  const btn=document.getElementById('add-background-btn');
  if(btn) btn.style.display=visible?'':'none';
}

function setShowDeathSaves(visible, el){
  state.showDeathSaves=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyDeathSavesVisibility();
  saveData();
}

function applyDeathSavesVisibility(){
  const card=document.getElementById('death-saves-card');
  if(card) card.style.display=state.showDeathSaves!==false?'':'none';
}

function setShowExhaustion(visible, el){
  state.showExhaustion=visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  renderExhaustion();
  saveData();
}
function closeSettings(){ document.getElementById('settings-modal').classList.remove('open'); }

function setShowBeurt(visible, el){
  state.showBeurt = visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyBeurtVisibility();
  saveData();
}
function applyBeurtVisibility(){
  const card = document.getElementById('action-economy-card');
  if(card) card.style.display = state.showBeurt === true ? '' : 'none';
}

function setShowInitiative(visible, el){
  state.showInitiative = visible;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  applyInitiativeVisibility();
  saveData();
}
function applyInitiativeVisibility(){
  const card = document.getElementById('initiative-card');
  if(card) card.style.display = state.showInitiative === true ? '' : 'none';
}



function setTheme(theme,el){
  state.theme=theme;
  el.closest('.setting-options').querySelectorAll('.setting-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected'); applyTheme(theme); saveData();
}

function applyTheme(theme){
  if(theme==='dark'){
    document.documentElement.style.setProperty('--bg','#1a1612');
    document.documentElement.style.setProperty('--surface','#242018');
    document.documentElement.style.setProperty('--surface2','#2e281e');
    document.documentElement.style.setProperty('--border','#4a3e2a');
    document.documentElement.style.setProperty('--border-dark','#6b5a3e');
    document.documentElement.style.setProperty('--text','#f0e8d5');
    document.documentElement.style.setProperty('--text-muted','#9a8a6a');
  } else {
    document.documentElement.style.setProperty('--bg','#f5f0e8');
    document.documentElement.style.setProperty('--surface','#ffffff');
    document.documentElement.style.setProperty('--surface2','#f9f6f0');
    document.documentElement.style.setProperty('--border','#c8b89a');
    document.documentElement.style.setProperty('--border-dark','#8b6f47');
    document.documentElement.style.setProperty('--text','#1a1208');
    document.documentElement.style.setProperty('--text-muted','#6b5a3e');
  }
}

function resetAllData(){
  if(confirm('Weet je zeker dat je het huidige karakter wil resetten?')){
    const key = getCurrentCharKey();
    localStorage.removeItem(key);
    // Verwijder het karakter uit de index (i.p.v. alleen hernoemen)
    let idx = getCharacterIndex();
    idx = idx.filter(c => c.key !== key);
    // Als er nog andere karakters zijn, switch naar het eerste
    if(idx.length > 0){
      saveCharacterIndex(idx);
      localStorage.setItem(CHAR_CURRENT_KEY, idx[0].key);
    } else {
      // Geen karakters meer — maak een schone default aan
      idx = [{key: DEFAULT_CHAR_KEY, name: 'Nieuw Karakter'}];
      saveCharacterIndex(idx);
      localStorage.setItem(CHAR_CURRENT_KEY, DEFAULT_CHAR_KEY);
      localStorage.removeItem(DEFAULT_CHAR_KEY);
    }
    // Reset armor fields explicitly in state before reload
    state.selectedArmor = '';
    state.shieldEquipped = false;
    location.reload();
  }
}

// ════════════════════════════════════════════════════
//   MULTI-CHARACTER
// ════════════════════════════════════════════════════
const CHAR_INDEX_KEY='dnd-character-index';
const CHAR_CURRENT_KEY='dnd-current-character';
const DEFAULT_CHAR_KEY='dnd-char-default';

function getCurrentCharKey(){ return localStorage.getItem(CHAR_CURRENT_KEY)||DEFAULT_CHAR_KEY; }

function getCharacterIndex(){
  try{ return JSON.parse(localStorage.getItem(CHAR_INDEX_KEY))||[{key:DEFAULT_CHAR_KEY,name:'Nieuw Karakter'}]; }
  catch(e){ return [{key:DEFAULT_CHAR_KEY,name:'Nieuw Karakter'}]; }
}

function saveCharacterIndex(idx){ localStorage.setItem(CHAR_INDEX_KEY,JSON.stringify(idx)); }

function saveCharacterSlot(){
  collectFormData();
  const name=state.charName||'Naamloos Karakter';
  const key=getCurrentCharKey();
  const idx=getCharacterIndex();
  const existing=idx.find(c=>c.key===key);
  if(existing) existing.name=name;
  else idx.push({key,name});
  saveCharacterIndex(idx);
  localStorage.setItem(key,JSON.stringify(state));
  renderCharacterSlots();
  toast('&#x1F4BE; '+name+' opgeslagen!');
}

function promptNewCharacter(){
  closeSettings();
  openOnboarding();
}

function switchToCharacter(key){ saveData(); localStorage.setItem(CHAR_CURRENT_KEY,key); location.reload(); }

function deleteCharacter(key){
  const idx=getCharacterIndex();
  if(idx.length<=1){ toast('Kan laatste karakter niet verwijderen.'); return; }
  if(!confirm('Verwijder dit karakter?')) return;
  const newIdx=idx.filter(c=>c.key!==key);
  saveCharacterIndex(newIdx);
  localStorage.removeItem(key);
  if(getCurrentCharKey()===key) localStorage.setItem(CHAR_CURRENT_KEY,newIdx[0].key);
  location.reload();
}

function renderCharacterSlots(){
  const container=document.getElementById('character-slots');
  if(!container) return;
  const idx=getCharacterIndex();
  const curKey=getCurrentCharKey();
  container.innerHTML='';
  idx.forEach(char=>{
    const isActive=char.key===curKey;
    const div=document.createElement('div');
    div.style.cssText=`display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:4px;border:1px solid var(--border);background:${isActive?'var(--text)':'var(--surface2)'};cursor:pointer;`;
    div.innerHTML=`<span style="font-family:var(--font-display);font-size:0.75rem;flex:1;color:${isActive?'var(--accent-gold)':'var(--text)'};">${isActive?'&#x25B6; ':''}${char.name}</span>${isActive?'<span style="font-family:var(--font-display);font-size:0.6rem;color:rgba(245,240,232,0.5);">ACTIEF</span>':`<button onclick="event.stopPropagation();switchToCharacter('${char.key}')" style="font-family:var(--font-display);font-size:0.65rem;background:var(--accent2);color:white;border:none;border-radius:3px;padding:2px 8px;cursor:pointer;">Laden</button><button onclick="event.stopPropagation();deleteCharacter('${char.key}')" style="font-size:0.75rem;background:none;border:none;color:var(--text-muted);cursor:pointer;">&#x2715;</button>`}`;
    container.appendChild(div);
  });
}

// ════════════════════════════════════════════════════
//   SAVE / LOAD
// ════════════════════════════════════════════════════
function collectFormData(){
  const g=(id,key)=>{ const el=document.getElementById(id); if(el) state[key]=el.value; };
  g('char-name','charName'); g('char-class','charClass'); g('char-subclass','charSubclass');
  g('char-species','charSpecies'); g('char-background','charBackground');
  g('char-alignment','charAlignment'); g('char-player','charPlayer');
  g('stat-speed','speed'); g('stat-ac','ac');
  g('notes-session','notesSession'); g('notes-campaign','notesCampaign'); g('notes-todo','notesTodo');
  g('personality-field','personality'); g('tools-field','tools');
  g('spell-notes','spellNotes'); g('prof-weapons','profWeapons'); g('prof-armor','profArmor');
  ['cp','sp','ep','gp','pp'].forEach(c=>{ const el=document.getElementById('coin-'+c); if(el) state.coins[c]=parseInt(el.value)||0; });
  state.hpMax=parseInt(document.getElementById('stat-hp-max')?.value||state.hpMax);
  state.tempHp=parseInt(document.getElementById('stat-temp-hp')?.value)||0;
  state.spellAbility=document.getElementById('spell-ability-select')?.value||'none';
}

function saveData(){ collectFormData(); localStorage.setItem(getCurrentCharKey(),JSON.stringify(state)); if(typeof renderValidation==='function') renderValidation(); }

function saveToFile(){
  collectFormData();
  const exportData = {
    _version: 21,
    _savedAt: new Date().toISOString(),
    _charName: state.charName || 'Naamloos',
    ...state
  };
  const data=JSON.stringify(exportData,null,2);
  const blob=new Blob([data],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  const filename=`${(state.charName||'karakter').replace(/\s+/g,'-').toLowerCase()}-lvl${state.level}-${new Date().toLocaleDateString('nl').replace(/\//g,'-')}.json`;
  a.href=url; a.download=filename;
  a.click(); URL.revokeObjectURL(url);
  toast('&#x1F4BE; ' + (state.charName||'Karakter') + ' opgeslagen als ' + filename);
}

function loadFromFile(){ document.getElementById('file-input').click(); }

function handleFileLoad(event){
  const file=event.target.files[0]; if(!file) return;
  const reader=new FileReader();
  reader.onload=(e)=>{
    try{
      const loaded=JSON.parse(e.target.result);
      const _version = loaded._version;
      const charData = Object.assign({}, loaded);
      delete charData._version;
      delete charData._savedAt;
      delete charData._charName;
      Object.assign(state, charData);
      // Migrations: zorg dat nieuwe state-velden aanwezig zijn
      if(!state.features) state.features={class:[],subclass:[],species:[],feat:[],background:[]};
      if(!state.features.subclass) state.features.subclass=[];
      if(!state.classResources) state.classResources={};
      if(!state.initiativeList) state.initiativeList=[];
      if(!state.activeEffects) state.activeEffects=[];
      if(!state.deathSaves) state.deathSaves={successes:0,failures:0};
      if(!state.coins) state.coins={cp:0,sp:0,ep:0,gp:0,pp:0};
      if(!Array.isArray(state.languageList)||state.languageList.length===0){
        if(state.languages&&state.languages.trim()) state.languageList=state.languages.split(',').map(s=>s.trim()).filter(Boolean);
        else state.languageList=[];
      }
      // Update UI — volgorde is kritiek voor select-elementen:
      // 1. Dropdowns vullen met opties
      populateDropdowns();
      // 2. Klasse alvast in DOM zetten zodat updateSubclassOptions de juiste klasse leest
      const clsEl=document.getElementById('char-class');
      if(clsEl) clsEl.value=state.charClass||'';
      // 3. Subklasse-opties vullen op basis van de klasse
      updateSubclassOptions();
      // 4. Nu alle velden invullen (subklasse-opties bestaan nu)
      applyStateToDOM();
      // 5. Subklasse nogmaals expliciet zetten (applyStateToDOM kan het overschrijven)
      const subSel=document.getElementById('char-subclass');
      if(subSel) subSel.value=state.charSubclass||'';
      renderAll();
      // Sla op in localStorage NA de UI updates
      saveData();
      const name=state.charName||'Karakter';
      const lvl=state.level||1;
      const ver=_version?` (v${_version})`:'';
      toast('&#x1F4C2; ' + name + ' (level ' + lvl + ') geladen' + ver + '!');
    } catch(err){
      console.error('Load failed:', err);
      toast('&#x274C; Ongeldig bestand — controleer of het een geldig karakter JSON is.');
    }
  };
  reader.readAsText(file);
  event.target.value='';
}

function applyStateToDOM(){
  const s=(id,val)=>{ const el=document.getElementById(id); if(el) el.value=val; };
  s('char-name',state.charName||''); s('char-class',state.charClass||'');
  s('char-subclass',state.charSubclass||''); s('char-species',state.charSpecies||'');
  s('char-background',state.charBackground||''); s('char-alignment',state.charAlignment||'');
  s('char-player',state.charPlayer||'');
  const levelDisp=document.getElementById('char-level-display'); if(levelDisp) levelDisp.textContent=state.level||1;
  s('stat-hp-max',state.hpMax||8);
  s('stat-temp-hp',state.tempHp||0);
  s('stat-speed', parseInt(state.speed)||30); s('stat-ac',state.ac||10);
  s('notes-session',state.notesSession||''); s('notes-campaign',state.notesCampaign||'');
  s('notes-todo',state.notesTodo||'');
  s('personality-field',state.personality||''); s('tools-field',state.tools||'');
  s('spell-notes',state.spellNotes||''); s('prof-weapons',state.profWeapons||''); s('prof-armor',state.profArmor||'');
  ['cp','sp','ep','gp','pp'].forEach(c=>s('coin-'+c,state.coins?.[c]||0));
  const hlEl=document.getElementById('header-level'); if(hlEl) hlEl.textContent=state.level||1;
  const pb=getProfBonus();
  const pbEl=document.getElementById('prof-bonus'); if(pbEl) pbEl.textContent='+'+pb;
  const inspEl=document.getElementById('counter-inspiration'); if(inspEl) inspEl.textContent=state.inspiration||0;
  const spAbSel=document.getElementById('spell-ability-select');
  if(spAbSel) spAbSel.value=state.spellAbility||'none';
  if(state.theme) applyTheme(state.theme);
}

// ════════════════════════════════════════════════════
//   BEGINNER-MODUS
// ════════════════════════════════════════════════════
function applyBeginnerMode(){
  const active = state.beginnerMode === true;
  document.body.classList.toggle('beginner-mode', active);
  const btn = document.getElementById('beginner-toggle-btn');
  if(btn) btn.innerHTML = active
    ? '&#x1F393; <span class="btn-mode-label">Beginner</span>'
    : '&#x2699;&#xFE0F; <span class="btn-mode-label">Gevorderd</span>';
}

function toggleBeginnerMode(){
  state.beginnerMode = !state.beginnerMode;
  applyBeginnerMode();
  saveData();
  toast(state.beginnerMode
    ? '🎓 Beginner-modus — geavanceerde opties verborgen'
    : '⚙️ Gevorderd-modus — alle opties zichtbaar');
}

// ── ACTIE OVERZICHT TOGGLE ────────────────────────────────────────────────────
function toggleActieOverzicht(btn){
  const card = document.getElementById('actie-overzicht-card');
  if(!card) return;
  const open = card.style.display === 'none' || card.style.display === '';
  card.style.display = open ? 'block' : 'none';
  if(btn) btn.textContent = open ? '▲ Verbergen' : '▼ Tonen';
  if(open && typeof renderActieOverzicht === 'function') renderActieOverzicht();
}

// ── STICKY STATUS BALK (A7/A8) ───────────────────────────────────────────────
function updateStickyBar(){
  // HP
  const cur = document.getElementById('sticky-hp-current');
  const max = document.getElementById('sticky-hp-max');
  const stickyHp = document.getElementById('sticky-hp');
  if(cur && max){
    const hpCur = state.hpCurrent !== undefined ? state.hpCurrent : (state.hpMax || '–');
    const hpMax = state.hpMax || '–';
    cur.textContent = hpCur;
    max.textContent = hpMax;
    // Kleur op basis van HP percentage
    if(stickyHp && state.hpMax){
      const pct = state.hpCurrent / state.hpMax;
      stickyHp.className = 'sticky-hp-block ' + (pct <= 0.25 ? 'hp-danger' : pct <= 0.5 ? 'hp-warning' : 'hp-ok');
    }
  }
  // Actieve conditions
  const condEl = document.getElementById('sticky-conditions');
  if(condEl){
    const active = Object.entries(state.conditions || {})
      .filter(([,v]) => v)
      .map(([name]) => name);
    if(active.length === 0){
      condEl.innerHTML = '<span class="sticky-no-conditions">Geen actieve conditions</span>';
    } else {
      condEl.innerHTML = active.map(name => {
        const c = (typeof CONDITIONS !== 'undefined') ? CONDITIONS.find(x => x.name === name) : null;
        const neg = c ? c.neg : true;
        return `<span class="sticky-condition-badge ${neg ? 'neg' : 'pos'}" onclick="showConditionImpact('${name}')">${name}</span>`;
      }).join('');
    }
  }
}

// ── A4: CONDITION IMPACT OP ACTIES ──────────────────────────────────────────
// PHB 2024 per condition: wat kan je NIET meer doen
const CONDITION_IMPACT = {
  Blinded: {
    color: '#555',
    effect: 'Jij kunt niets zien.',
    acties: [
      { type:'negatief', tekst:'Jouw aanvalsrolls hebben Disadvantage.' },
      { type:'negatief', tekst:'Aanvalsrolls van anderen op jou hebben Advantage.' },
      { type:'negatief', tekst:'Je kunt geen Hide actie gebruiken (je kunt vijanden niet zien om hun zichtlijn te bepalen).' },
    ]
  },
  Charmed: {
    color: '#e91e8c',
    effect: 'Je bent betoverd door de bron.',
    acties: [
      { type:'negatief', tekst:'Je kunt de bron van de betovering niet aanvallen of als doelwit kiezen voor een schadelijke spreuk.' },
      { type:'info',     tekst:'De bron heeft Advantage op sociale ability checks (Persuasion, Deception etc.) tegen jou.' },
    ]
  },
  Deafened: {
    color: '#888',
    effect: 'Je kunt niets horen.',
    acties: [
      { type:'negatief', tekst:'Je slaagt automatisch niet bij Perception checks die geluid vereisen.' },
      { type:'info',     tekst:'Geen effect op aanvallen of beweging.' },
    ]
  },
  Frightened: {
    color: '#9c27b0',
    effect: 'Je bent bang voor de bron.',
    acties: [
      { type:'negatief', tekst:'Ability checks en aanvalsrolls hebben Disadvantage zolang de bron in jouw zichtlijn is.' },
      { type:'negatief', tekst:'Je kunt niet vrijwillig dichter bij de bron bewegen.' },
    ]
  },
  Grappled: {
    color: '#795548',
    effect: 'Je wordt vastgehouden.',
    acties: [
      { type:'negatief', tekst:'Je Speed is 0 en kan niet verhoogd worden.' },
      { type:'negatief', tekst:'Aanvalsrolls van jou op andere doelwitten dan de grappler hebben Disadvantage.' },
      { type:'positief', tekst:'Ontsnappen: gebruik je Actie voor een STR (Athletics) of DEX (Acrobatics) check tegen de escape DC.' },
    ]
  },
  Incapacitated: {
    color: '#f44336',
    effect: 'Je kunt niet handelen.',
    acties: [
      { type:'negatief', tekst:'Je kunt geen Actie, Bonus Actie of Reactie uitvoeren.' },
      { type:'negatief', tekst:'Je Concentratie op spreuken is verbroken.' },
      { type:'negatief', tekst:'Je kunt niet spreken.' },
      { type:'negatief', tekst:'Als je Incapacitated bent bij het gooien van Initiative: Disadvantage op de roll.' },
    ]
  },
  Invisible: {
    color: '#26c6da',
    effect: 'Je bent onzichtbaar.',
    acties: [
      { type:'positief', tekst:'Aanvalsrolls op jou hebben Disadvantage.' },
      { type:'positief', tekst:'Jouw aanvalsrolls hebben Advantage.' },
      { type:'info',     tekst:'Je bent niet detecteerbaar zonder speciale zintuigen, maar locatie kan nog geraden worden.' },
    ]
  },
  Paralyzed: {
    color: '#f44336',
    effect: 'Je bent volledig verlamd. Bevat ook Incapacitated.',
    acties: [
      { type:'negatief', tekst:'Incapacitated: geen Actie, Bonus Actie of Reactie.' },
      { type:'negatief', tekst:'Speed is 0.' },
      { type:'negatief', tekst:'Je slaagt automatisch niet bij STR en DEX saving throws.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage. Hits binnen 5 ft zijn automatisch Critical Hits.' },
    ]
  },
  Petrified: {
    color: '#9e9e9e',
    effect: 'Je bent veranderd in steen. Bevat ook Incapacitated.',
    acties: [
      { type:'negatief', tekst:'Incapacitated: geen Actie, Bonus Actie of Reactie. Speed 0.' },
      { type:'negatief', tekst:'Automatisch mislukt bij STR en DEX saving throws.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage.' },
      { type:'positief', tekst:'Je hebt Resistance tegen alle schade.' },
      { type:'positief', tekst:'Immuun voor de Poisoned condition.' },
    ]
  },
  Poisoned: {
    color: '#4caf50',
    effect: 'Je bent vergiftigd.',
    acties: [
      { type:'negatief', tekst:'Aanvalsrolls hebben Disadvantage.' },
      { type:'negatief', tekst:'Ability checks hebben Disadvantage.' },
    ]
  },
  Prone: {
    color: '#ff9800',
    effect: 'Je ligt op de grond.',
    acties: [
      { type:'negatief', tekst:'Jouw aanvalsrolls hebben Disadvantage.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage als aanvaller binnen 5 ft is, anders Disadvantage.' },
      { type:'info',     tekst:'Opstaan kost beweging gelijk aan halve Speed. Als Speed 0 is, kun je niet opstaan.' },
      { type:'info',     tekst:'Je kunt kruipen (1 extra ft per ft beweging).' },
    ]
  },
  Restrained: {
    color: '#ff5722',
    effect: 'Je zit vast.',
    acties: [
      { type:'negatief', tekst:'Speed is 0.' },
      { type:'negatief', tekst:'Aanvalsrolls van jou hebben Disadvantage.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage.' },
      { type:'negatief', tekst:'DEX saving throws hebben Disadvantage.' },
    ]
  },
  Stunned: {
    color: '#e91e63',
    effect: 'Je bent verdoofd. Bevat ook Incapacitated.',
    acties: [
      { type:'negatief', tekst:'Incapacitated: geen Actie, Bonus Actie of Reactie.' },
      { type:'negatief', tekst:'Je kunt niet bewegen.' },
      { type:'negatief', tekst:'Automatisch mislukt bij STR en DEX saving throws.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage.' },
    ]
  },
  Unconscious: {
    color: '#37474f',
    effect: 'Je bent bewusteloos. Bevat ook Incapacitated.',
    acties: [
      { type:'negatief', tekst:'Incapacitated: geen Actie, Bonus Actie of Reactie. Speed 0.' },
      { type:'negatief', tekst:'Je valt op de grond (Prone condition).' },
      { type:'negatief', tekst:'Automatisch mislukt bij STR en DEX saving throws.' },
      { type:'negatief', tekst:'Aanvalsrolls op jou hebben Advantage. Hits binnen 5 ft zijn automatisch Critical Hits.' },
    ]
  },
};

function showConditionImpact(name){
  const data = CONDITION_IMPACT[name];
  if(!data) return;
  const iconMap = { negatief:'❌', positief:'✅', info:'ℹ️' };
  const rows = data.acties.map(a =>
    `<div class="ci-row ci-${a.type}">${iconMap[a.type] || 'ℹ️'} ${a.tekst}</div>`
  ).join('');
  const html = `
    <div class="ci-header" style="background:${data.color}22;border-left:3px solid ${data.color};padding:8px 12px;border-radius:4px;margin-bottom:10px;">
      <div style="font-family:var(--font-display);font-weight:700;font-size:0.9rem;color:${data.color};">${name}</div>
      <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${data.effect}</div>
    </div>
    ${rows}
    <div style="margin-top:12px;text-align:right;">
      <button class="btn" onclick="this.closest('.modal').remove()" style="font-size:0.75rem;padding:5px 14px;">Sluiten</button>
    </div>`;
  // Maak een klein modal
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
  modal.innerHTML = `<div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;max-width:420px;width:100%;max-height:80vh;overflow-y:auto;">
    <div style="font-family:var(--font-display);font-size:0.65rem;letter-spacing:0.12em;color:var(--text-muted);margin-bottom:8px;">CONDITION EFFECT OP JOUW BEURT</div>
    ${html}
  </div>`;
  modal.addEventListener('click', e => { if(e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

// ── SHARED INVENTORY ─────────────────────────────────────────────────────────
function toggleSharedInventory(btn){
  const body = document.getElementById('shared-inv-body');
  if(!body) return;
  const open = body.style.display === 'none' || body.style.display === '';
  body.style.display = open ? 'block' : 'none';
  if(btn) btn.textContent = open ? '▲ Verbergen' : '▼ Tonen';
  if(open) renderSharedInventory();
}

function renderSharedInventory(){
  const list = document.getElementById('shared-inventory-list');
  if(!list) return;
  const items = state.sharedInventory || [];
  if(items.length === 0){
    list.innerHTML = '<div style="text-align:center;padding:12px;color:var(--text-muted);font-style:italic;font-size:0.8rem;">Geen gedeelde items.</div>';
    return;
  }
  list.innerHTML = items.map((item, i) => `
    <div class="shared-inv-row">
      <input class="shared-inv-name" value="${item.name || ''}" placeholder="Item naam..." oninput="updateSharedItem(${i},'name',this.value)">
      <input class="shared-inv-qty" type="number" value="${item.qty || 1}" min="0" oninput="updateSharedItem(${i},'qty',this.value)" style="width:50px;">
      <button class="btn" onclick="removeSharedItem(${i})" style="padding:3px 8px;font-size:0.75rem;color:var(--accent-danger);">✕</button>
    </div>`).join('');
}

function addSharedInventoryItem(){
  if(!state.sharedInventory) state.sharedInventory = [];
  state.sharedInventory.push({ name:'', qty:1 });
  renderSharedInventory();
  saveData();
}

function updateSharedItem(i, field, val){
  if(!state.sharedInventory) return;
  state.sharedInventory[i][field] = field === 'qty' ? (parseInt(val) || 0) : val;
  saveData();
}

function removeSharedItem(i){
  if(!state.sharedInventory) return;
  state.sharedInventory.splice(i, 1);
  renderSharedInventory();
  saveData();
}
