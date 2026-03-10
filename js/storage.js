// ════════════════════════════════════════════════════
//   RENDER ALL
// ════════════════════════════════════════════════════
function renderAll(){
  renderAbilityScores(); renderSkills(); renderSaves(); renderPassiveScores(); renderConditions(); renderExhaustion();
  renderWeapons(); renderInventory(); renderPacks(); renderFeatures(); refreshHPDisplay();
  renderSpellSlots(); renderSpells(); renderQuickRolls(); renderAmmoTrackers();
  renderHitDiceDisplay();
  updateHeader(); updateInitiative(); updateSpellStats(); updateConcentrationDisplay();
  updateClassSpecificSections();
  renderClassResources();
  renderFeatResources();
  renderDeathSaves();
  renderActiveEffects();
  renderActionEconomy();
  renderWatKanIkDoen();
  renderToolProficiencies();
  renderWeaponArmorProficiencies();
  populateExtraToolsDropdown();
  renderExtraToolsTags();
  // Pas alle instelling-afhankelijke zichtbaarheid toe
  applySpellsTabVisibility();
  applyElectrumVisibility();
  applyMasteryVisibility();
  applyCPPPVisibility();
  renderValidation();
  if(typeof updateAC === 'function') updateAC();
  if(typeof updateFeatBonuses === 'function') updateFeatBonuses();
  applyBackgroundFeaturesVisibility();
  applyDeathSavesVisibility();
  applyBeurtVisibility();
  applyInitiativeVisibility();
  renderLanguageTags();
  renderInitiative();
  if(typeof updateStickyBar === 'function') updateStickyBar();
  if(typeof renderSharedInventory === 'function') renderSharedInventory();
}

// ════════════════════════════════════════════════════
//   TOAST
// ════════════════════════════════════════════════════
function toast(msg, duration=3100){
  const c=document.getElementById('toast-container');
  const d=document.createElement('div');
  d.className='toast'; d.innerHTML=msg; c.appendChild(d);
  setTimeout(()=>d.remove(),duration);
}

// ════════════════════════════════════════════════════
//   INIT
// ════════════════════════════════════════════════════
// Migrate Larry's old data if present
function migrateOldData(){
  const oldKey='larry-dnd-sheet';
  const oldData=localStorage.getItem(oldKey);
  if(oldData&&!localStorage.getItem(DEFAULT_CHAR_KEY)){
    try{
      const old=JSON.parse(oldData);
      // Map old structure to new
      const migrated=Object.assign({}, state, old);
      // Map old hardcoded features to new generic system
      if(!old.features||!old.features.class){
        migrated.features={
          class:[
            {name:'Expertise',desc:'2 skills Expert (dubbele Proficiency Bonus). Nog 2 extra bij lvl 6.',maxUses:0},
            {name:'Sneak Attack',desc:'1d6 per 2 levels. Bij advantage of als bondgenoot 5 ft van vijand staat (geen disadvantage). 1×/beurt.',maxUses:0},
            {name:'Weapon Mastery',desc:'2 wapens per Long Rest. Nick: tweede aanval zonder bonus action. Vex: advantage volgende aanval na schade.',maxUses:0},
            {name:"Thieves' Cant",desc:'Geheime taal. Kan verborgen berichten overbrengen in normale gesprekken.',maxUses:0},
          ],
          species:[
            {name:'Brave',desc:'Advantage op saving throws om Frightened te voorkomen of beëindigen.',maxUses:0},
            {name:'Nimbleness',desc:'Bewegen door ruimte van wezen één maat groter, maar niet stoppen.',maxUses:0},
            {name:'Luck',desc:'Bij een 1 op een d20 check, mag je opnieuw rollen.',maxUses:0},
            {name:'Natural Stealthy',desc:'Kan Hide doen achter wezen één maat groter.',maxUses:0},
          ],
          feat:[
            {name:'Crafter',desc:'3 extra tool proficiencies. 20% korting op non-magical items. Na Long Rest: Fast Craft iets tot volgende dag.',maxUses:0},
          ],
          background:[],
        };
      }
      // Migrate old arrows to inventory ammo
      if(old.arrows!==undefined&&old.arrowsMax!==undefined){
        const hasArrows=migrated.inventory?.some(item=>item.name&&item.name.toLowerCase().includes('arrow'));
        if(!hasArrows){
          if(!migrated.inventory) migrated.inventory=[];
          migrated.inventory.push({name:'Arrows',qty:old.arrows||20,isAmmo:true,ammoMax:old.arrowsMax||20,ammoModifier:''});
        }
      }
      if(!old.spells) migrated.spells=[];
      if(!old.spellSlots) migrated.spellSlots=state.spellSlots;
      if(!old.charClass) migrated.charClass=old.class||'Rogue';
      if(!old.charSpecies) migrated.charSpecies='Halfling';
      if(!old.charBackground) migrated.charBackground='Artisan';
      if(!old.charAlignment) migrated.charAlignment='';
      if(!old.charPlayer) migrated.charPlayer='';
      if(!old.languages) migrated.languages=old.languages||"Thieves' Cant, Common, Halfling, +1";
      localStorage.setItem(DEFAULT_CHAR_KEY,JSON.stringify(migrated));
      const charName = migrated.charName || 'Larry Kleinfonk';
      const idx=getCharacterIndex();
      if(!idx.find(c=>c.key===DEFAULT_CHAR_KEY)) idx.push({key:DEFAULT_CHAR_KEY,name:charName});
      saveCharacterIndex(idx);
    } catch(e){ console.log('Migration failed',e); }
  }
  // Also migrate from old 'dnd-char-larry' key to new DEFAULT_CHAR_KEY
  const oldLarryKey='dnd-char-larry';
  const oldLarryData=localStorage.getItem(oldLarryKey);
  if(oldLarryData&&!localStorage.getItem(DEFAULT_CHAR_KEY)){
    localStorage.setItem(DEFAULT_CHAR_KEY, oldLarryData);
    // Update character index
    const idx=getCharacterIndex();
    const larryEntry=idx.find(c=>c.key===oldLarryKey);
    if(larryEntry){
      larryEntry.key=DEFAULT_CHAR_KEY;
      saveCharacterIndex(idx);
    }
    // Update current character key if needed
    if(localStorage.getItem(CHAR_CURRENT_KEY)===oldLarryKey){
      localStorage.setItem(CHAR_CURRENT_KEY, DEFAULT_CHAR_KEY);
    }
  }
}

