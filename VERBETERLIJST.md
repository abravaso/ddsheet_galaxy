# Verbeterlijst — D&D 2024 Character Sheet

Bijgehouden per categorie. Werk elk punt uit in een aparte chat.

---

- [x] **Class features database uitgebreid naar level 10 (alle 12 klassen)** — opgelost in v67: `CLASS_FEATURES_2024` bevatte alleen features t/m level 5; nu toegevoegd voor levels 6-10 conform PHB 2024; ook diverse ontbrekende features op lagere levels gecorrigeerd (Cunning Strike lvl 5 Rogue, Memorize Spell lvl 5 Wizard, Wild Resurgence beschrijving Druid, Stunning Strike + Font of Inspiration beschrijvingen gecorrigeerd)

- [x] **Duplicate variabele crashte JavaScript** — opgelost in v63: `const cls` werd twee keer gedeclareerd in `doLevelUp()` waardoor de hele pagina bevroor; tweede declaratie verwijderd

## Bugs / Fixes

- [x] **Spell zoeken toont alle 253 spells zonder klassefilter** — opgelost in v71.2: checkbox "Mijn klasse" filtert op je gekozen klasse; browse-modus bij leeg zoekveld; resultaten op level gesorteerd

- [x] **Spell filter "Vrij" (geen concentratie) ontbreekt** — opgelost in v71.1: nieuwe filterknop in Spreuken-tab die spells zonder concentratie toont; visuele hint wanneer speler actief concentreert
- [x] **Inventory zoekbalk clear-knop** — was al aanwezig (U3 gesloten zonder wijziging)


