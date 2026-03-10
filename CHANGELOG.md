## v71.2 — Spell zoeken: "Alleen mijn klasse" filter
**Datum:** 2026-03-09

### Spell zoek-verbetering
- Nieuwe checkbox **"Mijn klasse"** (standaard aan) naast de zoekbalk in de Spreuk Bewerken modal
- Als de filter aan staat en het zoekveld leeg is: **browse-modus** — toont direct alle spells van je klasse, gesorteerd op level en naam
- Als de filter aan staat en je typt: zoekresultaten worden beperkt tot je klasse-spells
- Als de filter uit staat: zoek door alle 253 spells (oude gedrag)
- Checkbox verbergt automatisch als er geen klasse is gekozen
- Label toont de actuele klassennaam (bijv. "Cleric" i.p.v. "Mijn klasse")
- Max resultaten verhoogd van 8 naar 20 bij klassefilter (meer ruimte om te browsen)
- Resultaten gesorteerd op level (cantrips eerst) dan alfabetisch
- Teller "X resultaten — typ meer om te verfijnen" bij meer dan 20 hits

## v71.1 — UX: "Vrij" spell filter (geen concentratie)
**Datum:** 2026-03-09

### U1 — Spell filter "Vrij" (geen concentratie)
- Nieuwe filterknop **"Vrij"** in de Spreuken-tab naast de bestaande "Concentratie" filter
- Toont alleen spells die geen concentratie vereisen — ideaal als je al concentreert op een spell
- Knop licht subtiel paars op (pulse-animatie) wanneer je actief concentreert, als visuele hint
- Werkt samen met alle bestaande filters (data-advanced, verborgen in beginner-modus)
- Geen extra actie nodig: filter wordt automatisch gereset bij tab-wissel

### U3 — Inventory zoekbalk clear-knop
- Bleek al aanwezig (✕ knop naast zoekbalk + categorie-dropdown) — geen wijziging nodig

## v71 — PHB 2024 correctheidsaudit: 18 fixes
**Datum:** 2026-03-09

### Subclass features correcties (data.js, SUBCLASS_FEATURES_2024)

1. **Berserker Frenzy herschreven** — Oude 2014-beschrijving ("extra melee attack als Bonus Action + Exhaustion na Rage") vervangen door PHB 2024 versie: bij Reckless Attack tijdens Rage deal je extra schade op eerste hit per beurt (Rage Damage bonus x d6). Geen Exhaustion meer.
   - *Bron: PHB 2024 p.54, "Path of the Berserker — Level 3: Frenzy"*

2. **Zealot Warrior of the Gods herschreven** — Oude 2014-beschrijving ("gratis resurrectie") vervangen door PHB 2024 versie: pool van 4 d12's, Bonus Action om HP te herstellen, schaalt op lvl 6/12/17.
   - *Bron: PHB 2024 p.57, "Path of the Zealot — Level 3: Warrior of the Gods"*

3. **War Domain Spells gecorrigeerd** — "Divine Favor" verwijderd (staat niet in War Domain). Correct: Guiding Bolt, Magic Weapon, Shield of Faith, Spiritual Weapon (lvl 3) + hogere levels toegevoegd.
   - *Bron: PHB 2024 p.77, "War Domain Spells table"*

4. **War Priest uses gecorrigeerd** — Was "Prof Bonus x per Long Rest", correct is "WIS modifier (min 1) per Short of Long Rest".
   - *Bron: PHB 2024 p.77, "Level 3: War Priest"*

5. **War God's Blessing herschreven** — Oude beschrijving ("+10 op ally attack roll") vervangen door PHB 2024: Channel Divinity besteden om Shield of Faith of Spiritual Weapon te casten zonder slot en zonder Concentratie.
   - *Bron: PHB 2024 p.77, "Level 6: War God's Blessing"*

6. **Guided Strike uitgebreid** — Nu ook voor allies binnen 30 ft (kost Reaction), niet alleen voor jezelf.
   - *Bron: PHB 2024 p.77, "Level 3: Guided Strike"*

7. **Gloom Stalker Spells gecorrigeerd** — Fear stond op verkeerd level. Rope Trick (lvl 5), Greater Invisibility (lvl 13), Seeming (lvl 17) toegevoegd.
   - *Bron: PHB 2024 p.125, "Gloom Stalker Spells table"*

8. **Gloom Stalker Dread Ambusher herschreven** — Oude beschrijving ("extra attack met +1d8") vervangen door PHB 2024: Dreadful Strike 2d6 Psychic, WIS mod uses per LR, +10 ft speed eerste ronde.
   - *Bron: PHB 2024 p.125, "Level 3: Dread Ambusher"*

9. **Oath of Glory Peerless Athlete gecorrigeerd** — "Carry/push/drag/lift x10" verwijderd (staat niet in PHB 2024). Correct: jump distance +10 ft.
   - *Bron: PHB 2024 p.113, "Level 3: Peerless Athlete"*

### Class features correcties (data.js, CLASS_FEATURES_2024)

10. **Ranger Favored Enemy herschreven** — Oude 2014-beschrijving ("Bonus Action: mark een creature") vervangen door PHB 2024: altijd Hunter's Mark prepared, gratis casten zonder slot (schaalt met level).
    - *Bron: PHB 2024 p.119, "Level 1: Favored Enemy"*

11. **Ranger Deft Explorer herschreven** — Oude 2014-beschrijving ("Kies Canny of Roving") vervangen door PHB 2024: Expertise in 1 skill + 2 extra talen. Geen keuze meer.
    - *Bron: PHB 2024 p.120, "Level 2: Deft Explorer"*

12. **Wizard level 2 "Scholar" verwijderd** — Dit feature bestaat niet in PHB 2024. Wizard heeft geen level 2 class feature.
    - *Bron: PHB 2024 p.167, Wizard Features table — geen entry op level 2*

13. **Monk Uncanny Metabolism toegevoegd** (level 2) — Ontbrekend feature: bij Initiative roll met 0 Focus Points, herstel alle Focus Points + rol 1 Hit Die voor HP. 1x per Long Rest.
    - *Bron: PHB 2024 p.104, "Level 2: Uncanny Metabolism"*

14. **Cleric Channel Divinity recharge gecorrigeerd** — Was 'long', correct is 'short' (herstel 1 use bij Short Rest, alle bij Long Rest).
    - *Bron: PHB 2024 p.70, "Level 2: Channel Divinity"*

### Actiondata correcties (actiondata.js, CLASS_ACTIONS)

15. **Sorcerer Innate Sorcery: type action -> bonus, minLevel 5 -> 1** — PHB 2024: het is een Bonus Action vanaf level 1.
    - *Bron: PHB 2024 p.139, "Level 1: Innate Sorcery"*

16. **Ranger Hunter's Mark: type action -> bonus** — Hunter's Mark is een Bonus Action spell. Casting beschrijving bijgewerkt met gratis uses scaling.
    - *Bron: PHB 2024 p.119, "Level 1: Favored Enemy" + spell description*

17. **Wizard War Bond entry verwijderd** — Was per ongeluk onder Wizard geplaatst, hoort alleen bij Fighter (Eldritch Knight).

18. **Wizard Sculpt Spells: reaction -> action, minLevel 2 -> 3** — Het is onderdeel van het casten (geen Reaction). Beschikbaar vanaf subclass level 3, niet 2.
    - *Bron: PHB 2024 p.174, "Evoker — Level 3: Sculpt Spells"*

### Background data correcties

19. **Artisan skills gecorrigeerd** — "History" vervangen door "Investigation" conform PHB 2024.
    - *Bron: PHB 2024 p.178, "Artisan — Skill Proficiencies: Investigation and Persuasion"*