async function init(){
  // ── 1. Laad JSON-data (spells, classes, config) ──
  await loadGameData();

  // ── 2. Herstel karakter uit localStorage ──
  migrateOldData();
  const saved=localStorage.getItem(getCurrentCharKey());
  if(saved){
    try{ const loaded=JSON.parse(saved); Object.assign(state, loaded); } catch(e){ console.log('Load failed'); }
  }
  // Ensure features structure exists
  if(!state.features) state.features={class:[],subclass:[],species:[],feat:[],background:[]};
  if(!state.features.subclass) state.features.subclass=[];
  if(!state.classResources) state.classResources={};
  if(!state.initiativeList) state.initiativeList=[];
  if(!Array.isArray(state.languageList) || state.languageList.length===0){
    if(state.languages && state.languages.trim()){
      state.languageList = state.languages.split(',').map(s=>s.trim()).filter(Boolean);
    } else {
      state.languageList = [];
    }
  }
  if(!state.activeEffects) state.activeEffects=[];
  if(state.showActiveEffects===undefined) state.showActiveEffects=true;
  if(!state.actionEconomy) state.actionEconomy={action:false,bonusAction:false,reaction:false,movement:false};
  if(state.beginnerMode === undefined) state.beginnerMode = false;
  if(!state.extraTools) state.extraTools=[];
  if(!state.toolChoices) state.toolChoices=[];
  if(!state.backgroundTools) state.backgroundTools=[];
  if(state.backgroundToolChoice === undefined) state.backgroundToolChoice = null;
  if(!state.spells) state.spells=[];
  if(!state.spellSlots) state.spellSlots=state.spellSlots||{1:{max:0,used:0},2:{max:0,used:0},3:{max:0,used:0},4:{max:0,used:0},5:{max:0,used:0},6:{max:0,used:0},7:{max:0,used:0},8:{max:0,used:0},9:{max:0,used:0}};
  // Ensure packs array exists (migration for older saves)
  if(!state.packs) state.packs = [];
  if(state.hitDiceUsed === undefined) state.hitDiceUsed = 0;
  // Verwijder achtergrond-tools uit extraTools als ze er per ongeluk in zitten
  if(state.extraTools && state.backgroundTools && state.backgroundTools.length > 0){
    state.extraTools = state.extraTools.filter(t => !state.backgroundTools.includes(t));
  }
  // Ensure inventory items have ammo fields
  if(state.inventory) state.inventory.forEach(item=>{ if(item.isAmmo===undefined) item.isAmmo=false; if(!item.ammoMax) item.ammoMax=item.qty||20; if(!item.ammoModifier) item.ammoModifier=''; });
  // Gedeelde inventory initialiseren
  if(!state.sharedInventory) state.sharedInventory = [];

  // ── 3. Vul dropdowns (nu met config-filtering) ──
  populateDropdowns();
  applyStateToDOM();
  updateSubclassOptions();

  // ── 4. Pas spell ability auto-in als klasse bekend is ──
  if(state.charClass && !state.spellAbility || state.spellAbility === 'none') {
    const auto = getSpellcastingAbility(state.charClass);
    if(auto) {
      state.spellAbility = auto;
      const sel = document.getElementById('spell-ability-select');
      if(sel) sel.value = auto;
    }
  }

  renderAll();
  applyBeginnerMode();
  if(typeof restoreArmorUI === 'function') restoreArmorUI();

  document.getElementById('settings-modal').addEventListener('click',function(e){ if(e.target===this) closeSettings(); });
  document.getElementById('feature-modal').addEventListener('click',function(e){ if(e.target===this) closeFeatureModal(); });
  document.getElementById('spell-modal').addEventListener('click',function(e){ if(e.target===this) closeSpellModal(); });
  document.getElementById('feature-modal-uses-check').addEventListener('change',function(){
    document.getElementById('feature-modal-uses-row').style.display=this.checked?'block':'none';
  });

  setInterval(saveData,30000);
  const name=state.charName||'avonturier';
  toast('&#x2694;&#xFE0F; Welkom, '+name+'!');

  // Open onboarding wizard voor lege karakters
  checkOnboarding();
}

// Wait for DOM to be fully loaded before initializing
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