- [x] **Berserker Frenzy had 2014-beschrijving (Exhaustion na Rage)** — opgelost in v71: PHB 2024 Frenzy werkt via Reckless Attack (extra d6's = Rage Damage bonus), geen Exhaustion meer
- [x] **Zealot Warrior of the Gods had 2014-beschrijving (gratis resurrectie)** — opgelost in v71: PHB 2024 versie = pool van d12's om HP te herstellen als Bonus Action
- [x] **War Domain Spells had fout (Divine Favor i.p.v. Guiding Bolt)** — opgelost in v71: alle 5 spell levels correct conform PHB 2024
- [x] **War Priest uses baseerden op Prof Bonus i.p.v. WIS modifier** — opgelost in v71: WIS mod per Short/Long Rest
- [x] **War God's Blessing had verkeerde beschrijving (+10 attack roll)** — opgelost in v71: Channel Divinity voor Shield of Faith/Spiritual Weapon zonder slot
- [x] **Guided Strike werkte niet voor allies** — opgelost in v71: ook voor creatures binnen 30 ft (kost Reaction)
- [x] **Gloom Stalker Spells verkeerde levels + missende spells** — opgelost in v71: Rope Trick (5), Fear (9), Greater Invisibility (13), Seeming (17) toegevoegd
- [x] **Gloom Stalker Dread Ambusher had 2014-beschrijving** — opgelost in v71: PHB 2024 Dreadful Strike (2d6 Psychic, WIS mod uses)
- [x] **Oath of Glory Peerless Athlete overdreven (carry x10)** — opgelost in v71: correct = jump distance +10 ft
- [x] **Ranger Favored Enemy had 2014-beschrijving (mark creature als Bonus Action)** — opgelost in v71: PHB 2024 = Hunter's Mark altijd prepared + gratis casten
- [x] **Ranger Deft Explorer had 2014-beschrijving (Canny/Roving keuze)** — opgelost in v71: PHB 2024 = Expertise + 2 talen, geen keuze
- [x] **Wizard level 2 "Scholar" feature bestond niet in PHB 2024** — opgelost in v71: verwijderd
- [x] **Monk Uncanny Metabolism ontbrak (level 2)** — opgelost in v71: toegevoegd conform PHB 2024
- [x] **Cleric Channel Divinity recharge was 'long' i.p.v. 'short'** — opgelost in v71: herstel 1 use bij Short Rest
- [x] **Sorcerer Innate Sorcery stond als Action i.p.v. Bonus Action** — opgelost in v71: type en minLevel gecorrigeerd
- [x] **Ranger Hunter's Mark stond als Action i.p.v. Bonus Action** — opgelost in v71
- [x] **Wizard had per ongeluk War Bond (Eldritch Knight) entry** — opgelost in v71: verwijderd
- [x] **Wizard Sculpt Spells stond als Reaction op level 2** — opgelost in v71: action op level 3
- [x] **Artisan achtergrond had "History" i.p.v. "Investigation"** — opgelost in v71: conform PHB 2024
- [x] **Scribe achtergrond ontbrak in meerdere data-arrays** — opgelost in v71: toegevoegd aan BACKGROUNDS_2024, skills, abilities, feats en tools
- [x] **Sear Undead beschrijving zei "save slagen" i.p.v. "save mislukken"** — opgelost in v71: schade treft Undead die FALEN + scaling gecorrigeerd

- [x] **Achtergrond gekozen tool ontbreekt als equipment** — opgelost in v59: Artisan, Entertainer, Guard, Noble en Soldier gaven de gekozen tool (Artisan's Tools / Musical Instrument / Gaming Set) niet als fysiek item mee; nieuw `toolGearFromChoice` veld + logica in obFinish() voegt de gekozen tool nu toe aan inventory; preview en samenvatting tonen de tool ook
- [x] **Wayfarer mist Gaming Set in equipment** — opgelost in v59: conform PHB 2024 krijgt Wayfarer naast Thieves' Tools ook een Gaming Set (any) als inventory item
- [x] **Acolyte/Hermit verkeerd boektype** — opgelost in v59: Acolyte Book "history" → "prayers", Hermit Book "blank" → "philosophy" conform PHB 2024

- [x] **Tool roll zonder tool in inventory** — opgelost in v58: rollToolAction() checkt nu of de tool in state.inventory zit (case-insensitive naam-match); zo niet, foutmelding via toast en roll wordt geblokkeerd
- [x] **Reset karakter laat lege entries achter** — opgelost in v58: resetAllData() verwijdert het karakter volledig uit de index i.p.v. hernoemen naar "Nieuw Karakter"; bij geen karakters meer wordt een schone default aangemaakt; voorkomt ophoping van lege slots

- [x] **Passieve scores vallen van het scherm op mobiel** — opgelost in v57: blokken gebruiken nu flex:1 i.p.v. min-width:70px; labels krijgen overflow:hidden + text-overflow:ellipsis; extra media query voor ≤380px schermen
- [x] **Tab-wissel scrollt niet naar boven op mobiel** — opgelost in v57: switchTab() roept nu window.scrollTo({top:0}) aan zodat je altijd bovenaan de nieuwe tab begint (vooral merkbaar bij dice rolls vanuit andere tabs)

- [x] **Subklasse veld heeft geen functie** — opgelost in v20: subklasse dropdown laadt automatisch features in aparte kaart in Features tab; level-check, rest-reset en level-up integratie inbegrepen
- [x] **Spell beschrijving ontbreekt** — opgelost in v7
- [x] **Death saving throw tracker** — opgelost in v12
- [x] **Wapen schade roller telt modifier dubbel** — opgelost in v26: regex-check detecteert of damage-veld al een modifier bevat; voegt modifier alleen toe bij kale dobbelsteennotatie (bijv. "1d6")
- [x] **Sneak Attack toont verkeerde status in Wat kan ik doen?** — opgelost in v28: `on=true` betekent "gebruikt", niet "actief beschikbaar"; alle klasse-resources tonen nu consistent groen (beschikbaar) of doorgestreept (gebruikt)
- [x] **Sneak Attack reset niet bij Volgende beurt** — opgelost in v28: per-beurt resources (Sneak Attack, Cunning Action, Uncanny Dodge, Stunning Strike) worden meegenomen in de beurt-reset
- [x] **Reactie en Beweging tonen rare tekens** — opgelost in v28: fout gegenereerde Unicode escapes (`\u1F6E1`) vervangen door directe UTF-8 emoji; Beweging gebruikt nu 🏃
- [x] **App werkt niet via file:// (lokaal zonder server)** — opgelost in v37: spells.json, classes.json en config.json omgezet naar inline JS-variabelen in gamedata.js; fetch() volledig verwijderd

---

## Nieuwe Features

- [x] **Dynamic class-based resource trackers** — combat tracker past zich aan op klasse (v3)
- [x] **Global Modifier systeem / "Active Effects" paneel** — opgelost in v14; v14.1: Bardic Inspiration en Aura of Protection ook voor ontvangers
- [x] **Feat Resources in Combat tab** — opgelost in v15: feats met beperkt gebruik verschijnen als pip-tracker in Combat
- [x] **Feat zoekbalk** — opgelost in v16: zoekbalk in feat-modal met 51 PHB 2024 feats, automatisch invullen van naam/beschrijving/gebruik
- [x] **Achtergrond Origin Feat auto-laden** — opgelost in v16: kies achtergrond, bijbehorende Origin Feat wordt automatisch toegevoegd
- [x] **Initiative tracker** — opgelost in v18: gooi initiatief, voeg combatanten toe, markeer wie aan de beurt is
- [x] **Upcast knop** — opgelost in v13
- [x] **Ability check roller** — opgelost in v9
- [x] **Exhaustion tracker** — opgelost in v11
- [x] **Subklasse data uitbreiden (36 ontbrekende subklasses)** — opgelost in v22: alle 48 PHB 2024 subklasses volledig uitgewerkt
- [x] **Level-up wizard data uitbreiden** — opgelost in v23: alle 12 klassen hebben handgeschreven wizard-data voor levels 2–10
- [x] **Wapen schade roller** — opgelost in v26: 🎲 knop per wapen; rolt automatisch het damage-veld met STR/DEX mod (melee=STR, ranged/finesse=best of STR/DEX) en active effect bonus; resultaat in dice history
- [x] **Skill-klik-to-roll** — opgelost in v26: klik op een skill rolt automatisch de juiste modifier (incl. proficiency en active effects); nat 20/1 toasts werken; auto-switch naar Dice tab
- [x] **HP animatie** — opgelost in v26: rode flash bij schade, groene flash bij healing op de HP-kaart
- [x] **Undo HP wijziging** — opgelost in v26: Undo-knop naast HP-tracker maakt de laatste HP-wijziging ongedaan; stack van maximaal 10 wijzigingen
- [x] **Actie-economie tracker (fase 1)** — opgelost in v27: Beurt-kaart bovenaan Combat tab met vier knoppen (Actie ⚔️ / Bonus Actie ⚡ / Reactie 🛡️ / Beweging 🏃); kleurcodering per type; klik = gebruikt (grijs); "Volgende beurt" reset alles; tooltips per actie-type; reset ook bij Long Rest
- [x] **Actie-economie tracker (fase 2) — "Wat kan ik doen?" paneel** — opgelost in v28: inklapbaar paneel met live overzicht van beschikbare acties, spell slots (pips per niveau), klasse resources en feat resources; herlaadt automatisch bij elke wijziging
- [x] **Beginner-modus** — opgelost in v29: toggle-knop rechtsboven in header (🎓 Beginner / ⚙️ Gevorderd); verbergt Saving Throws, skill sorteerknop, Active Effects, Exhaustion, Death Saves, "Wat kan ik doen?"-knop, concentratie/ritueel filters en dice modifier-rij; gouden banner als herinnering; instelling wordt opgeslagen
- [x] **Onboarding wizard** — opgelost in v34: stap-voor-stap scherm voor nieuwe karakters (naam → ras → klasse → ability scores → skills → achtergrond → klaar); voortgangsbalk, class/species previews, Standard Array score-verdeling, automatische features en spell slots bij afronden; beginner-modus standaard aan
- [x] **Spell filter op actie-type** — opgelost in v35: filterknopjes ⚔️ Actie / ⚡ Bonus / 🛡️ Reactie in Spreuken-tab; filtert op castTime-veld; data-advanced (verborgen in beginner-modus)
- [x] **Inventory quick-use voor potions** — opgelost in v36: vinkje 🧪 per item; healing-expressie invoerveld (bijv. `2d4+2`); Drink-knop rolt, healt direct via changeHP, verlaagt qty, verwijdert bij 0; undo-stack werkt mee
- [x] **Speed auto-invullen op basis van ras** — opgelost in v38: bij kiezen van ras wordt speed automatisch ingevuld (Dwarf=25, Goliath=35, rest=30 ft); handmatig overschrijven blijft mogelijk
- [x] **Condition-tooltips met PHB-tekst** — opgelost in v38: hover op een condition-chip toont de exacte 2024 PHB-tekst; alle 17 conditions voorzien van Nederlandse omschrijving
- [x] **Lichte validatielaag** — opgelost in v39: banner bij ontbrekende naam/klasse/ras/achtergrond en spellcaster zonder spell slots; verdwijnt automatisch
- [x] **Feat-bonus doorrekening** — opgelost in v41: feats met vaste numerieke bonus koppelen aan Active Effects
- [x] **Armor-selectie met automatische AC-berekening** — opgelost in v40: dropdown met alle 13 PHB 2024 armors; AC berekend op type (light=base+DEX, medium=base+DEX max 2, heavy=vast); schild +2; waarschuwing bij ontbrekende proficiency of STR-requirement; Unarmored Defense voor Barbarian/Monk
- [x] **Temp HP integreren in schade-berekening** — opgelost in v42: schade gaat eerst van Temp HP af; blauwe badge in HP display; undo bewaart beide waarden
- [x] **Exhaustion mechanisch doorvoeren (gefaseerd)** — opgelost in v42: 2024 PHB regels; −2 per level op alle d20 rolls doorgerekend in skills, saves, attacks en initiative; speed-penalty visueel bij level 4/5
- [x] **Tool Proficiencies automatisch invullen (fase 1)** — opgelost in v44: vaste tool proficiencies automatisch laden op basis van klasse (Druid→Herbalism Kit, Rogue→Thieves' Tools); visuele chips in Inventory tab; data-infrastructuur voor alle PHB 2024 tools
- [x] **Tool Proficiencies automatisch invullen (fase 2)** — opgelost in v44: keuze-stap toegevoegd aan onboarding wizard; Bard kiest 3 muziekinstrumenten, Monk kiest 1 Artisan's Tool of instrument; keuzes worden opgeslagen en getoond in Inventory tab
- [x] **Weapon & Armor Proficiencies automatisch tonen** — opgelost in v44: per klasse worden weapon en armor proficiencies automatisch getoond in Inventory tab (bijv. Fighter→"Simple and Martial weapons" + "Light, Medium, and Heavy armor and Shields")
- [x] **Extra Tools dropdown** — opgelost in v44: dropdown met alle PHB 2024 tools (Artisan's Tools, Gaming Sets, Musical Instruments, Other Tools) om extra tool proficiencies toe te voegen (bijv. van achtergrond of feats); verschijnen als verwijderbare tags
- [x] **Starting Equipment keuze in wizard** — onboarding wizard uitbreiden met A/B(/C) equipment keuze per klasse; automatisch invullen van weapons in Combat tab en items in Inventory; alternatief: startgoud; opgelost in v45
- [x] **Weapon Mastery automatisch invullen** — vaste mastery per wapen (PHB 2024 tabel) opgeslagen in `WEAPON_MASTERY` lookup in gamedata.js; bij starting equipment wizard wordt mastery automatisch ingevuld; ook zichtbaar als preview in equipment-stap; opgelost in v45
- [x] **Thrown weapons als ammo-teller** — opgelost in v45: wapens zoals Javelin, Dagger en Handaxe krijgen een 🏹 kolom in de wapentabel; koppelt automatisch op naam aan een inventory ammo-teller; teller gaat omlaag bij de 🎲 roller; bij qty 0 wordt rollen geblokkeerd; starting equipment wizard zet thrown weapons automatisch als ammo-teller in
- [x] **Inventory item zoekbalk** — opgelost in v47: zoekfunctie in Inventory tab met live filter op naam/categorie/notities; 177 PHB 2024 items (wapens, armor, adventuring gear, foci, packs); categorie-dropdown; klik = direct toevoegen met slimme defaults (ammo, potion); handmatig toevoegen blijft mogelijk
- [x] **Ability scores: meerdere methoden in wizard** — naast Standard Array ook Dice Rolling (4d6 drop lowest, per ability opnieuw rollen) en Point Buy (27 punten, PHB 2024 tabel); speler kiest methode aan het begin van de scores-stap; opgelost in v46
- [x] **Inventory: Pack als uitklapbare groep** — opgelost in v56: packs staan als aparte sectie boven de losse inventory-items; pack-inhoud zichtbaar als uitklapbare chips; "Uitpakken"-knop voegt alle items toe aan de inventory; pack-modal om packs toe te voegen; volledig mobiel-compatible; onboarding stuurt packs nu naar state.packs i.p.v. losse items
- [x] **Wizard: achtergrond tool keuze** — opgelost in v55: nieuwe wizardstap `bg-tools` na achtergrondkeuze; vaste tools automatisch doorslaan, keuze-achtergronden tonen keuzegrid; samengevoegd met klasse-tools in state; `BACKGROUND_TOOL_PROFICIENCIES` in gamedata.js
- [x] **Wizard: achtergrond equipment** — opgelost in v55: nieuwe wizardstap `bg-equipment` met keuze A (specifiek pakket per PHB 2024) of B (50 GP) voor alle 16 achtergronden; wapens/items/ammo verwerkt in `obFinish()`; `BACKGROUND_EQUIPMENT_2024` in gamedata.js
- [x] **Achtergrond Features sectie verwijderd** — opgelost in v54: — In de 2024 PHB heeft een achtergrond geen aparte narrative features meer (zoals de 2014 PHB wel had). Een achtergrond geeft alleen: ability score increases, een Origin feat, 2 skill proficiencies, 1 tool proficiency en starting equipment. De feat *is* het background feature. De aparte "Achtergrond Features" kaart in de Features tab is dus overbodig en kan weg.
- [x] **Tool info-kaart met inline roller** — opgelost in v54: — Elke tool-chip in de Inventory tab is uitklapbaar (klik = open). Een kleine kaart toont: Ability (DEX/INT/etc.), Utilize-acties met DC en een 🎲 knop per actie die direct rolt (ability mod + proficiency bonus), en Craft-lijst puur informatief. Data: TOOL_ROLL_DATA in gamedata.js met ability, utilize-lijst (actie + DC) en craft-lijst per tool, conform PHB 2024 Chapter 6.

---

## UI Verbeteringen

- [x] **Persoonlijkheid verplaatst naar Notities tab** — opgelost in v60: roleplay-tekstveld hoort niet tussen mechanische stats; nu eerste kaart in Notities tab
- [x] **Talen verplaatst naar Features tab** — opgelost in v60: talen zijn proficiency-info, niet mechanische stats; nu onderaan Features tab na Feats
- [x] **Instellingen gegroepeerd met categorieën** — opgelost in v60: kopjes Weergave / Combat / Spreuken / Munten / Karakterbeheer; toekomstbestendig voor nieuwe instellingen
- [x] **Reset-knop minder prominent** — opgelost in v60: zit nu achter uitklapbare "Geavanceerd" sectie i.p.v. direct naast Sluiten; voorkomt ongelukken op mobiel

- [x] **Dubbele Sneak Attack verwijderd** — opgelost in v6
- [x] **Refresh knop** — toegevoegd in v5, verplaatst in v6
- [x] **Spell search/filter** — opgelost in v9
- [x] **Passive scores prominent tonen** — opgelost in v9
- [x] **Dice roller history** — opgelost in v8/v10
- [x] **Combat tab herordening** — opgelost in v15: HP en Wapens bovenaan, Death Saves onderaan
- [x] **Talen tag-picker** — opgelost in v18: dropdown + eigen talen via Enter, chips met × knopje
- [x] **Printweergave** — opgelost in v19: @media print CSS, alle tabs zichtbaar, printknop in header
- [x] **Educatieve tooltips** — opgelost in v26: korte tooltips bij Advantage/Disadvantage, Saving Throws, Concentration, Proficiency Bonus en Skills; puur CSS via .edu-tip klasse
- [x] **Magic Item Attunement verwijderd** — opgelost in v37: blok had geen functie die de inventory niet al dekt; drie losse tekstvelden werden bovendien niet opgeslagen in state
- [x] **CP en PP standaard verbergen** — opgelost in v38: koper en platina standaard verborgen net als EP; toggle in Instellingen
- [x] **Level veld read-only + Level Up knop** — opgelost in v42: level-inputveld is read-only; "Level Up" knop opent de wizard; voorkomt desync
- [x] **Rest-samenvatting pop-up** — opgelost in v43: compact overzicht na Short/Long Rest met HP hersteld, spell slots terug, exhaustion wijziging, resources gereset; kleurgecodeerde categorieën; modal in plaats van korte toast

---

## Instellingen

- [x] **Exhaustion Tracker aan/uit** — instelbaar via Instellingen (v11)
- [x] **Active Effects aan/uit** — instelbaar via Instellingen (v14)
- [x] **Spreuken Tab verbergen** — opgelost in v15
- [x] **Electrum (EP) verbergen** — opgelost in v15: standaard verborgen
- [x] **Weapon Mastery kolom verbergen** — opgelost in v15
- [x] **Achtergrond Features aan/uit** — opgelost in v17: toggle in Instellingen
- [x] **Death Saving Throws aan/uit** — opgelost in v18: toggle in Instellingen
- [x] **Beginner/Gevorderd modus** — opgelost in v29: knop in header, verbergt geavanceerde UI-elementen voor nieuwe spelers

---

## Backlog — Geplande verbeteringen

### Hoge prioriteit

- [x] **Hit Dice tracker + Short Rest interactie (PHB 2024)** — opgelost in v61: `hitDiceUsed` in state; totaal = level, die-type uit CLASSES_JSON; interactieve Short Rest modal met per-die keuze + roll-log; annuleerbaar; Long Rest herstelt alle Hit Dice (PHB 2024). Read-only display in Stats tab met kleurindicatie.
- [x] **Level-up wizard subklasse-keuze verplichten** — opgelost in v62: validatie in doLevelUp() blokkeert level up als de subklasse nog niet gekozen is; goud highlight op de keuze-opties als herinnering.
- [ ] **Level-up wizard ASI automatisch doorvoeren** — Nu toont de wizard de ASI/Feat-keuze puur informatief. Verbetering: als de speler "+2 op één ability" kiest, toon een dropdown om de ability te selecteren en pas die direct aan in de Stats tab. Zelfde voor "+1 op twee abilities". "Feat nemen" kan direct de feat-modal openen.
- [x] **Concentratie-herinnering bij schade** — opgelost in v64: bij schade via changeHP() en actieve concentratie toont een toast de spreuknam + DC; detecteert War Caster / Eldritch Mind (Advantage) en Resilient CON
- [x] **BACKGROUND_ABILITIES_2024 + BACKGROUND_SKILLS_2024** — opgelost in v65 (B1-B4): alle 15 achtergronden hebben +2/+1 ability bonussen + 2 skill proficiencies; automatisch verwerkt bij karakter aanmaken
- [x] **Wizard volgorde: achtergrond voor scores** — opgelost in v65 (B6): PHB 2024 volgorde correct
- [x] **Stap bg-abilities** — opgelost in v65 (B7): toont ability bonussen, bg-skills en feat overzichtelijk
- [x] **Talen stap** — opgelost in v65 (B5): speler kiest 2 extra talen; Common altijd aanwezig

- [ ] **Level-up wizard ASI automatisch doorvoeren** — Compacte "slots remaining" weergave in de Stats tab of header, zodat casters niet steeds naar de Spreuken tab hoeven te switchen om te checken hoeveel slots ze nog hebben.

### Middel prioriteit

- [ ] **HP kleur-indicatie in Stats tab** — Het HP Max veld in de Stats tab toont alleen een droog getal. Een kleine kleurindicatie (bijv. rood als je onder 50% zit) zou direct context geven zonder naar Combat te hoeven switchen.
- [ ] **Notities tab: simpele markdown-rendering** — De textarea's in Notities zijn puur platte tekst. Zelfs simpele markdown (bold, italic, lijstjes) zou de bruikbaarheid verhogen. Spelers schrijven vaak gestructureerde aantekeningen (NPC-namen, locaties, quest-objectives).
- [ ] **Spreuk Notities verplaatsen naar Notities tab** — Het "Spreuk Notities" tekstveld zit onderaan de Spreuken tab, maar is eigenlijk gewoon notities. Logischer bij de andere notities, of helemaal verwijderen.

### Lage prioriteit

- [ ] **Dark mode finetuning** — Het donkere thema ("Dungeon") zou kunnen profiteren van subtielere accenten; de gouden kleuren zijn vrij fel op een donkere achtergrond. Puur cosmetisch.
- [ ] **Toegankelijkheid (gefaseerd)** — fase 1: high contrast mode en dyslexie-vriendelijk font als toggle (puur CSS); fase 2: ARIA-labels en keyboard navigatie

---

## Bewust niet gedaan

- **Heroic Inspiration mechanisch koppelen** — is een bewuste spelerskeuze (inzetten na het zien van de uitkomst); een toast bij gebruik is de maximale meerwaarde; verdere integratie is overkill
- **Conditions mechanisch integreren** — te complex om half te doen; elk condition heeft andere effecten op andere acties; alleen zinvol als volledig systeem, anders meer verwarring dan hulp
- **Magic Item Attunement uitbreiden** — verwijderd (v37); pas relevant bij een volledig magisch-itemsysteem met statistieken en bonussen

---

## Afgerond (technisch fundament)

- [x] **Automatische berekeningen uitbreiden** — Passive Perception/Investigation/Insight, Spell Save DC, Spell Attack Bonus, Carrying Capacity
- [x] **Level up popup doet niets** — opgelost in v4
- [x] **Class features/species traits laden niet bij dropdown wissel** — opgelost in v5
- [x] **Combat tracker update niet bij klasse wijziging** — opgelost in v3

---

*Laatste update: maart 2026 — v66*

## Afgerond in v66 (Stap 2: Level-Up correctheid)

- [x] **C1: ASI doorvoeren verplicht voor Level Up** — Speler moet nu een ASI keuze maken (+2/+1/Feat) vóór de Level Up knop werkt; modal opent automatisch voor ability toewijzing
- [x] **C3/C4: Fighter en Rogue ASI levels** — Bevestigd correct aanwezig in level-up wizard (PHB 2024 tabel)
- [x] **C5: Barbarian Rage scaling** — Beschrijving toont complete scaling tabel; wizard toont upgrade meldingen op relevante levels
- [x] **C6: Fighter Second Wind** — Wizard toont "3 uses" op level 5, "4 uses" op level 10 conform PHB 2024 tabel
- [x] **C7: Monk Focus Points** — Correct aanwezig als "Monk's Focus (Focus Points)" ✅
- [x] **C8: Paladin Lay on Hands** — Correct aanwezig als Bonus Action ✅
- [x] **C9: Cleric Sear Undead** — Correct aanwezig met juiste naam en mechaniek ✅
- [x] **C10: Sorcerer Innate Sorcery** — Correct aanwezig met juiste beschrijving (advantage spell attacks + +1 save DC) ✅