20. **Scribe achtergrond toegevoegd** aan BACKGROUNDS_2024, BACKGROUND_SKILLS_2024 (Investigation, Perception), BACKGROUND_ABILITIES_2024 (DEX, INT, WIS), BACKGROUND_FEATS_2024 (Skilled), BACKGROUND_TOOLS_2024 (Calligrapher's Supplies). Was al aanwezig in equipment/tool data maar ontbrak in deze lijsten.
    - *Bron: PHB 2024 p.183, "Scribe"*

### Sear Undead correctie (actiondata.js)

21. **Sear Undead beschrijving gecorrigeerd** — "WIS mod Radiant schade aan Undead die hun save slagen" is fout. PHB 2024: WIS mod x d8 Radiant schade aan Undead die hun save MISLUKKEN. Scaling bijgewerkt (2d8 lvl 7, 3d8 lvl 13, 4d8 lvl 18).
    - *Bron: PHB 2024 p.71, "Level 5: Sear Undead"*

## v70 — Sticky balk, Conditions impact, Spells auto-hide, Gedeeld inventory
**Datum:** 2026-03-05

### A7/A8 — Sticky HP + Conditions balk
- Nieuwe sticky balk direct onder de tabs, altijd zichtbaar op elke tab
- Toont HP (huidige / max) met kleurcodering: groen (>50%), oranje (25-50%), rood pulsend (<25%)
- Klikken op HP-blok navigeert naar Karakter-tab
- Actieve conditions als klikbare badges: rood voor negatieve conditions, groen voor positieve
- Balk update automatisch bij HP-wijzigingen en condition-toggles

### A4 — Condition impact op acties
- Klikken op een condition-badge in de sticky balk opent een popup
- Popup toont per condition precies wat je WEL en NIET meer kunt doen (PHB 2024)
- Alle 14 PHB 2024 conditions gedekt: Blinded, Charmed, Deafened, Frightened, Grappled, Incapacitated, Invisible, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned, Unconscious
- Kleurgecodeerd: ❌ negatief, ✅ positief, ℹ️ info

### A6 — Spells tab auto-hide voor niet-casters
- Spells tab verbergt automatisch bij niet-caster klassen (Barbarian, Fighter, Monk, Rogue)
- Caster klassen (Bard, Cleric, Druid, Paladin, Ranger, Sorcerer, Warlock, Wizard) zien de tab altijd
- Handmatige override via Instellingen blijft werken (Zichtbaar / Verborgen forceert de keuze)
- Tab herrefresht bij klasse-wijziging

### A5 — Inventory splitsen (persoonlijk + gedeeld)
- Nieuwe sectie "🤝 Gedeeld (groep)" bovenaan de Inventory-tab, collapsible
- Groepsgeld (CP/SP/GP/PP) apart bijhouden
- Gedeelde items toevoegen/bewerken/verwijderen
- Persoonlijk gedeelte duidelijk gelabeld
- sharedInventory opgeslagen in karakter state

### Bronnen PHB 2024
- Conditions: PHB 2024 Appendix C (Rules Glossary) p.363-377
  - Blinded p.363, Charmed p.363, Deafened p.365, Frightened p.367
  - Grappled p.367, Incapacitated p.369, Invisible p.370, Paralyzed p.371
  - Petrified p.372, Poisoned p.372, Prone p.372, Restrained p.373
  - Stunned p.376, Unconscious p.377

## v69 — Actie-tab: Acties per klasse (PHB 2024)
**Datum:** 2026-03-04

### Nieuw
- **Actie Overzicht** in de Actie-tab: collapsible kaart met alle acties, bonus acties en reacties voor de geselecteerde klasse + level
- Universele acties (Attack, Dash, Disengage, Dodge, Help, Hide, Influence, Magic, Ready, Search, Study, Utilize) altijd zichtbaar
- Opportunity Attack als universele reactie
- Klasse-specifieke data voor alle 12 PHB 2024 klassen: Barbarian, Bard, Cleric, Druid, Fighter, Monk, Paladin, Ranger, Rogue, Sorcerer, Warlock, Wizard
- Automatisch gefilterd op beschikbaar level (minLevel per entry)
- Nieuwe JS module: `actiondata.js` met `CLASS_ACTIONS` data en `renderActieOverzicht()`
- Actie overzicht herrendert automatisch bij klasse- of levelwijziging
- Responsive layout: 2-koloms naam/beschrijving op desktop, 1-kolom op telefoon (≤520px)

### Bronnen PHB 2024
- Universele acties: PHB 2024 p.15 (Actions table)
- Barbarian: Rage (p.51), Reckless Attack (p.52), Brutal Strike (p.53), Extra Attack (p.52)
- Bard: Bardic Inspiration (p.59), Countercharm (p.60), Battle Magic/Cutting Words (p.63-64)
- Cleric: Channel Divinity (p.67), Sear Undead (p.68), Divine Intervention (p.68)
- Druid: Wild Shape (p.76), Wild Companion (p.77)
- Fighter: Second Wind (p.90), Action Surge (p.91), Extra Attack (p.91), Battle Master maneuvers (p.93-95)
- Monk: Monk's Focus (p.102), Deflect Attacks (p.102), Stunning Strike (p.103)
- Paladin: Lay on Hands (p.108), Divine Smite (p.108), Channel Divinity Divine Sense (p.108)
- Ranger: Hunter's Mark (p.114), Extra Attack (p.115), Tireless (p.115), Nature's Veil (p.116)
- Rogue: Sneak Attack (p.129), Cunning Action (p.129), Steady Aim (p.130), Uncanny Dodge (p.130)
- Sorcerer: Metamagic/Quickened Spell (p.141), Innate Sorcery (p.139)
- Warlock: Pact Magic (p.152), Eldritch Blast cantrip, Misty Escape (p.159)

# D&D Character Sheet — Changelog

---

## v68
**Nieuwe UI tabstructuur (PHB 2024 — Roadmap Stap 4)**

De 8-tabs navigatie is herstructureerd naar 4 vaste hoofdtabs voor snellere toegang tijdens een sessie.

### Wijzigingen

**4 hoofdtabs (altijd zichtbaar in navigatie):**
- 🧙 **Karakter** — Stats + Features + Talen samengevoegd (was: Stats tab + aparte Features tab)
- ⚔️ **Actie** — Combat, resources, conditions, wapens (was: Combat tab)
- 🎒 **Inventory** — Ongewijzigd
- ✨ **Spreuken** — Ongewijzigd, verborgen voor non-casters

**Overlay panels (bereikbaar via snelknoppen in Actie tab):**
- ⬆️ Level Up — knop bovenin Actie tab
- 🎲 Dice — knop bovenin Actie tab
- 📝 Notities — knop bovenin Actie tab

**Technische wijzigingen:**
- `tab-stats` hernoemd naar `tab-karakter`, features-inhoud erin samengevoegd
- `tab-combat` hernoemd naar `tab-actie`
- `tab-features` verwijderd als losse tab (inhoud in Karakter tab)
- Dice/Notes/LevelUp krijgen class `tab-overlay` — standaard verborgen, via `switchTab()` te openen
- `switchTab()` bijgewerkt voor alle nieuwe tab-namen + ondersteunt nog beide varianten
- CSS: 4-koloms grid voor nav, media query voor schermen ≤380px
- `settings.js` en `index.html` bijgewerkt: alle `switchTab('stats')` → `switchTab('karakter')`

---

## v67
**Class Features Database uitgebreid naar level 10 (PHB 2024 — Roadmap Stap 3)**

De `CLASS_FEATURES_2024` database is uitgebreid van level 5 naar level 10 voor alle 12 klassen. Spelers die een karakter levelen tot level 6-10 zien nu alle correcte basis class features in hun karakterblad.

### Toegevoegde features per klasse

**Rogue** — level 5: Cunning Strike (ontbrak); level 6: Expertise (2e); level 7: Evasion + Reliable Talent
**Fighter** — level 9: Indomitable + Tactical Master; Tactical Shift gecorrigeerd naar level 4/5
**Wizard** — level 5: Memorize Spell (na Short Rest prepared spell wisselen)
**Cleric** — level 7: Blessed Strikes (Divine Strike of Potent Spellcasting); level 10: Divine Intervention
**Paladin** — level 6: Aura of Protection (+CHA op saves); level 9: Abjure Foes; level 10: Aura of Courage
**Ranger** — level 6: Roving (+10 Speed + Climb/Swim); level 9: Expertise; level 10: Tireless
**Barbarian** — level 7: Feral Instinct + Instinctive Pounce; level 9: Brutal Strike
**Bard** — level 7: Countercharm; level 9: Expertise (2e); level 10: Magical Secrets; Font of Inspiration gecorrigeerd
**Druid** — level 5: Wild Resurgence beschrijving gecorrigeerd; level 7: Elemental Fury
**Monk** — level 5: Stunning Strike beschrijving gecorrigeerd; level 6: Empowered Strikes; level 7: Evasion; level 9: Acrobatic Movement; level 10: Heightened Focus + Self-Restoration
**Sorcerer** — level 7: Sorcery Incarnate; level 10: Metamagic (2 extra opties)
**Warlock** — level 9: Contact Patron; Pact Magic + Magical Cunning beschrijvingen gecorrigeerd

### Combat resource trackers — ontbrekende nieuwe features (hotfix)
- **Fighter**: Indomitable (level 9) pip-tracker toegevoegd in Combat tab
- **Warlock**: Contact Patron (level 9) + Magical Cunning (level 2) trackers toegevoegd
- **Cleric**: Nieuwe `crCleric()` functie — Channel Divinity + Divine Intervention tracker
- **Ranger**: Nieuwe `crRanger()` functie — Favored Enemy + Tireless tracker
- **Sorcerer**: Nieuwe `crSorcerer()` functie — Sorcery Points + Innate Sorcery + Sorcerous Restoration
- **Bard**: Nieuwe `crBard()` functie — Bardic Inspiration tracker (met juiste die-schaling en Short/Long Rest)
- Cleric, Ranger, Sorcerer en Bard toonden voorheen **geen** Combat tab resources — opgelost

- Rogue: p.129-130 | Fighter: p.91-92 | Wizard: p.165-167 | Cleric: p.69-70
- Paladin: p.110-111 | Ranger: p.120-121 | Barbarian: p.51-52
- Bard: p.59-60 | Druid: p.80-81 | Monk: p.102-103
- Sorcerer: p.140-141 | Warlock: p.153-154

---

## v66
**Level-Up correctheid (PHB 2024 — Roadmap Stap 2)**

Alle bekende PHB 2024 fouten in klasse-features en de level-up wizard zijn gecorrigeerd.

### C1: ASI validatie verplicht vóór Level Up
- Speler moet nu verplicht een ASI keuze maken (+2/+1/Feat) voordat Level Up knop werkt
- Toast + goudkleurige highlight op de wizard-opties als de keuze ontbreekt
- Na Level Up: ASI modal opent automatisch voor ability score toewijzing
- Ability scores worden direct bijgewerkt in state en gereflecteerd in alle stats
- Cap van 20 blijft van kracht (PHB 2024 p.35)

### C3: Fighter ASI levels — bevestigd correct
- Fighter krijgt ASI op level 4, 6, 8, 12, 14, 16 conform PHB 2024 tabel p.91
- Level 6 ASI was al aanwezig in FIGHTER_LEVELS ✅

### C4: Rogue ASI levels — bevestigd correct
- Rogue krijgt ASI op level 4, 8, 10, 12, 16 conform PHB 2024
- Level 10 ASI was al aanwezig in ROGUE_LEVELS ✅

### C5: Barbarian Rage — beschrijving en wizard info bijgewerkt
- data.js: Rage beschrijving toont nu complete scaling tabel (2→3→4→5→6→∞ uses, +2→+3→+4 damage)
- Level-up wizard level 3: toont nu "Nu 3 Rage uses (was 2)"
- Level-up wizard level 6: toont nu "Nu 4 uses, schade stijgt naar +3"
- Level-up wizard level 9: bevestigt dat Rage damage +3 blijft op level 9
- Combat tab crBarbarian() schaalt al correct op basis van level ✅
- Bron: PHB 2024 Barbarian Features tabel

### C6: Fighter Second Wind — wizard info bijgewerkt
- Level-up wizard level 5: toont nu "Second Wind: nu 3 uses" + Tactical Shift uitleg
- Level-up wizard level 10: toont nu "Second Wind: nu 4 uses"
- data.js: maxUses al correct op 2 (start) ✅
- Bron: PHB 2024 p.86 Fighter Features tabel, Second Wind kolom

### C7: Monk — Focus Points correct
- Feature heet "Monk's Focus (Focus Points)" — bevestigd aanwezig ✅
- Bron: PHB 2024 p.107 "Level 2: Monk's Focus"

### C8: Paladin Lay on Hands — Bonus Action correct
- data.js: "Bonus Action: raak een creature..." — bevestigd aanwezig ✅
- Bron: PHB 2024 Paladin klasse

### C9: Cleric — Sear Undead correct
- Feature naam en beschrijving correct: "Sear Undead" met WIS mod × d8 radiant ✅
- Bron: PHB 2024 p.70

### C10: Sorcerer Innate Sorcery — correcte beschrijving aanwezig
- "Advantage op spell attack rolls + +1 spell save DC" — bevestigd correct ✅
- Bron: PHB 2024 Sorcerer klasse

---


## v65
**Character Creation correctheid (PHB 2024 — Roadmap Stap 1)**

Volledige implementatie van de PHB 2024 character creation regels in de onboarding wizard.

### Nieuw: BACKGROUND_ABILITIES_2024 data (B2)
- Alle 15 achtergronden hebben nu correcte ability score bonus data: +2 op primary ability, +1 op secondary
- Gebaseerd op PHB 2024 hoofdstuk 2 (Determine Origin)

### Nieuw: BACKGROUND_SKILLS_2024 data (B4)
- Alle 15 achtergronden geven automatisch 2 skill proficiencies
- Worden verwerkt in `skillProf` bij het aanmaken van het karakter

### Nieuw: STANDARD_LANGUAGES_2024 data (B5)
- Volledige lijst van standaard talen (PHB 2024)

### Wizard volgorde aangepast (B6)
- Achtergrond wordt nu **vóór** ability scores gekozen (correcte PHB 2024 volgorde)
- Nieuwe stapvolgorde: naam → ras → klasse → tools → achtergrond → bg-tools → bg-abilities → scores → skills → equipment → bg-equipment → talen → klaar

### Nieuw: Stap bg-abilities (B7)
- Toont welke ability score bonussen (+2/+1) de gekozen achtergrond geeft
- Toont automatisch meegekregen skill proficiencies
- Toont de Origin Feat van de achtergrond
- Scores-scherm toont banner met bg-bonussen als herinnering

### Nieuw: Ability score bonussen automatisch toepassen (B1)
- Bij `obFinish()` worden +2 en +1 bonussen direct opgeteld bij de gekozen scores
- Max ability score blijft 20 (PHB 2024 cap)

### Nieuw: Background skills automatisch in skillProf (B3)
- `obFinish()` verwerkt nu zowel klasse-skills als achtergrond-skills in `skillProf`
- Geen overlap-probleem: beide worden op 'prof' gezet

### Nieuw: Talen stap (B5)
- Nieuwe wizard-stap 'talen' vóór 'klaar'
- Speler kiest 2 extra talen uit de standaard talen lijst
- Common wordt altijd automatisch toegevoegd
- Talen worden opgeslagen als komma-gescheiden string in `state.languages`

### Karakter-samenvatting uitgebreid
- Toont nu: ability bonussen, bg-skills en gekozen talen in het overzichtscherm

---

## v64
**Concentratie-herinnering bij schade (PHB 2024)**


- Als je geconcentreerd bent op een spreuk en je ontvangt schade via de HP-tracker, verschijnt er automatisch een toast-melding
- De melding toont de naam van de actieve concentratiespread en de DC die gegooid moet worden
- DC = het hoogste van 10 of de helft van de ontvangen schade (naar boven afgerond), conform PHB 2024
- De CON modifier wordt direct meegetoond zodat je snel kunt berekenen wat je nodig hebt
- Detecteert automatisch voordeel-feats:
  - **War Caster** → meldt Advantage op de save
  - **Eldritch Mind** (Warlock invocatie) → meldt Advantage op de save
  - **Resilient (CON)** → meldt dat proficiency van toepassing is
- Toast blijft 6 seconden zichtbaar (langer dan normaal) zodat je rustig kunt gooien
- Melding verschijnt alleen bij schade, niet bij healing
- **Bugfix:** Concentration tracker toonde `&#x1F300;` als letterlijke tekst i.p.v. 🌀 emoji — `textContent` vervangen door `innerHTML`
- **Bugfix:** HP-log toonde `&#x2192;` als letterlijke tekst i.p.v. → pijl — HTML-entities worden nu omgezet voor `textContent`

---

## v63
**Bugfix: Duplicate variabele crashte JavaScript**
- In `doLevelUp()` in `render.js` werd `const cls` twee keer gedeclareerd binnen dezelfde functie scope (regels 4097 en 4171)
- Dit veroorzaakte een `SyntaxError: Identifier 'cls' has already been declared` bij het laden van de pagina
- JavaScript kon hierdoor geen enkel event handler meer registreren — klikken op knoppen, tabs en links deed niets
- Oplossing: de tweede declaratie verwijderd; de bestaande `cls` variabele van bovenaan de functie wordt hergebruikt
- Alle JS-bestanden gevalideerd met `node --check` — geen fouten meer

---

## v62
**Bug fix: Level-up wizard subklasse-keuze verplichten**
- `doLevelUp()` blokkeert nu het level up als je op het subklasse-level bent (bijv. Barbarian level 3) zonder een subklasse gekozen te hebben
- Goud highlight op de keuze-opties als visuele herinnering waar je moet klikken
- ASI/Feat automatisch doorvoeren toegevoegd aan de verbeterlijst (backlog)

---

## v61
**Hit Dice tracker + interactieve Short Rest (PHB 2024)**

### Hit Dice tracking
- Nieuw veld `hitDiceUsed` in state houdt bij hoeveel Hit Dice er uitgegeven zijn
- Totaal Hit Dice = level; die-type wordt automatisch opgehaald uit `CLASSES_JSON` (bijv. Fighter = d10, Sorcerer = d6)
- Het oude tekst-invoerveld in Stats tab is vervangen door een read-only display: `[remaining]/[total]d[type]`
- Display kleurt goud als je onder de helft zit, rood als je bijna op bent
- `renderHitDiceDisplay()` wordt aangeroepen bij renderAll, rest, level-up

### Interactieve Short Rest
- Bij klikken op Short Rest opent nu een **modal** in plaats van automatisch 1 die te rollen
- Modal toont: die-type, CON modifier, beschikbare dice
- **"Rol Hit Die"** knop: rolt 1d[type] + CON mod (min. 1 HP), trekt een Hit Die af, toont resultaat in een roll-log
- Speler kan na elke roll kiezen om nog een die uit te geven (conform PHB 2024: "You can decide to spend an additional Hit Point Die after each roll")
- **"Klaar"** knop: sluit het modal en toont het normale rest-summary met totaal gehelde HP, dice uitgegeven en herstelde features/resources
- **"Annuleer"** knop: herstelt HP en Hit Dice naar de staat voor de rest — alsof de rest niet heeft plaatsgevonden
- Roll-knop wordt automatisch uitgeschakeld als alle dice op zijn of HP vol is

### Long Rest — alle Hit Dice hersteld (PHB 2024)
- Long Rest herstelt nu **alle** uitgegeven Hit Dice (`hitDiceUsed = 0`)
- Dit volgt de PHB 2024 regel: "You regain all lost Hit Points and all spent Hit Point Dice"
- Rest-summary toont hoeveel Hit Dice er hersteld zijn

---

## v60
**UI herindeling: tabs logischer + instellingen gegroepeerd**

### Persoonlijkheid verplaatst naar Notities tab
- Het tekstveld "Persoonlijkheid" (traits, ideals, bonds, flaws) stond in de Stats tab tussen mechanische getallen — dit is roleplay-informatie
- Verplaatst naar de Notities tab als eerste kaart, met 🎭 icoon en iets groter invoerveld
- Stats tab bevat nu alleen mechanische data (ability scores, skills, saves, passieve scores)

### Talen verplaatst naar Features tab
- Talen stonden in de Stats tab maar zijn achtergrond/proficiency-informatie, geen mechanische stats
- Verplaatst naar de Features tab onderaan, na Feats — logischer plek naast andere proficiencies
- Volledige dropdown (Standaard + Zeldzaam) en custom-taal invoer werken ongewijzigd

### Instellingen gegroepeerd met categorieën
- De platte lijst van 8+ toggles is nu gegroepeerd onder duidelijke kopjes:
  - 🎨 **Weergave** — Thema
  - ⚔️ **Combat** — Exhaustion, Active Effects, Death Saves, Weapon Mastery
  - ✨ **Spreuken** — Spreuken Tab tonen/verbergen
  - 💰 **Munten** — Electrum, CP & PP
  - 🧙 **Karakterbeheer** — Multi-karakter slots
- Toekomstbestendig: nieuwe instellingen (bijv. Toegankelijkheid) passen makkelijk in een categorie

### Reset-knop minder prominent
- "Reset karakter" stond direct naast "Sluiten" — één misdruk op een telefoon en je karakter is weg
- Reset-knop zit nu achter een uitklapbare "⚠️ Geavanceerd" details-sectie onderaan de instellingen
- Extra toelichting: "Verwijdert het huidige karakter permanent"

---

## v59
**Achtergrond equipment correcties conform PHB 2024**

### Gekozen tools als equipment meegeven (6 achtergronden gefixt)
- Achtergronden waarbij je een tool *kiest* als proficiency (bijv. Artisan's Tools, Musical Instrument, Gaming Set) gaven die tool niet als fysiek item mee in je inventory
- Het PHB 2024 zegt bij al deze achtergronden: *"(same as above)"* — je krijgt de tool die je kiest ook als equipment
- Nieuw veld `toolGearFromChoice: true` in `BACKGROUND_EQUIPMENT_2024` markeert deze achtergronden
- `obFinish()` voegt de gekozen tool (`ob.bgToolChoice`) nu automatisch toe aan de inventory
- Betreft de volgende achtergronden:
  - **Artisan** — gekozen Artisan's Tools (bijv. Smith's Tools) wordt nu als item meegegeven
  - **Entertainer** — gekozen Musical Instrument (bijv. Lute) wordt nu als item meegegeven
  - **Guard** — gekozen Gaming Set (bijv. Dice Set) wordt nu als item meegegeven
  - **Noble** — gekozen Gaming Set wordt nu als item meegegeven
  - **Soldier** — gekozen Gaming Set wordt nu als item meegegeven
- Equipment preview in de wizard en het Klaar-scherm tonen de gekozen tool nu ook

### Wayfarer equipment aangevuld
- Wayfarer miste een Gaming Set (any) als inventory item — conform PHB 2024 krijgt de Wayfarer naast Thieves' Tools ook een Gaming Set

### Book types gecorrigeerd
- **Acolyte**: Book was "history", moet "prayers" zijn conform PHB 2024
- **Hermit**: Book was "blank", moet "philosophy" zijn conform PHB 2024

---

## v58
**Tool inventory check + Reset karakter ruimt op**

### Tool roll blokkeert zonder tool in inventory
- Bij het klikken op een 🎲 Rol-knop bij een tool-actie wordt nu eerst gecontroleerd of de tool daadwerkelijk in je inventory zit
- Als je wel proficiency hebt maar de tool niet bezit (bijv. Thieves' Tools niet in je inventory), krijg je een waarschuwing: "Je hebt geen [tool] in je inventory — je kunt deze tool niet gebruiken!"
- De dice roll wordt niet uitgevoerd — je moet de tool eerst toevoegen aan je inventory
- Matching is case-insensitive op naam

### Reset karakter verwijdert entry uit karakterlijst
- Voorheen bleef een gereset karakter als "Nieuw Karakter" in de karakterlijst staan — dit leidde tot meerdere lege entries
- Nu wordt het karakter volledig verwijderd uit de index bij reset
- Als er nog andere karakters bestaan, wordt automatisch naar het eerste geswitcht
- Als er geen karakters meer zijn, wordt een schone default "Nieuw Karakter" aangemaakt
- De karakterlijst in Instellingen blijft schoon na herhaald resetten

---

## v57
**Mobiele fixes: passieve scores overflow + tab-wissel scroll**

### Passieve scores tekstbalk overloop gefixt
- De drie passieve scores (Perception, Investigation, Insight) vielen op smalle telefoonschermen buiten de kaart
- Blokken gebruiken nu `flex:1 1 0` en `min-width:0` in plaats van `min-width:70px` — ze delen de beschikbare breedte gelijkmatig
- Labels krijgen `white-space:nowrap; overflow:hidden; text-overflow:ellipsis` zodat ze nooit buiten de kaart lopen
- Container gap verkleind van 12px naar 8px en `flex-wrap:nowrap` zodat alle drie blokken altijd op één rij staan
- Extra media query op ≤380px: kleinere font-size en gap voor de smalste telefoons

### Tab-wissel scrollt nu naar boven
- Bij elke tab-wissel wordt `window.scrollTo({top:0})` aangeroepen
- Dit voorkomt dat je op mobiel ergens halverwege of onderaan een nieuwe tab terechtkomt
- Vooral merkbaar bij het klikken op een dice roll vanuit een andere tab: je komt nu bovenaan de Dice tab terecht in plaats van onderaan

---

## v55
**Wizard: Achtergrond tool keuze + Achtergrond equipment**

### Wizard: Achtergrond Tool Proficiency (nieuwe stap)
- Nieuwe wizardstap `bg-tools` toegevoegd direct na de achtergrondkeuze
- Achtergronden met een **vaste** tool (Criminal → Thieves' Tools, Hermit → Herbalism Kit, etc.) tonen een informatievenster en slaan automatisch door
- Achtergronden met een **keuze** (Artisan → Artisan's Tool, Entertainer → instrument, Guard/Noble/Soldier → Gaming Set) tonen een keuzegrid vergelijkbaar met de klasse-tool-stap
- Gekozen achtergrond-tool wordt opgeslagen in `ob.bgToolChoice` en samengevoegd met klasse-tools in `state.tools`
- Duplicaten tussen klasse- en achtergrond-tools worden automatisch verwijderd
- `BACKGROUND_TOOL_PROFICIENCIES` toegevoegd aan `gamedata.js` met alle 16 PHB 2024 achtergronden

### Wizard: Achtergrond Equipment (nieuwe stap)
- Nieuwe wizardstap `bg-equipment` toegevoegd na de tool-keuze
- Alle 16 achtergronden hebben keuze A (specifiek uitrustingspakket conform PHB 2024) of B (50 GP)
- `BACKGROUND_EQUIPMENT_2024` toegevoegd aan `gamedata.js` met volledig data-pakket per achtergrond
- Verwerking in `obFinish()`:
  - Goud wordt opgeteld bij klasse-startgoud
  - Wapens worden toegevoegd aan de wapentabel (geen duplicaten)
  - Ammo gaat naar inventory
  - Tool-gear wordt als inventory-item toegevoegd (informatief)
  - Overige items gaan naar inventory met label `Achtergrond`
- Samenvatting op het Klaar-scherm toont beide uitrustingssecties (klasse én achtergrond)
- Auto-skip: stap `bg-tools` wordt overgeslagen als de achtergrond geen keuze vereist (terug-knop respecteert dit ook)
- Achtergrond wijzigen reset automatisch `bgToolChoice` en `bgEquipmentOption`
- Mobiel compatible: grid past zich aan smalle schermen aan, opties zijn full-width touch-vriendelijk

---


**Tool info-kaart + Achtergrond Features verwijderd**

### Achtergrond Features kaart verwijderd (Features tab)
- De "Achtergrond Features" kaart was een overblijfsel van de 2014 PHB. In de 2024 PHB heeft een achtergrond geen aparte narrative features — de Origin Feat *is* het background feature.
- Kaart volledig verwijderd uit de Features tab
- "+ Achtergrond" knop verwijderd uit de features-actiebalk
- Toggle in Instellingen verwijderd (niet meer relevant)

### Tool info-kaart met inline roller (Inventory tab)
- Elke tool-chip (klasse tools én extra tools) is nu uitklapbaar via ▶ knop
- Uitklapkaart toont drie secties conform PHB 2024 Chapter 6:
  - **Ability** — welke ability score gebruikt wordt (bijv. DEX voor Thieves' Tools)
  - **Utilize** — lijst van acties met DC en 🎲 Rol-knop per actie
  - **Craft** — wat je met de tool kunt maken (puur informatief)
- Rol-knop rolt 1d20 + ability modifier + proficiency bonus (alleen als proficient)
- Resultaat toont actienaam, DC en direct of de check geslaagd/mislukt is
- Resultaat verschijnt in Dice tab history (net als skills)
- TOOL_ROLL_DATA toegevoegd aan gamedata.js: alle PHB 2024 tools met ability, utilize-acties en craft-lijst
- Mobiel: op smalle schermen wrapt de Rol-knop naar een eigen rij zodat hij altijd volledig zichtbaar is

---

## v54
**Mobiele compatibiliteit — audit v41–v54**

Alle features na v40 gecontroleerd op telefooncompatibiliteit. v40 bevatte al een expliciete "mobiel-proof" melding; daarna zijn 9 versies uitgebracht zonder systematische mobiele check. Onderstaande fixes:

### Inventory-item rij (v36/v42/v45/v49)
- `flex-wrap: wrap` op ≤540px: naam op eigen volledige breedte, extra knoppen (🧪, Ammo, ℹ️, ✕) wrappen naar tweede rij

### Inventory zoekbalk (v47/v48)
- Op ≤420px: input neemt volle breedte, dropdown + × knop op eigen rij
- `max-height` zoekresultaten verlaagd naar 200px op mobiel (toetsenbord dekt anders de lijst)
- `-webkit-overflow-scrolling: touch` + `overscroll-behavior: contain` voor iOS momentum scrolling

### ℹ️ Beschrijving knop (v49)
- `.inv-desc-btn` klasse: `min-height: 34px`, `min-width: 34px`; ook `btn` klasse toegevoegd voor consistente styling

### Wapentabel thrown kolom (v45)
- Thrown checkbox/label: `min-height: 36px` en `18×18px` checkbox voor betrouwbaar tappen

### Point buy knoppen (v46)
- `+` / `−` knoppen in point buy stap: `min-width/min-height: 36px` via `.ob-ability-slot button.btn`

### color-mix() iOS Safari fix (v45/v46)
- `color-mix(in srgb, ...)` vervangen door `rgba()` equivalenten — `color-mix()` vereist iOS Safari ≥ 16.4

### Score methode kiezer (v46)
- `min-width` verlaagd van 100px → 80px; op ≤380px stacken de drie knoppen verticaal

### Weapon/armor proficiencies grid (v44)
- Fallback naar `grid-template-columns: 1fr` op ≤360px

### Modals (v43)
- `.modal` op ≤480px: `padding: 16px`, `max-height: 88vh`
- Rest summary content: `max-height: 55vh` met touch scroll

### Feat bonus badges (v41)
- Kleinere `font-size` en `padding` op ≤480px

## v49
**Itembeschrijving ook zichtbaar vanuit de inventory**

- Items die via de zoekbalk zijn toegevoegd bewaren nu hun beschrijving in `state.inventory` (veld `desc`)
- Een `ℹ️` knopje verschijnt rechts in de inventoryrij als het item een beschrijving heeft
- Klikken klapt de beschrijving inline uit onder de rij; nogmaals klikken klapt hem weer in
- Uitklapstatus (`_descOpen`) wordt bijgehouden in state maar niet opgeslagen — begint altijd ingeklapt
- Werkt voor alle items uit de database met een beschrijving (Torch, Healer's Kit, Rope, etc.)
- Items zonder beschrijving (handmatig toegevoegd of geen `desc` in database) krijgen geen knopje

---

## v48
**Inventory zoekbalk: beschrijvingen, opschonen en bugfix**

### Beschrijvingen bij items
- Items met tijdsduur, gebruik of speciale werking hebben nu een uitklapbare beschrijving
- Knopje `ℹ️ Beschrijving` verschijnt onder het item in de zoekresultaten als er een beschrijving beschikbaar is
- Klik op het knopje klapt de beschrijving uit of in; klikken op het item zelf voegt het nog steeds toe
- Beschrijvingen zijn aanwezig bij: alle lichtbronnen (Candle, Torch, Lamp, Lanterns, Oil Flask, Tinderbox), touw en klimmen, medische items (Healer's Kit, Antitoxin, Potion of Healing, etc.), schrijfmateriaal (Spellbook, Book), speciale spullen (Caltrops, Ball Bearings, Hunting Trap), gereedschap (Crowbar, Lock, Manacles, etc.), spellcasting foci (Component Pouch, Holy Symbol: Emblem, etc.) en meer

### Wapens en armor verwijderd uit de zoekdatabase
- Wapens (Simple/Martial Melee en Ranged) en armor (Light/Medium/Heavy) en Shield zijn bewust verwijderd uit de Inventory zoekbalk
- Wapens worden al bijgehouden in de **Combat tab** (wapentabel + weapon picker)
- Armor wordt al bijgehouden in de **Stats tab** (armor dropdown + shield checkbox)
- Ze in Inventory dupliceren zou alleen tot verwarring en dubbel bijhouden leiden
- Ammunition blijft wél in de database: pijlen en bolts horen thuis in Inventory (gekoppeld aan ammo-trackers)

### Categorieën herschikt en vernederlandst
De categorieën zijn logischer ingedeeld en hebben nu Nederlandstalige namen:
Ammunition · Licht & Vuur · Voedsel & Water · Medisch & Consumables · Touw & Klimmen · Gereedschap & Inbreken · Navigatie & Onderzoek · Schrijfmateriaal · Kleding & Persoonlijk · Opbergen & Transport · Kamperen & Overleven · Spellcasting Focus · Speciale Spullen · Pack

### Bugfixes
- **Typo gecorrigeerd**: categorie-dropdown toonde "Alle categorieë" (zonder N) — is nu "Alle categorieën"
- **Variabelenamen gesynchroniseerd**: render.js verwees nog naar `PHB_ITEMS` / `.cat` / `.price` / `.note` uit een eerdere opzet; nu correct `ITEMS_DATABASE` / `.category` / `.cost` / `.notes` / `.desc`

---

## v47
**Inventory item zoekbalk met PHB 2024 database**

### Zoekbalk in Inventory tab
- Zoekveld bovenaan de Uitrusting-kaart: typ om live te zoeken op naam, categorie of notities
- Categorie-dropdown naast het zoekveld filtert op categorie (wapens, armor, adventuring gear, etc.)
- Maximaal 40 resultaten tegelijk zichtbaar; lijst scrolt verticaal
- Elk resultaat toont naam, categorie, gewicht en prijs (gp/sp/cp automatisch omgezet)
- Klik op een resultaat → item wordt direct toegevoegd aan inventory
- Zoekbalk en resultaten worden automatisch gesloten na toevoegen; toast bevestigt het item
- `+ Voeg leeg item toe` knop blijft beschikbaar voor handmatig invoeren

### PHB 2024 itemdatabase (177 items in `ITEMS_DATABASE`)
Volledig uitgewerkt per categorie:
- **Simple Melee Weapons** (10): Club, Dagger, Greatclub, Handaxe, Javelin, Light Hammer, Mace, Quarterstaff, Sickle, Spear
- **Simple Ranged Weapons** (4): Dart, Light Crossbow, Shortbow, Sling
- **Martial Melee Weapons** (18): Battleaxe, Flail, Glaive, Greataxe, Greatsword, Halberd, Lance, Longsword, Maul, Morningstar, Pike, Rapier, Scimitar, Shortsword, Trident, Warhammer, War Pick, Whip
- **Martial Ranged Weapons** (7): Blowgun, Hand Crossbow, Heavy Crossbow, Longbow, Musket, Net, Pistol
- **Ammunition** (5): Arrows (20), Bolts (20), Bullets Firearm (10), Bullets Sling (20), Needles (50)
- **Light Armor** (3): Padded, Leather, Studded Leather
- **Medium Armor** (5): Hide, Chain Shirt, Scale Mail, Breastplate, Half Plate
- **Heavy Armor** (4): Ring Mail, Chain Mail, Splint, Plate
- **Shield** (1)
- **Adventuring Gear** (56): Acid, Alchemist's Fire, Antitoxin, Backpack, Ball Bearings, Bedroll, Bell, Blanket, Block and Tackle, Book, Bottle, Bucket, Caltrops, Candle, Case (bolt + scroll), Chain, Chalk, Chest, Clothes (4 soorten), Component Pouch, Crowbar, Flask, Grappling Hook, Hammer, Healer's Kit, Holy Symbol, Holy Water, Hourglass, Hunting Trap, Ink, Pen, Jug, Ladder, Lamp, Lanterns (2), Lock, Magnifying Glass, Manacles, Mess Kit, Mirror, Oil Flask, Parchment, Perfume, Piton, Poison, Potion of Healing, Pouch, Quiver, Ram, Rations, Robes, Rope (Hempen + Silk), Sack, Scale, Sealing Wax, Shovel, Whistle, Signet Ring, Soap, Spellbook, Spikes, Spyglass, String, Tent, Tinderbox, Torch, Vial, Waterskin, Whetstone
- **Arcane Focus** (5): Crystal, Orb, Rod, Staff, Wand
- **Druidic Focus** (4): Mistletoe, Totem, Wooden Staff, Yew Wand
- **Holy Symbol** (3): Amulet, Emblem, Reliquary
- **Packs** (7): Burglar's, Diplomat's, Dungeoneer's, Entertainer's, Explorer's, Priest's, Scholar's

### Slimme defaults bij toevoegen
- Ammunition (bijv. "Arrows (20)"): automatisch isAmmo=true, qty en ammoMax uit naam
- Potion of Healing: automatisch isPotion=true

### Technisch
- `ITEMS_DATABASE` array in `gamedata.js` met 177 items; elk item heeft name, category, weight, cost, notes
- `ITEMS_CATEGORIES` afgeleide array voor de categorie-dropdown
- `renderInventorySearch()` — live filter op naam/categorie/notes, max 40 resultaten
- `addItemFromSearch(name, itemData)` — voegt item toe met slimme defaults
- `clearInventorySearch()` — reset zoekveld en filter
- Categorie-dropdown gevuld bij DOMContentLoaded

---

## v46
**Ability Scores: meerdere methoden in wizard**

### Drie methoden om ability scores te bepalen
- Bovenaan de scores-stap verschijnt een kiezer met drie opties; wisselen reset de scores automatisch

### 🎯 Standard Array
- Ongewijzigd gedrag: klik een waarde uit [15,14,13,12,10,8], wijs toe aan een ability
- Klasse-specifieke aanbevelingen (badge "Belangrijk voor Fighter") blijven zichtbaar

### 🎲 Dice Rolling
- Knop "🎲 Gooi alle abilities" rolt 4d6 voor elke ability en gooit automatisch de laagste weg
- Elke ability toont de score én de vier dobbelsteen-waarden (bijv. `[3,4,5,6]` → 15)
- Klein 🎲 knopje per ability om alleen die opnieuw te gooien zonder de rest te resetten
- Totaalscore zichtbaar na het gooien
- Validatie: alle 6 abilities moeten gerold zijn voor je door kunt

### ⚖️ Point Buy
- PHB 2024 kosten-tabel: 8=0pt, 9=1pt, 10=2pt, 11=3pt, 12=4pt, 13=5pt, 14=7pt, 15=9pt
- Live punten-teller bovenaan toont hoeveel punten nog over zijn (27 totaal)
- + / − knoppen per ability; knoppen worden disabled als je niet meer kunt verhogen of verlagen
- Kan niet onder 8 of boven 15 gaan; kan niet meer dan 27 punten uiteven
- Teller kleurt groen bij precies 0, rood bij overschrijding

### Samenvatting en afronden
- `obStepKlaar` en `obFinish` lezen de juiste scores op basis van de gekozen methode
- Geen methode wordt voorgetrokken — alle drie leiden tot exact hetzelfde karakter-resultaat

---

## v45
**Starting Equipment, Weapon Mastery, Thrown Weapons**

### Starting Equipment keuze in wizard
- Nieuwe stap in de onboarding wizard tussen Skills en Achtergrond
- Elke klasse heeft Optie A (concrete items) en Optie B (startgoud); Fighter heeft Optie C
- Preview per optie toont armor, wapens (met mastery-label), ammo, items en goud
- Bard: dropdown voor muziekinstrument; Monk: dropdown voor artisan tool of instrument
- Validatie: je kunt niet verder zonder een keuze (én een instrument/tool bij Bard/Monk)
- Samenvatting op het Klaar-scherm toont de gekozen uitrusting

### Automatisch verwerkt na wizard
- **Wapens** → Combat tab (1 rij per uniek wapen, thrown wapens gededupliceerd)
- **Armor** → `state.selectedArmor` zodat AC direct correct berekend wordt
- **Shield** → `state.shieldEquipped`
- **Goud** → `state.coins.gp`
- **Items & packs** → Inventory (packs uitgevouwen naar losse items via `PACK_CONTENTS`)
- **Thrown weapons** → automatisch als ammo-teller in Inventory (1 teller per wapen op naam)

### Weapon Mastery automatisch invullen
- `WEAPON_MASTERY` lookup tabel toegevoegd aan `gamedata.js` met alle 44 PHB 2024 wapens
- Wapens via de wizard én via de wapenpicker (`pickWeapon`) krijgen automatisch de juiste mastery
- Mastery zichtbaar als preview-label in de equipment-stap van de wizard

### Thrown Weapons als ammo-teller
- Nieuwe 🏹 kolom in de wapentabel met checkbox per wapen
- Bij thrown=aan telt de 🎲 roller automatisch 1 af van het bijbehorende inventory ammo-item (naam-match)
- Bij qty 0: rol geblokkeerd voor zowel thrown als melee gebruik
- Bij qty 1 → 0: waarschuwing "Laatste [wapen] gegooid — niet meer bruikbaar in melee"
- `THROWN_WEAPONS` set in `gamedata.js`: Dagger, Handaxe, Javelin, Light Hammer, Spear, Dart, Trident, Net
- Handmatig toegevoegde wapens starten met thrown=false (bewuste keuze van de speler)

### Bugfixes
- **Armor blijft na reset**: `restoreArmorUI` zet dropdown nu altijd expliciet op `state.selectedArmor`, ook als die leeg is
- **Monk instrument-keuze werkte niet**: apostrof in `"Artisan's Tools"` brak de inline JS; opgelost via `data-choice-idx` attribuut
- **Ammo-teller uitlijning**: "Standaard ammo" label verwijderd; modifier-tekst verschijnt alleen als er een modifier is; flexbox layout voor consistente uitlijning

---


**Tool Proficiencies, Weapon/Armor Proficiencies & Extra Tools Dropdown**

### Onboarding Wizard — Tool Keuze Stap
- Nieuwe stap toegevoegd aan de karakter-wizard: "🛠️ Tool Proficiencies"
- Stap verschijnt direct na de klasse-selectie
- Voor klassen ZONDER tools (Fighter, Wizard, etc.): automatisch "geen keuze nodig" bericht
- Voor klassen MET vaste tools (Druid, Rogue): toont automatische proficiencies als chips
- Voor klassen MET keuze (Bard, Monk): interactieve selectie-grid

### Bard — 3 Muziekinstrumenten kiezen
- Volledige lijst van 10 PHB 2024 muziekinstrumenten
- Bagpipes, Drum, Dulcimer, Flute, Horn, Lute, Lyre, Pan Flute, Shawm, Viol
- Visuele teller: "2 / 3 gekozen"
- Geselecteerde items krijgen groene rand en vinkje

### Monk — 1 Artisan's Tool of Muziekinstrument kiezen
- Gecombineerde lijst: 17 Artisan's Tools + 10 Musical Instruments
- Emoji's onderscheiden tools (🔧) van instrumenten (🎵)
- Maximaal 1 selectie toegestaan

### Weapon & Armor Proficiencies (NIEUW)
- Per klasse worden weapon en armor proficiencies automatisch getoond
- Twee-kolom layout met ⚔️ WEAPONS en 🛡️ ARMOR
- Data direct uit PHB 2024:
  - **Fighter/Paladin**: Simple and Martial weapons + All armor and Shields
  - **Rogue**: Simple + Finesse/Light Martial + Light armor
  - **Wizard/Sorcerer**: Simple weapons + None
  - etc.

### Extra Tools Dropdown (NIEUW)
- Dropdown menu met alle PHB 2024 tools, gegroepeerd per categorie:
  - Artisan's Tools (17)
  - Gaming Sets (4)
  - Musical Instruments (10)
  - Other Tools (6)
- Geselecteerde tools verschijnen als verwijderbare tags met 🔧 emoji
- Duplicaat-check: kan geen tool toevoegen die al via klasse is verkregen
- Migratie van oude `tools` textarea naar nieuwe `extraTools` array

### Data-infrastructuur
- `CLASS_PROFICIENCIES` object met weapon/armor per klasse
- `CLASS_TOOL_PROFICIENCIES` object met fixed/choice per klasse
- `TOOLS_DATA` met volledige tool-lijsten

### Technisch
- `renderWeaponArmorProficiencies()` — toont weapon/armor grid
- `populateExtraToolsDropdown()` — vult dropdown met optgroups
- `renderExtraToolsTags()` — toont extra tools als tags
- `addExtraTool()` / `removeExtraTool()` — beheer extra tools
- `state.extraTools` array voor opslag

---

## v43
**Rest-samenvatting pop-up**

### Rest Summary Modal
- Na elke Short of Long Rest verschijnt een overzichtelijke pop-up met een samenvatting van alle wijzigingen
- Toont per categorie wat er hersteld is met kleurcodering:
  - ❤️ HP hersteld (groen accent)
  - ✨ Spell slots hersteld (paars accent)
  - 🔄 Features hersteld (goud accent)
  - ⚡ Class resources hersteld (blauw accent)
  - 😴 Exhaustion verlaagd (bruin accent)
  - 💀 Death Saves gereset (grijs accent)
- Vervangt de korte toast met een volledig overzicht
- Modal sluit bij klikken op "Sluiten" of buiten het venster

### Short Rest samenvatting
- Toont HP herstel via Hit Die (met roll breakdown)
- Lijst van features met `recharge: 'short'` die hersteld zijn
- Class resources die bij short rest terugkomen (Ki, Action Surge, Second Wind, etc.)

### Long Rest samenvatting
- Toont totale HP herstel (of "al vol" melding)
- Aantal spell slots dat hersteld is
- Alle features die hersteld zijn (alle recharge types)
- Exhaustion level wijziging (bijv. "3 → 2")
- Death saves reset melding indien van toepassing
- Alle class resources die bij long rest terugkomen

### Technisch
- `countSpellSlotsToRestore()` — telt gebruikte spell slots
- `getResetClassResourceNames(restType)` — geeft leesbare namen van te resetten resources
- `showRestSummary(type, items)` — opent de modal met gegenereerde content
- `closeRestSummary()` — sluit de modal
- CSS styling met `.rest-item` en type-specifieke kleuren

---

## v42
**Level veld read-only + Temp HP integratie + Exhaustion doorrekening**

### Level veld read-only
- Level-inputveld in Stats tab vervangen door read-only display
- Nieuwe "⬆️ Level Up" knop naast het level-getal opent direct de Level Up wizard tab
- Level kan nu alleen nog via de wizard worden verhoogd — voorkomt desync met HP, features en spell slots
- Proficiency bonus display werkt ongewijzigd

### Temp HP integratie in schade-berekening
- Schade gaat nu automatisch eerst van Temp HP af voordat echte HP daalt
- Als Temp HP de schade volledig absorbeert: toast "Temp HP absorbeerde alle X schade!"
- Bij gedeeltelijke absorptie: log toont hoeveel temp HP absorbeerde en hoeveel doorging
- Temp HP input in Stats tab synct live met de Combat tab HP tracker
- Blauwe "+X temp" badge naast de HP display wanneer Temp HP > 0
- Undo-stack bewaart nu zowel HP als Temp HP — undo herstelt beide correct
- Healing raakt nooit Temp HP (D&D regel)
- Sticky HP bar (mobiel) verwerkt Temp HP ook correct
- Temp HP wordt nu correct opgeslagen en hersteld (was eerder niet gekoppeld aan collectFormData)

### Exhaustion mechanisch doorgerekend (2024 PHB)
- Exhaustion-effecten bijgewerkt naar de 2024 PHB regels:
  - Level 1–5: −2 per level op alle d20 rolls (cumulatief: −2, −4, −6, −8, −10)
  - Level 4+: speed gehalveerd
  - Level 5: speed = 0
  - Level 6: dood
- Penalty wordt automatisch doorgerekend in:
  - Saving throw totalen (zichtbaar in Stats tab en Quick Rolls)
  - Skill rolls (bij klikken op skill én in Quick Rolls)
  - Wapen attack rolls (Quick Rolls)
  - Initiative (Quick Rolls)
- Alle beïnvloede knoppen krijgen een ❖ badge en "(Exhaustion −X)" tooltip
- Saves en Quick Rolls verversen automatisch bij exhaustion-wijziging

### Technisch
- `getExhaustionPenalty()` helper-functie retourneert cumulatieve −2×level penalty
- `char-level` input vervangen door `char-level-display` span — geen `oninput` meer
- `state.tempHp` wordt nu gelezen/geschreven via `collectFormData` en restore
- Undo-stack formaat uitgebreid van `number` naar `{hp, temp}` met backward compatibility

---

## v41
**Feat-bonus doorrekening + wapen-database + bugfixes**

### Automatische feat-bonussen
Feats met vaste numerieke bonus worden nu automatisch doorgerekend:
- **Alert**: +5 Initiative (zichtbaar in Stats en Quick Rolls)
- **Tough**: +2 HP per level — wordt direct opgeteld bij HP max wanneer feat wordt toegevoegd; afgetrokken bij verwijdering; automatisch meegenomen bij Level Up
- **Observant**: +5 Passive Perception en +5 Passive Investigation (in nieuw Passieve Scores kaartje)
- **Great Weapon Master**: +Prof Bonus schade bij heavy weapons (wapentabel en Quick Rolls)
- **Sharpshooter**: +Prof Bonus schade bij ranged weapons (wapentabel en Quick Rolls)
- **Speedy**: +10 ft speed (indicatie bij Speed-veld)
- **Medium Armor Master**: DEX cap +3 in medium armor (doorgerekend in AC)
- **Dual Wielder**: +1 AC bij 2+ wapens (doorgerekend in AC)
- **Heavy Armor Master**: reminder-badge voor -3 damage reduction

### Passieve Scores kaart
- Nieuw kaartje in de Stats tab onder Saving Throws
- Toont Passive Perception (👁️), Passive Investigation (🔍) en Passive Insight (🧠)
- Waarden updaten live bij ability score / skill proficiency wijzigingen
- Observant feat-bonus is visueel gemarkeerd met gouden kleur en badge

### Wapen-database
- Dropdown "Kies wapen…" met alle 37 PHB 2024 wapens, gegroepeerd per categorie (Simple Melee/Ranged, Martial Melee/Ranged)
- Selecteer een wapen → naam, damage, type en mastery worden automatisch ingevuld
- Attack bonus wordt berekend op basis van wapen-type (STR/DEX/finesse) + proficiency bonus
- "Leeg wapen" knop blijft beschikbaar voor handmatige invoer

### Bugfixes
- **Origin Feat wisselt mee met achtergrond** — bij veranderen van achtergrond wordt de oude Origin Feat automatisch verwijderd en de nieuwe geladen; origin feats zijn getagd met `origin: true`
- **Tough HP daadwerkelijk toegepast** — HP max stijgt/daalt direct bij toevoegen/verwijderen van Tough; badge toont "inbegrepen" ipv puur informatief
- **Wapen type invoerveld verliest geen focus meer** — `renderWeapons()` wordt nu pas bij `onchange` aangeroepen (tab/enter/klik weg) ipv bij elke toetsaanslag; placeholder "melee/ranged/heavy" toegevoegd
- **Passieve scores waren onzichtbaar** — de functies bestonden maar werden nergens gerenderd; nu als apart kaartje zichtbaar in Stats tab

### Visuele indicatie
- Gouden ⭐ badges bij Initiative, Speed, HP Max en AC wanneer een feat een bonus geeft
- Tooltips bij wapen-knoppen tonen feat-bonussen (bijv. "GWM +3")

### Technisch
- `FEAT_EFFECTS` mapping in data.js met targets en bonuswaarden
- `WEAPON_DATA` array met alle 37 PHB 2024 wapens
- `getFeatBonus()`, `hasFeat()`, `getFeatBonusLabels()`, `applyToughBonus()` helper-functies
- `renderPassiveScores()` nieuwe render-functie
- `pickWeapon()` en `populateWeaponPicker()` voor wapen-dropdown

---

## v40
**Armor-selectie met automatische AC-berekening**

- Dropdown met alle 13 PHB 2024 armors, gegroepeerd per categorie (Light / Medium / Heavy / Geen)
- AC wordt automatisch berekend op basis van armor-type en DEX-modifier:
  - Light armor: baseAC + DEX
  - Medium armor: baseAC + DEX (max +2)
  - Heavy armor: vaste baseAC
  - Ongewapend: 10 + DEX (of Unarmored Defense voor Barbarian en Monk)
- 🛡️ Schild-vinkje voegt +2 AC toe
- Rode waarschuwing bij ontbrekende armor proficiency (per klasse), bij schild zonder proficiency, en bij STR-requirement niet gehaald
- AC-display herberekend bij elke ability score wijziging
- Mobiel-proof: armor selector neemt twee kolommen op smalle schermen

---

## v39
**Validatielaag + mobiele fixes**

### Validatielaag
- Gouden waarschuwingsbanner bovenaan bij onvolledige karakterinfo: ontbrekende naam, klasse, ras of achtergrond
- Waarschuwing als een spellcaster geen spell slots heeft ingesteld
- Banner verdwijnt automatisch zodra alle problemen opgelost zijn

### Mobiele fixes
- **Header**: op schermen smaller dan 420px verdwijnen de tekst-labels "Opslaan", "Laden" en "Beginner" — alleen emoji zichtbaar zodat de header niet overloopt
- **Beurt-kaart**: "Wat kan ik doen?" en "Volgende beurt" wrappen naar een eigen rij op schermen smaller dan 540px; actie-knoppen zijn volledig zichtbaar
- **Condition tooltips op touch**: eerste tap toont PHB-tekst, tweede tap togglet de condition; tikken buiten sluit de tooltip
- **Inventory potion controls**: wrappen netjes op smal scherm

## v38
**Speed auto-invullen + CP/PP verbergen + condition-tooltips + munten uitlijning**

- Speed wordt automatisch ingevuld bij het kiezen van een ras (Dwarf=25, Goliath=35, alle anderen=30 ft); handmatig overschrijven blijft altijd mogelijk; toast bevestigt de ingestelde waarde
- CP (koper) en PP (platina) standaard verborgen, net als EP; toggle in Instellingen onder "Koper (CP) & Platina (PP)"; de meeste groepen spelen uitsluitend in GP en SP
- Munten-rij omgezet van CSS grid naar flex met `justify-content: center`; SP en GP staan nu netjes gecentreerd bij elkaar ongeacht hoeveel munttypes zichtbaar zijn
- Hover op een condition-chip toont de exacte 2024 PHB-tekst in een tooltip; alle 17 conditions voorzien van beknopte Nederlandse omschrijving

---

## v37
**Attunement verwijderd + file:// fix**
- Magic Item Attunement blok verwijderd uit Inventory tab; werd niet opgeslagen in state en biedt niets wat de gewone inventory niet dekt
- spells.json, classes.json en config.json omgezet naar inline JS-variabelen in gamedata.js; fetch() volledig verwijderd; app werkt nu zonder lokale server via file://

---

## v36
**Inventory quick-use voor drankjes**
- Nieuw vinkje 🧪 per inventory-item om het te markeren als drankje
- Bij aanvinken verschijnt een invoerveld voor de healing-expressie (standaard `2d4+2`) en een groene **🧪 Drink** knop
- Klikken rolt de dobbelstenen, healt direct via `changeHP`, toont een toast met het resultaat en logt de worp in de Dice tab
- Quantity wordt automatisch met 1 verlaagd; bij 0 verdwijnt het item uit de inventory
- HP undo-stack werkt mee: Undo na een drankje zet HP terug
- Ondersteunt alle standaard D&D healing-expressies: `2d4+2` (gewoon), `4d4+4` (groot), `8d4+8` (superieur), maar ook alleen een getal als `10`

---

## v35
**Spell filter op actie-type**
- Drie nieuwe filterknopjes in de Spreuken-tab: ⚔️ Actie, ⚡ Bonus en 🛡️ Reactie
- Filtert op het `castTime`-veld van elke spreuk (bijv. `"1 action"`, `"bonus action"`, `"reaction"`)
- Actie-filter sluit bonus actions en reacties correct uit
- Knoppen zijn `data-advanced` — verborgen in beginner-modus, net als Concentratie en Ritueel

---

## v34
**Onboarding wizard**

### Stap-voor-stap karakter aanmaken
- Zeven stappen: Naam → Ras → Klasse → Ability Scores → Skills → Achtergrond → Klaar
- Voortgangsbalk bovenaan toont hoever je bent
- Automatisch geopend bij een leeg karakter (geen naam, geen klasse); ook bereikbaar via Instellingen → "Nieuw karakter"
- Annuleren of terugstappen altijd mogelijk

### Inhoud per stap
- **Naam** — tekstveld, Enter gaat door naar de volgende stap
- **Ras** — kaartjes met emoji en één-zin beschrijving; klik een ras en zie direct de species traits als preview eronder
- **Klasse** — kaartjes met speelstijl, hit die, saving throws, armor/wapens en "Ideaal voor..."; abilities die belangrijk zijn voor de gekozen klasse krijgen een badge in de volgende stap
- **Ability Scores** — Standard Array (15-14-13-12-10-8) via klik-en-wijs: selecteer eerst een getal, dan de ability; klasse-specifieke aanbevelingen zijn gemarkeerd
- **Skills** — gefilterd op de skills die de klasse mag kiezen; teller toont voortgang; ability per skill staat erbij
- **Achtergrond & uitlijning** — kaartjes met bijbehorende Origin Feat vermeld; uitlijning optioneel
- **Samenvatting** — alle keuzes overzichtelijk met berekende start-HP, scores en modifier preview

### Automatisch klaargezet bij afronden
- Class features (level 1), species traits en background Origin Feat direct geladen
- Saving throw proficiencies ingesteld op basis van klasse
- Spell slots voor casters (full/half/pact casters correct onderscheiden)
- Spellcasting ability automatisch ingesteld
- Beginner-modus standaard aan voor nieuwe karakters

### Technisch
- Volledig nieuw bestand `js/onboarding.js`
- `promptNewCharacter()` in settings.js opent nu de wizard i.p.v. een `prompt()` dialoog (werkte niet op iOS PWA)
- `checkOnboarding()` aangeroepen vanuit `init()` in storage.js
- `state.onboardingDone` vlag voorkomt dat de wizard herhaaldelijk opent

---

## v33
**iOS PWA bugfixes — ronde 2**

### Kernprobleem opgelost: oneindige recursie in refreshHPDisplay
- Patch-constructie (`const _origRefreshHP = refreshHPDisplay`) veroorzaakte door JavaScript function hoisting een oneindige recursie bij elke HP-update — dit blokkeerde Short Rest, Long Rest en alle HP-wijzigingen
- Opgelost door `updateStickyHP()` direct te integreren in de originele `refreshHPDisplay` functie

### Death saving throws werken nu direct
- `onclick`-handlers direct in de HTML-attributen van de pips gezet als betrouwbare fallback voor iOS
- `renderDeathSaves()` stelt handlers ook nog via JS in — dubbele zekerheid

### Level Up wizard ververst automatisch
- `renderLevelUp()` aangeroepen via `setTimeout` zowel vroeg in `doLevelUp()` (na HP/skills update) als aan het einde — wizard toont het volgende level zonder handmatig te verversen

---

## v32
**iOS PWA bugfixes — ronde 1**

### 7 bugs opgelost

- **Actie-economie emblems** — extra `renderActionEconomy()` call in DOMContentLoaded zodat emblems ook bij eerste load zichtbaar zijn
- **HP tracker vastgelopen** — `changeHP()` leest delta nu robuust met trim en parseInt fallback (iOS number inputs returnden soms lege string)
- **Death saves touch targets** — `.skill-prof` pips vergroot van 14×14px naar 36×36px op mobiel via media query
- **Ammo sync** — `ammoMax` wordt automatisch bijgewerkt als de qty in inventory de oude max overschrijdt
- **Level Up wizard — iOS dialoogprobleem** — `confirm()` vervangen door twee inline knoppen: "Level Up (Gemiddeld)" en "Level Up (Dobbelen)"; native dialogen werken niet in iOS PWA standalone mode
- **Default karakter "Larry Kleinfonk"** — standaard key en naam gewijzigd naar `dnd-char-default` / "Nieuw Karakter"; migratie van oude `dnd-char-larry` key ingebouwd

### Cache
- Service worker bijgewerkt naar v32 om iOS PWA te forceren alle bestanden opnieuw te laden

---

## v31
**iOS PWA bugfixes — tab navigatie en horizontale scroll**

### Tab navigatie gerepareerd
- `switchTab()` werkte niet op iPhone: functie-hoisting conflict door een patch-constructie (`const _orig = switchTab`) veroorzaakte oneindige recursie
- Opgelost door `_currentTab` update en `updateStickyHP()` direct te integreren in de hoofdfunctie

### Horizontale scroll verwijderd
- `overflow-x: hidden` toegevoegd op `html` en `body`
- `.ae-icon` verkleind van 1.8rem naar 1.3rem op mobiel
- `.ae-btn` padding en min-height verlaagd op mobiel

---

## v30
**Mobile optimalisatie + PWA**

### Sticky HP-balk (mobiel)
- Vaste balk onderaan het scherm tijdens de Combat tab
- Toont huidige HP / max HP met kleurgecodeerde voortgangsbalk (groen → oranje → rood)
- Eigen delta-input en − / + knoppen — HP aanpassen zonder te scrollen
- Verdwijnt automatisch buiten de Combat tab
- Synct met de normale HP-tracker en undo-stack

### Grotere tap targets
- Class resource pips: 26px → 36px
- Spell slot pips: iets groter
- Skill-rijen: min. 44px hoogte
- HP-knoppen, actie-economie knoppen, counter-knoppen allemaal vergroot
- Wapentabel horizontaal scrollbaar met touch-momentum

### Compacte tab-navigatie op smal scherm
- Onder 500px breedte: tabs tonen alleen emoji (geen tekst)
- Emoji gedefinieerd via CSS `data-tab` attribuut + `::before`
- Actieve tab krijgt dikkere gouden streep

### Compact header op mobiel
- Kleinere padding, knoppen en fontsizes op ≤480px

### PWA — offline installeerbaar
- `manifest.json`: naam, icoontje (SVG emoji), thema-kleur, standalone display
- `sw.js`: service worker met cache-first strategie
- Alle eigen bestanden (HTML, CSS, JS, JSON) worden gecached bij eerste bezoek
- Google Fonts: network-first met cache-fallback
- Apple PWA meta-tags: `apple-mobile-web-app-capable`, status bar style, title
- Installeerbaar via "Deel → Zet op beginscherm" (iOS) of Chrome-installatieprompt (Android)

---

## v28
**Actie-economie tracker fase 2 — "Wat kan ik nu doen?" paneel**

### "Wat kan ik doen?" knop
- Nieuwe knop (goud) naast "Volgende beurt" opent een compact overzicht
- Inklapbaar — staat je niet in de weg als je het niet nodig hebt

### Paneel toont vier secties
- **Beurt** — zelfde vier acties als de knoppen erboven, nu als kleurgelabelde tags (groen = vrij, doorgestreept = gebruikt)
- **✨ Spell Slots** — cirkel-pips per niveau; gekleurde cirkel = beschikbaar, grijs = gebruikt; verdwijnt automatisch als je geen slots hebt
- **Klasse Resources** — per klasse een kompakt overzicht: Rage uses, Ki points, Pact Slots, Action Surge, Second Wind, Lay on Hands, Arcane Recovery, etc. Toont hoeveel er nog over is.
- **🌟 Feat Resources** — alle feats met beperkt gebruik als tags met `x/max` teller

### Live updates
- Paneel herlaadt automatisch als je een actie markeert, spell slot gebruikt, class resource verbruikt of feat resource aanpast
- Ook vernieuwd na "Volgende beurt" reset en Long Rest

---

## v27
**Actie-economie tracker (fase 1)**

### Beurt-tracker bovenaan de Combat tab
- Vier grote knoppen: **Actie**, **Bonus Actie**, **Reactie**, **Beweging**
- Klik om een actie als gebruikt te markeren (grijs + "gebruikt" badge)
- Klik nogmaals om hem vrij te geven
- Kleurcodering per type: goud (Actie), blauw (Bonus Actie), paars (Reactie), groen (Beweging)
- Tooltip op elke knop legt uit wanneer je dat actietype gebruikt

### Reset
- **"Volgende beurt"**-knop reset alle vier acties in één klik
- Ook automatisch gereset bij Long Rest

### Technisch
- `state.actionEconomy` object met boolean per actie-type
- Persistent opgeslagen (localStorage)
- Responsive grid: 2×2 op mobiel, 4×1 op breder scherm

---

## v26
**Wapen schade roller, Skill-klik-to-roll, HP animatie, HP Undo, Educatieve tooltips**

### Wapen schade roller
- 🎲 knop per wapen in de wapentabel (naast het damage-veld)
- Rolt automatisch het damage-veld (bijv. `2d6`) + ability modifier: melee = STR, ranged = DEX, finesse = best of STR/DEX
- Active Effects damage bonus wordt automatisch meegeteld
- Resultaat verschijnt direct in Dice History

### Skill-klik-to-roll
- Klik op een skill-rij (naam of bonus) om direct te rollen
- Rolt 1d20 + correcte modifier (ability + proficiency)
- Stap naar Dice tab met resultaat; Natural 20/1 toast werkt ook hier
- 🎲 hint verschijnt bij hover — het proficiency-puntje blijft klikbaar voor cyclen

### HP animatie
- Rode flash op de HP-kaart bij schade ontvangen
- Groene flash bij healing
- Animatie duurt 0,7s en reset zichzelf automatisch

### HP Undo
- Undo-knop (↶) naast de HP-knoppen
- Maakt de laatste HP-wijziging ongedaan (stack van max 10)
- Knop is uitgeschakeld als er niets te undoen valt

### Educatieve tooltips
- Kleine `?` iconen bij: Skills, Saving Throws, Proficiency Bonus, Concentration, Advantage, Disadvantage
- Hover toont max 2-zins uitleg voor nieuwe spelers
- Puur CSS, geen JS nodig

---

## v23
**Level-up wizard volledig uitgewerkt voor alle 12 klassen**

### Handgeschreven wizard-data voor levels 2–10
- Alle 12 klassen hebben nu gedetailleerde level-up wizard data (was alleen Rogue)
- Elke level toont: HP-gain, nieuwe features met beschrijving, proficiency bonus upgrades, spelslot-upgrades, subklasse-keuze op het juiste level
- ASI-levels (4, 8, 12...) tonen een keuzescherm: +2 één ability / +1 twee abilities / Feat
- Klasse-specifieke keuzes uitgewerkt: Fighting Style (Fighter/Paladin/Ranger), Pact Boon (Warlock), Metamagic (Sorcerer), Blessed Strikes (Cleric), Expertise keuze (Rogue level 6)
- Sneak Attack scaling zichtbaar per Rogue level (2d6 → 3d6 → 4d6 → 5d6)
- Subklasse-opties worden automatisch ingevuld vanuit SUBCLASSES_2024 + feature-preview vanuit SUBCLASS_FEATURES_2024

### Technisch
- `SUB` placeholder const: subklasse-keuze blok hoeft niet per klasse herhaald te worden
- `buildLevelData()` gebruikt nu `ALL_LEVEL_DATA` lookup en vult SUB-opties dynamisch in via deep copy
- Generieke fallback blijft beschikbaar voor levels 11+ zonder handgeschreven data

---

## v22
**Alle 48 subklasses uitgewerkt**

### SUBCLASS_FEATURES_2024 compleet
- 36 ontbrekende subklasses toegevoegd aan `data.js` — alle PHB 2024 subklasses hebben nu features
- Alle 12 klassen × 4 subklasses = 48 subklasses volledig gedekt
- Per subklasse: features voor het keuze-level (2 of 3) én level 6/7 waar van toepassing
- Features met beperkt gebruik (maxUses > 0) zijn volledig geconfigureerd met recharge type
- Nieuw per klasse:
  - **Barbarian:** Wild Heart (dierlijke krachten), World Tree (tijdelijke HP bij rage), Zealot (divine fury + fanatical focus)
  - **Bard:** Dance (unarmed + movement), Glamour (charm + mantle of majesty), Valor (combat inspiration + extra attack)
  - **Cleric:** Light Domain (warding flare + radiance), Trickery Domain (duplicity + cloak), War Domain (war priest + guided strike)
  - **Druid:** Circle of the Land (land's aid + natural recovery), Sea (wrath + aquatic), Stars (star map + starry form + cosmic omen)
  - **Fighter:** Champion (improved critical + remarkable athlete), Eldritch Knight (spellcasting + weapon bond), Psi Warrior (psionic power + telekinetic)
  - **Monk:** Warrior of Mercy (hand of harm/healing), Shadow (shadow arts + shadow step), Elements (elemental attunement + burst)
  - **Paladin:** Oath of Glory (inspiring smite + peerless athlete), Ancients (nature's wrath + aura of warding), Vengeance (vow of enmity + relentless avenger)
  - **Ranger:** Beast Master (primal companion), Fey Wanderer (dreadful strikes + otherworldly glamour), Hunter (hunter's prey + defensive tactics)
  - **Rogue:** Arcane Trickster (spellcasting + mage hand legerdemain), Assassin (assassinate + infiltration), Soulknife (psychic blades + psionic power)
  - **Sorcerer:** Aberrant (telepathic speech + psionic sorcery), Clockwork (restore balance + bastion of law), Wild Magic (surge + tides of chaos + bend luck)
  - **Warlock:** Archfey (steps of the fey + misty escape), Celestial (healing light + radiant soul), Great Old One (awakened mind + clairvoyant)
  - **Wizard:** Abjurer (arcane ward + projected ward), Diviner (portent + expert divination), Illusionist (improved minor illusion + malleable illusions)

---

## v21
**JSON export / import als primaire opslag**

### Opslaan als JSON bestand
- "Opslaan" knop downloadt karakter als `.json` bestand naar je eigen schijf
- Bestandsnaam bevat kararakternaam, level en datum (bijv. `larry-kleinfonk-lvl5-20-2-2026.json`)
- JSON bevat een `_version` tag zodat toekomstige versies weten hoe te migreren
- Karakter blijft ook in localStorage staan als fallback bij refresh

### Laden vanuit JSON bestand
- "Laden" knop opent een file picker — kies een eerder opgeslagen `.json` bestand
- Volledig robuust: past automatisch migrations toe voor oudere bestanden (ontbrekende velden worden aangevuld)
- Subklasse dropdown en features worden correct hersteld na laden
- Slaat het geladen karakter ook op in localStorage zodat refresh werkt
- Toast meldt kararakternaam, level en bestandsversie

### UI
- "Opslaan" en "Laden" knoppen in de header hebben nu labels (waren alleen iconen)
- "Opslaan" knop heeft goudkleurige accentkleur zodat het duidelijk de primaire actie is

---

## v20
**Subklasse features**

### Subklasse dropdown functioneel
- Kies een subklasse → features worden automatisch geladen in een aparte kaart in de Features tab
- `onSubclassChange()` handler analoog aan `onClassChange()` en `onSpeciesChange()`
- `state.features.subclass` als aparte bucket (losstaan van klasse-features, worden vervangen bij subklasswisseling)
- `subclassLevel` check: features laden pas als je level hoog genoeg is (bijv. level 2 voor Druid, level 3 voor de meeste klassen); toast-melding als dat nog niet het geval is

### Subklasse Features kaart in Features tab
- Nieuwe kaart tussen Klasse Features en Species Traits
- Toont subklassenaam als gouden badge
- Zichtbaar zodra subklasse gekozen is én features beschikbaar zijn; verborgen anders
- Pip-trackers voor features met beperkt gebruik (maxUses > 0), consistent met rest van de app
- Short en Long Rest reset subklasse features correct

### SUBCLASS_FEATURES_2024 data
- 12 startsubklasses uitgewerkt (één per klasse, PHB 2024):
  - Barbarian: Path of the Berserker
  - Bard: College of Lore
  - Cleric: Life Domain
  - Druid: Circle of the Moon
  - Fighter: Battle Master
  - Monk: Warrior of the Open Hand
  - Paladin: Oath of Devotion
  - Ranger: Gloom Stalker
  - Rogue: Thief
  - Sorcerer: Draconic Sorcery
  - Warlock: Fiend Patron
  - Wizard: Evoker
- Features per level gestructureerd (level 3 bij keuze, level 6/7 als je level stijgt)
- Level Up detecteert automatisch nieuwe subklasse features voor dat level en voegt ze toe

### Battle Master Superiority Dice fix
- Superiority Dice in Combat tab worden nu alleen getoond voor Battle Master subklasse (was voor alle Fighters)

### Bugfix: Level Up wizard toonde altijd Rogue-content
- `renderLevelUp()` keek hardcoded naar `ROGUE_LEVELS` voor alle klassen
- Opgelost: wizard selecteert nu de juiste data op basis van `state.charClass`
- Voor klassen zonder volledige wizard-data (alles behalve Rogue): nette klasse-specifieke fallback met correct hit die, subklasse-melding op het juiste level, en een preview van nieuwe class features uit `CLASS_FEATURES_2024`

---


- Opgeslagen karakters zonder `features.subclass` worden automatisch gemigreerd bij laden

---


**Printweergave / PDF export**

### Printweergave
- Printknop (🖨️) toegevoegd in de header naast Laden
- `@media print` CSS: alle tabs worden tegelijk getoond op papier (Stats, Combat, Spreuken, Inventory, Features, Notities)
- Dice en Level Up tabs worden verborgen bij printen
- Elke tab begint op een nieuwe pagina (A4 portret, 12mm marges)
- Interactieve elementen (knoppen, dropdowns, spinners) worden verborgen
- Invulvelden tonen hun huidige waarde zonder border of achtergrond
- Kleuren (pips, prof-dots) worden correct afgedrukt
- Compact lettertype voor tabellen, feature cards en skill-lijsten

---


**Death Saves toggle · Talen tag-picker · Initiative tracker**

### Death Saving Throws aan/uit (Instellingen)
- Nieuwe toggle in Instellingen: Death Saving Throws tonen of verbergen
- Verbergt de volledige Death Saves kaart in de Combat tab
- Standaard aan; handig voor beginners of als DM

### Talen tag-picker
- Het vrije tekstveld voor talen is vervangen door een tag-systeem
- Dropdown met alle 2024 PHB talen (Standaard + Zeldzaam) inclusief Thieves' Cant en Druidic
- Klik een taal in de dropdown: verschijnt direct als chip
- Eigen taal toevoegen via het tekstveld + Enter
- Verwijder een taal met het × knopje
- Bestaande talen (opgeslagen als komma-string) worden automatisch gemigreerd naar tags

### Initiative tracker (Combat tab)
- Nieuw kaartje bovenaan de Combat tab: ⚡ Initiative
- "Gooi" knop: rolt 1d20 + DEX modifier voor je eigen karakter, toont resultaat in toast
- Voeg handmatig combatanten toe (naam + initiatiefwaarde) — vijanden, bondgenoten, NPCs
- Lijst sorteert automatisch van hoogste naar laagste initiatief
- Klik ▶ om bij te houden wie aan de beurt is (goudkleurige markering)
- "Reset" knop wist de hele lijst voor een nieuw gevecht
- Initiatieflijst wordt opgeslagen en herlaad bij terugkomen op de tab

## v17
**Achtergrond Features aan/uit in Instellingen**
- Nieuwe toggle in Instellingen: Achtergrond Features tonen of verbergen
- Verbergen verstopt zowel de kaart in de Features tab als de "+ Achtergrond" knop
- Standaard aan; handig voor 2024 PHB spelers die de sectie niet gebruiken
- Zelfde patroon als de bestaande toggles (Exhaustion, Active Effects, Spreuken tab, Electrum, Weapon Mastery)

## v16
**Feat zoekbalk + Achtergrond Origin Feat auto-laden**

### Feat zoekbalk in het modal
- Klik "+ Feat" in de Features tab: er verschijnt nu een zoekbalk bovenaan het modal
- Typ de naam of een trefwoord (bijv. "lucky", "great weapon", "alert") — resultaten verschijnen direct
- Elke result toont naam, een ORIGIN-badge als het een Origin Feat is, gebruik-info (3× Long Rest) en een korte preview van de beschrijving
- Klik een feat: naam, beschrijving, maxUses en recharge worden automatisch ingevuld — je kan altijd nog handmatig aanpassen
- 51 feats uit de 2024 PHB opgenomen: alle 10 Origin Feats + 41 General Feats
- Bij het bewerken van een bestaande feat blijft de zoekbalk verborgen (niet nodig)

### Achtergrond Origin Feat automatisch laden
- Kies een achtergrond in de dropdown → de bijbehorende Origin Feat wordt direct toegevoegd aan je Feats lijst
- Koppeling voor alle 15 PHB 2024 achtergronden: Acolyte → Magic Initiate, Soldier → Savage Attacker, Noble → Skilled, Merchant → Lucky, etc.
- Dubbelen worden voorkomen: als de feat al in je lijst staat, verschijnt een informatieve melding in plaats van een kopie
- De feat auto-laad triggert niet bij het laden van een opgeslagen karakter (alleen bij actieve gebruikerskeuze)

## v15
**Combat tab herordening, Feat Resources in Combat, en nieuwe instellingen**

### Combat tab herordening
- Volgorde aangepast op gebruiksfrequentie: HP en Wapens staan nu bovenaan (elke beurt), gevolgd door Klasse Resources en Feat Resources; Active Effects, Conditions en Exhaustion staan lager (situationeel); Death Saving Throws staat helemaal onderaan (alleen bij 0 HP)

### Feat Resources in Combat
- Feats met beperkt gebruik (maxUses > 0, bijv. Lucky, Action Surge als feat) verschijnen nu automatisch in een eigen "Feat Resources" kaartje in de Combat tab
- Pip-tracker met goudkleurige pips, recharge-tag en teller, consistent met Klasse Resources
- Worden mee gereset bij Short/Long Rest op basis van het ingestelde recharge-type
- Kaartje is verborgen als er geen feats met uses zijn

### Nieuwe instellingen
- **Spreuken Tab verbergen**: voor niet-casters kan de hele Spreuken tab verborgen worden via Instellingen; bij het verbergen wordt automatisch naar de Stats tab geswitcht als Spreuken actief was
- **Electrum (EP) verbergen**: standaard verborgen (wordt vrijwel nooit gebruikt); aan te zetten in Instellingen
- **Weapon Mastery kolom verbergen**: de Mastery kolom in de wapentabel kan worden verborgen voor spelers die de 2024 PHB mastery-regels niet gebruiken

---

## v14.1
**Active Effects: Bardic Inspiration en Aura of Protection voor iedereen**
- Bardic Inspiration en Aura of Protection toegevoegd aan de algemene effectenlijst — iedereen kan ze aanzetten, niet alleen de Bard/Paladin zelf
- Beide zijn herinneringseffects in de algemene lijst (✦ badge): de ontvanger weet de Bard's inspiratiedice of de Paladin's CHA modifier niet automatisch
- Aura of Protection op de Paladin's eigen sheet blijft berekend (+CHA mod doorrekenen in saves)
- Toelichting in de note bijgewerkt: "ontvangen van Bard" / "binnen 10 ft van Paladin"

---



## v14
**Global Modifier systeem / Active Effects paneel**
- Nieuw kaartje bovenaan de Combat tab: "Active Effects"
- Klasse-specifieke effects verschijnen automatisch bovenaan bij klasse-wisseling; daarna de algemene effects
- Elk effect toggelbaar via een sliding toggle (zelfde UX als iOS switches)
- **Numerieke effects** (Magic Weapon +1/+2, Shield of Faith, Aura of Protection, Mage Armor) rekenen automatisch door in:
  - Attack rolls en damage in Quick Rolls (wapen-knoppen)
  - Saving throw totalen (zowel in de saves-lijst als in Quick Rolls)
  - AC display (badge naast het AC-veld als de effectieve AC afwijkt van het basisgetal)
- **Herinneringseffects** (Bless, Bane, Guidance, Rage, Hunter's Mark, Hex, Bardic Inspiration, etc.) tonen een ✦-icoontje bij de relevante knoppen in Quick Rolls, zodat je weet dat je nog een dice moet gooien
- Aan/uit-schakelaar toegevoegd in Instellingen (default: aan)
- Voorgedefinieerde effects per klasse: Barbarian (Rage), Paladin (Aura of Protection, Divine Favor), Bard (Bardic Inspiration), Ranger (Hunter's Mark), Warlock (Hex), Druid (Shillelagh), Wizard/Sorcerer (Mage Armor), Cleric (Shield of Faith)
- Algemene effects voor alle klassen: Bless, Bane, Guidance, Magic Weapon +1, Magic Weapon +2

---



## v13
**Upcast knop**
- Cast-knop gesplitst in twee delen: "Cast" (laagste beschikbare slot, zelfde gedrag als voorheen) en een pijltje (&#x25BE;) dat een dropdown opent
- Dropdown toont alle slot-niveaus >= spell level, met beschikbare/maximale slots zichtbaar (bijv. 2/3)
- Uitgeputte slots worden grijs en disabled getoond
- Toast meldt het gebruikte niveau; bij upcast wordt het extra niveau expliciet vermeld
- Menu sluit automatisch bij klik buiten het menu

---

## v12
(zie vorige versie)
**Death Saving Throw logica voltooid**
- State opgeslagen in `state.deathSaves { successes, failures }` — overleeft refresh en wordt meegesaved/geladen
- `renderDeathSaves()` wijst onclick-handlers toe op basis van state; pips lichten op zoals de exhaustion-pips
- Klikken op een gevulde pip verlaagt het aantal (toggle-gedrag); klikken op een lege pip verhoogt
- 3 mislukkingen: toast "karakter is gestorven" (5 seconden zichtbaar)
- 3 successen: toast "Gestabiliseerd!" (5 seconden zichtbaar)
- Long Rest reset death saves automatisch naar 0/0
- `toast()` uitgebreid met optionele `duration` parameter (standaard 3100 ms)
- Inline `onclick="toggleDeathSave(this)"` verwijderd uit HTML; logica zit volledig in JS

---

## v11
**Exhaustion Tracker**
- Nieuw kaartje in de Combat tab, direct boven Conditions
- 6 klikbare pips (levels 1&ndash;6), elk met tooltip en kleurverloop: geel &rarr; oranje &rarr; rood &rarr; doodshoofd op level 6
- Actieve effecten worden cumulatief getoond onder de pips (2024 PHB regels)
- Klik op actieve pip om level te verlagen; klik nogmaals op level 0 om volledig op te heffen
- Long Rest verlaagt exhaustion automatisch met 1 (2024 PHB), toast meldt het nieuwe level
- Exhaustion verwijderd uit de algemene Conditions-lijst (was dubbeling)
- Aan/uit-schakelaar toegevoegd in Instellingen (default: aan)

---

## v10
**Dice roller history verbeterd**
- Elke worp toont nu tijd, beschrijving en resultaat in een nette rij met kleurgecodeerde rand
- De meest recente worp krijgt een accentkleur; Natural 20 groen, Natural 1 rood
- Maximum verhoogd van 15 naar 20 worpen
- Wis-knop toegevoegd boven de history

---

## v9
**Passieve scores prominent weergegeven**
- Passive Perception, Investigation en Insight worden getoond in een apart kaartje in de Stats tab, direct onder Saving Throws
- Waarden updaten automatisch bij wijzigingen in ability scores, skill proficiencies en level

**Spell zoekbalk**
- Zoekbalk toegevoegd boven de spellenlijst; filtert live op naam, school en beschrijving
- Werkt samen met de bestaande filterknopppen (Prepared, Concentratie etc.)

**Ability Check Roller**
- Klikken op een MOD-label in Ability Scores gooit direct een d20 + modifier
- Resultaat verschijnt in de Dice tab met label (bijv. `d20+3 [14] Strength`)

**Encoding fix (structureel)**
- Em dashes en emoji waren dubbel- of triple-encoded door een UTF-8 misinterpretatie in de toolchain
- Alle 45+ voorkomens vervangen door HTML-entities (bijv. `&mdash;`, `&#x2728;`, `&#x1F3B2;`)
- HTML-entities zijn pure ASCII en kunnen nooit corrupt raken bij bestandsoverdracht
- Corrupted box-drawing characters in HTML-comments vervangen door plain ASCII

---

## v8
**Snelle Rolls herbouw**
- Alle 18 skills automatisch getoond op basis van live berekende modifiers, gesorteerd op bonus (hoog â†’ laag)
- Saving throws toegevoegd als aparte groep (alle 6 abilities)
- Initiative knop behouden, nu bovenaan de lijst
- Sneak Attack verwijderd â€” hoort in Klasse Resources, niet hier
- Luck (Reroll) verwijderd â€” was hardcoded Halfling-specifiek, hoort in Klasse Resources
- Secties voorzien van duidelijke labels: Wapens / Initiative & Saves / Skills
- Bonussen updaten altijd mee met wijzigingen in stats, proficiency en level

---

## v7
**Spell uitklap**
- Spellnaam klikken klapt nu een detailpaneel uit/in met Cast Time, Range, Duration, Components en beschrijving
- Klein â–¼/â–² pijltje naast de naam geeft de uitklapstatus aan
- âœï¸ knopje toegevoegd rechts in elke spell-rij voor de edit-modal (was voorheen klikken op de naam)
- `expandedSpells` (Set) bijhoudt welke spells uitgeklapt zijn zolang de pagina open is
- Map hernoemd naar `dnd-sheet_v7`

---

## v6
**Refresh knop verplaatst + Sneak Attack fix**
- Refresh knop verplaatst naar rechtsboven in de card-title van Karakter Info, kleiner formaat zoals de knoppen in de Features tab
- Dubbele Sneak Attack verwijderd: de losse `sneak-attack-section` uit Combat Trackers is weg, de Klasse Resources kaart is de enige bron
- `updateClassSpecificSections()` opgeschoond: sneak-logica verwijderd
- Dode DOM-referenties naar `sneak-tracker` en `sneak-status` verwijderd uit `renderAll()` en `doLongRest()`

---

## v5
**Class/species auto-load + Refresh knop**
- Nieuwe functies `onClassChange()` en `onSpeciesChange()` als centrale handlers voor de dropdowns
- Nieuwe functies `autoLoadClassFeatures()` en `autoLoadSpeciesFeatures()` â€” stille versies zonder confirm-dialogs
- Refresh knop toegevoegd in de Karakter Info card
- `updateHeader()` en `updateLevel()` kregen null-checks â€” dit was de werkelijke reden waarom features niet geladen werden (crash onderbrak de uitvoering halverwege)

---

## v4
**Level up auto-refresh**
- `doLevelUp()`: de confirm-popup "wil je class features refreshen?" is verwijderd
- Nieuwe class features voor het nieuwe level worden nu automatisch toegevoegd aan de Features tab bij level up (zonder bestaande features te overschrijven)

---

## v3
**Combat tracker fix**
- `switchTab()` rendert de Combat tab nu opnieuw bij het wisselen â†’ `updateClassSpecificSections()` en `renderClassResources()` worden aangeroepen
- Klasse dropdown `onchange` roept nu ook `renderAll()` aan voor een volledige refresh

---

## v2
Originele versie zoals aangeleverd.

---

*Laatste update: februari 2026 — v61*
