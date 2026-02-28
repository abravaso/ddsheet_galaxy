// Auto-gegenereerd uit data/*.json — werkt via file:// zonder server
const SPELLS_JSON = [{"name": "Acid Splash", "level": 0, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Gooi een bubbel zuur. 1 creature of 2 creatures op 5 ft van elkaar: DEX save of 1d6 acid damage. Schaalt op hoger level."}, {"name": "Blade Ward", "level": 0, "school": "Abjuration", "castTime": "1 action", "range": "Self", "duration": "1 round", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Resistance tegen bludgeoning, piercing en slashing damage van wapen attacks tot einde volgende beurt."}, {"name": "Chill Touch", "level": 0, "school": "Necromancy", "castTime": "1 action", "range": "Touch", "duration": "1 round", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Ranged spell attack. Bij hit: 1d10 necrotic damage, kan geen HP herstellen tot einde volgende beurt. Schaalt."}, {"name": "Dancing Lights", "level": 0, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Maak tot 4 torchlight-grootte lichten die bewegen (60 ft per ronde)."}, {"name": "Druidcraft", "level": 0, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Druid"], "desc": "Klein effect: weersvoorspelling, plantje bloeien, vlammetje maken of doven, of zintuiglijk effect."}, {"name": "Eldritch Blast", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Warlock"], "desc": "Ranged spell attack: 1d10 force damage. Extra beam per attack per level (2 op level 5, 3 op level 11, 4 op level 17)."}, {"name": "Fire Bolt", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Ranged spell attack: 1d10 fire damage. Schaalt (2d10 op level 5, 3d10 op 11, 4d10 op 17)."}, {"name": "Friends", "level": 0, "school": "Enchantment", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 minute", "compV": false, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Advantage op CHA checks tegen 1 non-hostile creature. Als spell eindigt, weet het creature dat je magie gebruikte."}, {"name": "Guidance", "level": 0, "school": "Divination", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric", "Druid"], "desc": "Raak 1 willing creature. Ze mogen 1d4 toevoegen aan één ability check naar keuze."}, {"name": "Light", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Wizard"], "desc": "Object gloeit als toorts (20 ft bright, 20 ft dim). Als het gedragen wordt door een hostile creature: DEX save of het gaat toch aan."}, {"name": "Mage Hand", "level": 0, "school": "Conjuration", "castTime": "1 action", "range": "30 ft", "duration": "1 minute", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Spectrale hand verschijnt. Kan objecten verplaatsen/vasthouden tot 10 lb, deuren openen, knoppen bedienen. Kan niet aanvallen."}, {"name": "Mending", "level": 0, "school": "Transmutation", "castTime": "1 minute", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"], "desc": "Herstel kleine breuk of scheur in object (max 1 ft per richting). Kan geen magische items repareren die beschadigd zijn."}, {"name": "Message", "level": 0, "school": "Transmutation", "castTime": "1 action", "range": "120 ft", "duration": "1 round", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Fluister bericht naar 1 creature, het kan fluisterend antwoorden. Alleen jij hoort het."}, {"name": "Minor Illusion", "level": 0, "school": "Illusion", "castTime": "1 action", "range": "30 ft", "duration": "1 minute", "compV": false, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Maak geluid of beeld. Geluid tot schreeuw, beeld max 5 ft kubus. Investigation check ontmaskert het."}, {"name": "Poison Spray", "level": 0, "school": "Conjuration", "castTime": "1 action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Druid", "Sorcerer", "Warlock", "Wizard"], "desc": "Spuit giftige nevel naar 1 creature in range: CON save of 1d12 poison damage."}, {"name": "Prestidigitation", "level": 0, "school": "Transmutation", "castTime": "1 action", "range": "10 ft", "duration": "1 hour (varies)", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Klein magisch trucje: schoon/vuil maken, koelen/verwarmen, smaak veranderen, kleur veranderen, symbool maken, etc."}, {"name": "Ray of Frost", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Ranged spell attack: 1d8 cold damage + speed -10 ft tot begin volgende beurt. Schaalt."}, {"name": "Sacred Flame", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Licht daalt op 1 creature: DEX save (geen voordeel van cover) of 1d8 radiant damage. Schaalt."}, {"name": "Shillelagh", "level": 0, "school": "Transmutation", "castTime": "Bonus action", "range": "Touch", "duration": "1 minute", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid"], "desc": "Club of quarterstaff wordt magisch: gebruik WIS voor attack/damage, damage 1d8."}, {"name": "Shocking Grasp", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Melee spell attack (advantage als het metal draagt): 1d8 lightning damage + kan geen reactions gebruiken tot begin volgende beurt. Schaalt."}, {"name": "Spare the Dying", "level": 0, "school": "Necromancy", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid"], "desc": "Raak een stervend creature (0 HP) aan: het is stabiel."}, {"name": "Thaumaturgy", "level": 0, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "1 minute", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Oogverblindend effect: stem versterken, vlammen flikkeren, lichte aardbeving, deuren openen/sluiten, ogen gloeien, etc."}, {"name": "Toll the Dead", "level": 0, "school": "Necromancy", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Warlock", "Wizard"], "desc": "1 creature in range: WIS save of 1d8 necrotic (1d12 als al beschadigd). Schaalt."}, {"name": "True Strike", "level": 0, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Instantaneous", "compV": false, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Maak 1 weapon attack of unarmed strike met je spellcasting ability i.p.v. STR/DEX. Radiant damage als extra."}, {"name": "Vicious Mockery", "level": 0, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard"], "desc": "1 creature dat je kan horen: WIS save of 1d6 psychic damage + disadvantage op volgende attack. Schaalt."}, {"name": "Word of Radiance", "level": 0, "school": "Evocation", "castTime": "1 action", "range": "5 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Elk hostile creature binnen 5 ft: CON save of 1d6 radiant damage. Schaalt."}, {"name": "Alarm", "level": 1, "school": "Abjuration", "castTime": "1 minute", "range": "30 ft", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Ranger", "Wizard"], "desc": "Stel alarm in op gebied of object. Mentaal of hoorbaar alarm als een tiny of groter creature het betreedt."}, {"name": "Animal Friendship", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "24 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Ranger"], "desc": "Overtuig 1 beast dat je geen gevaar bent: WIS save (mislukt als INT 4+). Charmed voor 24 uur."}, {"name": "Bane", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric"], "desc": "Tot 3 creatures: CHA save of -1d4 op attack rolls en saving throws."}, {"name": "Bless", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Tot 3 creatures: +1d4 op attack rolls en saving throws. Per extra slot 1 extra creature."}, {"name": "Burning Hands", "level": 1, "school": "Evocation", "castTime": "1 action", "range": "Self (15-ft cone)", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "15 ft cone vuur: DEX save of 3d6 fire damage (halve bij succes). +1d6 per extra slot."}, {"name": "Charm Person", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Sorcerer", "Warlock", "Wizard"], "desc": "1 humanoid: WIS save (advantage als gevecht) of charmed. Beschouwt je als vriend. Weet het na afloop."}, {"name": "Color Spray", "level": 1, "school": "Illusion", "castTime": "1 action", "range": "Self (15-ft cone)", "duration": "1 round", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Rol 6d10; blinded creatures met dat totaal HP (goedkoopste eerst), niet beïnvloed door HP boven totaal."}, {"name": "Command", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "1 round", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "1 creature: WIS save of volgt 1-woord commando (Approach, Drop, Flee, Grovel, Halt). Per extra slot +1 creature."}, {"name": "Comprehend Languages", "level": 1, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Begrijp gesproken en geschreven talen. Moet oppervlak aanraken voor tekst."}, {"name": "Create or Destroy Water", "level": 1, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid"], "desc": "Maak of vernietig 10 gallons water. Per extra slot +10 gallons."}, {"name": "Cure Wounds", "level": 1, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Ranger"], "desc": "Raak creature aan: herstel 2d8 + spellcasting ability modifier HP. +2d8 per extra slot."}, {"name": "Detect Evil and Good", "level": 1, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Weet of aberration/celestial/elemental/fey/fiend/undead binnen 30 ft aanwezig is en waar."}, {"name": "Detect Magic", "level": 1, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": true, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Ranger", "Sorcerer", "Wizard"], "desc": "Ruik/zie magische aura's binnen 30 ft. Actie om school te achterhalen."}, {"name": "Detect Poison and Disease", "level": 1, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": true, "classes": ["Cleric", "Druid", "Paladin", "Ranger"], "desc": "Ruik vergif en ziekte binnen 30 ft. Weet exact type."}, {"name": "Disguise Self", "level": 1, "school": "Illusion", "castTime": "1 action", "range": "Self", "duration": "1 hour", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Verander uiterlijk (kleren, gezicht, haar, lichaamsbouw). Investigation check (DC = 8 + Prof + INT) om te ontmaskeren."}, {"name": "Divine Favor", "level": 1, "school": "Transmutation", "castTime": "Bonus action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Paladin"], "desc": "Weapon attacks doen +1d4 radiant damage."}, {"name": "Entangle", "level": 1, "school": "Conjuration", "castTime": "1 action", "range": "90 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Druid"], "desc": "20-ft kubus planten verstrikken: STR save of restrained. Gebied is difficult terrain."}, {"name": "Expeditious Retreat", "level": 1, "school": "Transmutation", "castTime": "Bonus action", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Dash als bonus action elke beurt."}, {"name": "Faerie Fire", "level": 1, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": false, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Druid"], "desc": "20-ft kubus: DEX save of omlijnd met blauw/groen/violet licht. Attacks tegen glow hebben advantage, voordeel van onzichtbaarheid weg."}, {"name": "False Life", "level": 1, "school": "Necromancy", "castTime": "1 action", "range": "Self", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Krijg 2d4+4 tijdelijke HP. +5 per extra slot."}, {"name": "Feather Fall", "level": 1, "school": "Transmutation", "castTime": "Reaction", "range": "60 ft", "duration": "1 minute", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Tot 5 vallende creatures: val vertraagt naar 60 ft/ronde. Geen valschade."}, {"name": "Find Familiar", "level": 1, "school": "Conjuration", "castTime": "1 hour", "range": "10 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Wizard"], "desc": "Roep familiar op (cat, owl, etc.) als fey/fiend/celestial. Kan senses delen, spells via familiar afleveren."}, {"name": "Fog Cloud", "level": 1, "school": "Conjuration", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger", "Sorcerer", "Wizard"], "desc": "20-ft-straal bol dichte mist: heavily obscured. Per extra slot +20 ft straal."}, {"name": "Goodberry", "level": 1, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Ranger"], "desc": "Maak 10 magic bessen. Elk herstel 1 HP en voedt voor een dag."}, {"name": "Grease", "level": 1, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "1 minute", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "10-ft kubus glibberig vet: DEX save of prone. Betredend/beëindigend creature moet ook saven."}, {"name": "Healing Word", "level": 1, "school": "Abjuration", "castTime": "Bonus action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid"], "desc": "1 creature herstel 2d4 + spellcasting modifier HP. +2d4 per extra slot."}, {"name": "Hellish Rebuke", "level": 1, "school": "Evocation", "castTime": "Reaction", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Warlock"], "desc": "Als reactie op schade: het aanvallende creature maakt DEX save of neemt 2d10 fire damage (halve bij succes). +1d10 per extra slot."}, {"name": "Heroism", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Paladin"], "desc": "1 willing creature: immune voor frightened, krijgt tijdelijke HP = spellcasting modifier aan begin van elke beurt."}, {"name": "Hunter's Mark", "level": 1, "school": "Divination", "castTime": "Bonus action", "range": "90 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": false, "compM": false, "concentration": true, "ritual": false, "classes": ["Ranger"], "desc": "Markeer 1 creature. +1d6 damage op weapon attacks. Advantage op WIS (Perception/Survival) om het te vinden. Als het sterft: bonus action om te verplaatsen."}, {"name": "Identify", "level": 1, "school": "Divination", "castTime": "1 minute", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Bard", "Wizard"], "desc": "Leer properties van magisch item of spreuk actief op creature. Cursed items worden niet onthuld."}, {"name": "Illusory Script", "level": 1, "school": "Illusion", "castTime": "1 minute", "range": "Touch", "duration": "10 days", "compV": false, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Bard", "Warlock", "Wizard"], "desc": "Schrijf bericht dat alleen aangewezen creature(s) kunnen lezen. Anderen zien wartaal."}, {"name": "Inflict Wounds", "level": 1, "school": "Necromancy", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Melee spell attack: 2d10 necrotic damage. +2d10 per extra slot."}, {"name": "Jump", "level": 1, "school": "Transmutation", "castTime": "Bonus action", "range": "Touch", "duration": "1 minute", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Ranger", "Sorcerer", "Wizard"], "desc": "Raak creature: springafstand ×3."}, {"name": "Longstrider", "level": 1, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Ranger", "Wizard"], "desc": "Raak creature: speed +10 ft. Per extra slot +1 creature."}, {"name": "Mage Armor", "level": 1, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Raak willing creature (zonder armor): AC = 13 + DEX modifier."}, {"name": "Magic Missile", "level": 1, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "3 darts, elk 1d4+1 force damage. Automatisch raak. +1 dart per extra slot."}, {"name": "Protection from Evil and Good", "level": 1, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Paladin", "Warlock", "Wizard"], "desc": "Creature is beschermd: aberrations/celestials/elementals/fey/fiends/undead hebben disadvantage op attacks, kunnen niet charmen/frighten/possess."}, {"name": "Ray of Sickness", "level": 1, "school": "Necromancy", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Ranged spell attack: 2d8 poison damage + CON save of poisoned tot einde volgende beurt. +1d8 per extra slot."}, {"name": "Shield", "level": 1, "school": "Abjuration", "castTime": "Reaction", "range": "Self", "duration": "1 round", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Als reactie op hit of Magic Missile: +5 AC (incl. triggerend attack), immune voor Magic Missile tot begin volgende beurt."}, {"name": "Shield of Faith", "level": 1, "school": "Abjuration", "castTime": "Bonus action", "range": "60 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "1 creature: +2 AC."}, {"name": "Silent Image", "level": 1, "school": "Illusion", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "15-ft kubus illusie (geen geluid, geur, andere zintuigen). Investigation DC = 8 + Prof + INT."}, {"name": "Sleep", "level": 1, "school": "Enchantment", "castTime": "1 action", "range": "90 ft", "duration": "1 minute", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Rol 5d8 HP; slaap creatures met min HP eerst (onbewuste/immune slaan over). +2d8 per extra slot."}, {"name": "Speak with Animals", "level": 1, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "10 minutes", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": true, "classes": ["Bard", "Druid", "Ranger"], "desc": "Praat met beasts. Ze zijn niet verplicht vriendelijk te zijn."}, {"name": "Thunderwave", "level": 1, "school": "Evocation", "castTime": "1 action", "range": "Self (15-ft cube)", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"], "desc": "15-ft kubus: CON save of 2d8 thunder damage + 10 ft pushed (halve bij succes). +1d8 per extra slot."}, {"name": "Unseen Servant", "level": 1, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Bard", "Warlock", "Wizard"], "desc": "Invisible, mindless force (STR 2, AC 10, 1 HP) voert simpele taken uit."}, {"name": "Witch Bolt", "level": 1, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Ranged spell attack: 2d12 lightning damage. Bonus action elke beurt: nog 1d12 (als het levend en in range). +1d12 per extra slot."}, {"name": "Wrathful Smite", "level": 1, "school": "Necromancy", "castTime": "Bonus action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": false, "compM": false, "concentration": true, "ritual": false, "classes": ["Paladin"], "desc": "Volgende weapon hit: +1d6 psychic damage + WIS save of frightened."}, {"name": "Aid", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "30 ft", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Paladin", "Ranger"], "desc": "Tot 3 creatures: HP max en huidige HP +5 voor 8 uur. +5 per extra slot."}, {"name": "Arcane Lock", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Until dispelled", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Deur/raam/kist vergrendeld. DC om te openen stijgt met 10. Jij kan het altijd openen."}, {"name": "Blindness/Deafness", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "120 ft", "duration": "1 minute", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Wizard"], "desc": "1 creature: CON save of blinded of deafened. Saven aan einde van elke beurt."}, {"name": "Blur", "level": 2, "school": "Illusion", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": false, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Jij ziet er wazig uit: attacks hebben disadvantage tenzij ze truesight hebben of er geen op vertrouwen."}, {"name": "Calm Emotions", "level": 2, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric"], "desc": "20-ft-straal: CHA save of suppress charm/fear of indifferent tegenover vrienden/vijanden."}, {"name": "Darkness", "level": 2, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": false, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "15-ft-straal magische duisternis (blokkeert ook darkvision). Kan worden bewogen als object."}, {"name": "Darkvision", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Ranger", "Sorcerer", "Wizard"], "desc": "Raak creature: darkvision 60 ft voor 8 uur (of verleng bestaande)."}, {"name": "Enhance Ability", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"], "desc": "Raak creature: kies effect (Bear's Endurance, Bull's Strength, etc.) voor voordeel op ability checks + extra. Per extra slot +1 creature."}, {"name": "Enthrall", "level": 2, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "1 minute", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Warlock"], "desc": "Wijs op jezelf: WIS save of disadvantage op Perception checks gericht op anderen."}, {"name": "Find Traps", "level": 2, "school": "Divination", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Ranger"], "desc": "Weet of er traps zijn (valstrikken, magisch). Niet exacte locatie."}, {"name": "Flame Blade", "level": 2, "school": "Evocation", "castTime": "Bonus action", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid"], "desc": "Vuurzwaard in hand: melee spell attack, 3d6 fire damage. Geeft licht. +1d6 per 2 extra slots."}, {"name": "Flaming Sphere", "level": 2, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "5-ft-bol vuur: 2d6 fire damage (DEX save, halve). Bonus action bewegen, doorheen bewegen = damage. +1d6 per extra slot."}, {"name": "Gust of Wind", "level": 2, "school": "Evocation", "castTime": "1 action", "range": "Self (60-ft line)", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "60 ft lijn wind: STR save of 15 ft pushed, difficult terrain ertegen. Onderdrukt mist/gas."}, {"name": "Heat Metal", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Druid"], "desc": "1 metal object: 2d8 fire damage aan houder + CON save of drop. Bonus action: herhaal elke beurt. +1d8 per extra slot."}, {"name": "Hold Person", "level": 2, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"], "desc": "1 humanoid: WIS save of paralyzed. Saven aan einde van elke beurt. +1 creature per extra slot."}, {"name": "Invisibility", "level": 2, "school": "Illusion", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "1 creature onzichtbaar (verdwijnt als het aanvalt/spell cast). +1 creature per extra slot."}, {"name": "Knock", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "1 vergrendeld/geblokkeerd/vastgebonden object gaat open. Hoorbare knal (300 ft)."}, {"name": "Lesser Restoration", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Ranger"], "desc": "Raak creature: beëindig 1 condition (blinded/deafened/paralyzed/poisoned) of 1 disease."}, {"name": "Levitate", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "1 creature/object (max 500 lb): CON save of stijgt omhoog. Actie om verticaal te bewegen (20 ft/actie)."}, {"name": "Magic Mouth", "level": 2, "school": "Illusion", "castTime": "1 minute", "range": "30 ft", "duration": "Until dispelled", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Bard", "Wizard"], "desc": "Object krijgt een mond die bericht uitspreekt (max 25 woorden) als trigger optreedt."}, {"name": "Magic Weapon", "level": 2, "school": "Transmutation", "castTime": "Bonus action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Paladin", "Wizard"], "desc": "Nonmagisch wapen = +1 magic weapon. +2 bij level 3 slot, +3 bij level 5 slot."}, {"name": "Mirror Image", "level": 2, "school": "Illusion", "castTime": "1 action", "range": "Self", "duration": "1 minute", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "3 illusoire duplicaten. Attackers slaan een duplicaat (kans bepaald door d20); duplicaten verdwijnen bij hit."}, {"name": "Misty Step", "level": 2, "school": "Conjuration", "castTime": "Bonus action", "range": "Self", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Teleporteer 30 ft naar een zichtbare plek."}, {"name": "Pass without Trace", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger"], "desc": "Tot 10 willing creatures binnen 30 ft: +10 op Stealth checks, kunnen niet via tracking worden opgespoord."}, {"name": "Prayer of Healing", "level": 2, "school": "Abjuration", "castTime": "10 minutes", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Tot 5 creatures: herstel 2d8 + spellcasting modifier HP. +1d8 per extra slot."}, {"name": "Protection from Poison", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Paladin", "Ranger"], "desc": "Raak creature: neutraliseer 1 actief vergif, advantage op saves tegen poison, resistance poison damage."}, {"name": "Ray of Enfeeblement", "level": 2, "school": "Necromancy", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "Ranged spell attack: CON save of halve schade op STR-gebaseerde attacks. Saven elke beurt."}, {"name": "Rope Trick", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Touw gaat omhoog (60 ft), verborgen ruimte bovenaan voor max 8 medium creatures."}, {"name": "Scorching Ray", "level": 2, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "3 ranged spell attacks, elk 2d6 fire damage. +1 ray per extra slot."}, {"name": "See Invisibility", "level": 2, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Zie onzichtbare creatures/objecten als zichtbaar, zie ethereal plane."}, {"name": "Shatter", "level": 2, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "10-ft-straal donderklap: CON save of 3d8 thunder damage. Anorganisch materiaal heeft altijd disadvantage. +1d8 per extra slot."}, {"name": "Silence", "level": 2, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": true, "classes": ["Bard", "Cleric", "Ranger"], "desc": "20-ft-straal: totale stilte, geen geluid in of uit. Verbal spell components werken niet."}, {"name": "Spider Climb", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Raak creature: klimmen op muren/plafonds met normale speed, handen vrij."}, {"name": "Spike Growth", "level": 2, "school": "Transmutation", "castTime": "1 action", "range": "150 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger"], "desc": "20-ft-straal stekels: difficult terrain, 2d4 piercing per 5 ft bewegen. Verborgen (DC = spell DC)."}, {"name": "Spiritual Weapon", "level": 2, "school": "Evocation", "castTime": "Bonus action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric"], "desc": "Zwevend wapen maakt melee spell attack (1d8 + spellcasting modifier force). Bonus action bewegen (20 ft) en aanvallen. +1d8 per 2 extra slots."}, {"name": "Suggestion", "level": 2, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 8 hours", "compV": true, "compS": false, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Stel 1 creature (dat je taal spreekt) een redelijk klinkende suggestie voor: WIS save of volgt het op."}, {"name": "Web", "level": 2, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "20-ft kubus web: difficult terrain. DEX save of restrained (STR/DEX save aan einde beurt om vrij te komen). Ontvlambaar."}, {"name": "Warding Bond", "level": 2, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Raak willing creature: +1 AC/saves, resistance alle damage. Als het schade neemt, neem jij gelijke schade ook."}, {"name": "Animate Dead", "level": 3, "school": "Necromancy", "castTime": "1 minute", "range": "10 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Wizard"], "desc": "Maak skeleton of zombie van remains. Obeys commands, houdt 24 uur. +2 undead per extra slot."}, {"name": "Bestow Curse", "level": 3, "school": "Necromancy", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Wizard"], "desc": "Melee spell attack: WIS save of vervloekt (kies effect: disadvantage ability checks/saves op 1 ability, wasted action, extra necrotic damage)."}, {"name": "Call Lightning", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Druid"], "desc": "Stormwolk (60 ft breed). Actie: bliksem treft plek (5-ft cylinder, DEX save, 3d10). +1d10 per extra slot."}, {"name": "Clairvoyance", "level": 3, "school": "Divination", "castTime": "10 minutes", "range": "1 mile", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Wizard"], "desc": "Maak onzichtbaar zintuig (zie of hoor) op bekende locatie. Actie om te switchen."}, {"name": "Counterspell", "level": 3, "school": "Abjuration", "castTime": "Reaction", "range": "60 ft", "duration": "Instantaneous", "compV": false, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Onderbreek een spell niveau ≤3 automatisch. Level 4+: ability check DC = 10 + spell level. +1 per extra slot."}, {"name": "Create Food and Water", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Maak 45 lb voedsel en 30 gallons water (genoeg voor 15 humanoïden voor 1 dag)."}, {"name": "Daylight", "level": 3, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Paladin", "Ranger", "Sorcerer"], "desc": "60-ft-straal bright light, 60 ft dim. Verdrijft magical darkness van level ≤3."}, {"name": "Dispel Magic", "level": 3, "school": "Abjuration", "castTime": "1 action", "range": "120 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Sorcerer", "Warlock", "Wizard"], "desc": "Verwijder een magisch effect op 1 target. Automatisch voor ≤level 3. Hogere levels: ability check DC = 10 + spell level."}, {"name": "Fear", "level": 3, "school": "Illusion", "castTime": "1 action", "range": "Self (30-ft cone)", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "30-ft cone: WIS save of frightened (vluchten). Saven aan einde beurt bij geen zichtlijn op jou."}, {"name": "Fireball", "level": 3, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "20-ft-straal explosie: DEX save of 8d6 fire damage (halve bij succes). +1d6 per extra slot."}, {"name": "Fly", "level": 3, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Raak creature: vliegsnelheid 60 ft. +1 creature per extra slot."}, {"name": "Gaseous Form", "level": 3, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Willing creature = gaseous form: 10 ft fly, resistance non-magic damage, kan door kleine openingen."}, {"name": "Haste", "level": 3, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Willing creature: speed ×2, +2 AC, advantage DEX saves, extra action (attack/dash/disengage/hide/use object). Na afloop: 1 beurt stunned."}, {"name": "Hypnotic Pattern", "level": 3, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": false, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "30-ft kubus: WIS save of charmed (incapacitated, speed 0). Eindigt als schade of creature spreekt hen aan."}, {"name": "Lightning Bolt", "level": 3, "school": "Evocation", "castTime": "1 action", "range": "Self (100-ft line)", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "100 ft lijn bliksem (5 ft breed): DEX save of 8d6 lightning damage (halve bij succes). +1d6 per extra slot."}, {"name": "Mass Healing Word", "level": 3, "school": "Abjuration", "castTime": "Bonus action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric"], "desc": "Tot 6 creatures: herstel 2d4 + spellcasting modifier HP. +1d4 per extra slot."}, {"name": "Phantom Steed", "level": 3, "school": "Illusion", "castTime": "1 minute", "range": "30 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": true, "classes": ["Wizard"], "desc": "Illusoir paard (100 ft speed). Verdwijnt na 1 uur of als 1 schade."}, {"name": "Plant Growth", "level": 3, "school": "Transmutation", "castTime": "1 action or 8 hours", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Ranger"], "desc": "Actie: 100-ft-straal dichte vegetatie (difficult terrain). 8 uur: verbeter oogst voor 1 jaar."}, {"name": "Protection from Energy", "level": 3, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric", "Druid", "Ranger", "Sorcerer", "Wizard"], "desc": "Raak willing creature: resistance tegen 1 energy type (acid/cold/fire/lightning/thunder)."}, {"name": "Remove Curse", "level": 3, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin", "Warlock", "Wizard"], "desc": "Raak creature/object: beëindig alle vervloekingen erop."}, {"name": "Revivify", "level": 3, "school": "Necromancy", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Paladin"], "desc": "Breng creature dat max 1 minuut geleden stierf terug met 1 HP."}, {"name": "Sending", "level": 3, "school": "Divination", "castTime": "1 action", "range": "Unlimited", "duration": "1 round", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Wizard"], "desc": "Stuur mentaal bericht (25 woorden) naar bekende creature. Het kan antwoorden (ook 25 woorden)."}, {"name": "Sleet Storm", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "150 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "40-ft-straal (20 ft hoog) ijzel: heavily obscured, difficult terrain, DEX save of prone. Concentratie DC = 10."}, {"name": "Slow", "level": 3, "school": "Transmutation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Tot 6 creatures (40-ft kubus): WIS save of halfspeed, -2 AC/DEX saves, geen reactions, per beurt 1 actie of bonus, aan einde van hun beurt saven."}, {"name": "Speak with Dead", "level": 3, "school": "Necromancy", "castTime": "1 action", "range": "10 ft", "duration": "10 minutes", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Wizard"], "desc": "Stel lijk (niet undead) 5 vragen. Het antwoordt eerlijk maar beperkt naar wat het wist."}, {"name": "Spirit Guardians", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "Self (15-ft radius)", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric"], "desc": "15-ft-straal spirits: hostile creatures hebben halve speed + WIS save of 3d8 radiant/necrotic damage (halve bij succes). +1d8 per extra slot."}, {"name": "Stinking Cloud", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "90 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "20-ft-straal misselijkmakende mist: CON save of action wasted op beurt als in cloud."}, {"name": "Thunderstep", "level": 3, "school": "Conjuration", "castTime": "1 action", "range": "90 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Teleporteer naar open plek in 90 ft. Bliksemknal: 3d10 thunder damage (CON save, halve) aan creatures binnen 10 ft van vertrekplek. +1d10 per extra slot."}, {"name": "Tongues", "level": 3, "school": "Divination", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Warlock", "Wizard"], "desc": "Raak creature: begrijpt alle talen, spreekt iedere taal die anderen begrijpen."}, {"name": "Vampiric Touch", "level": 3, "school": "Necromancy", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "Melee spell attack: 3d6 necrotic damage + herstel halve schade als HP. Bonus action per beurt herhalen. +1d6 per extra slot."}, {"name": "Water Walk", "level": 3, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Cleric", "Druid", "Ranger", "Sorcerer"], "desc": "Tot 10 creatures lopen op vloeistoffen alsof vast. Per extra slot +1 creature."}, {"name": "Wind Wall", "level": 3, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger"], "desc": "Muur van wind (50 ft breed, 15 ft hoog): STR save of 3d8 bludgeoning + pushed. Blokkeert pijlen, vliegende monsters moeten saven."}, {"name": "Banishment", "level": 4, "school": "Abjuration", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Paladin", "Sorcerer", "Warlock", "Wizard"], "desc": "CHA save of banished. Native creatures: teruggestuurd als concentratie breekt. Non-native: permanent (bij 1 min). +1 creature per extra slot."}, {"name": "Blight", "level": 4, "school": "Necromancy", "castTime": "1 action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Druid", "Sorcerer", "Warlock", "Wizard"], "desc": "CON save of 8d8 necrotic damage (halve bij succes). Planten geen save, max damage. +1d8 per extra slot."}, {"name": "Compulsion", "level": 4, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard"], "desc": "Alle creatures die je kan zien: WIS save of elke beurt bewegen in jouw aangewezen richting (bonus action sturen)."}, {"name": "Confusion", "level": 4, "school": "Enchantment", "castTime": "1 action", "range": "90 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Druid", "Sorcerer", "Wizard"], "desc": "10-ft-straal: WIS save of verward (random acties per d10). Saven aan einde beurt."}, {"name": "Death Ward", "level": 4, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "8 hours", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Paladin"], "desc": "Raak creature: de eerste keer dat het op 0 HP gaat of een instant death effect treft, gaat het op 1 HP in plaats daarvan. Verbruikt de spreuk."}, {"name": "Dimension Door", "level": 4, "school": "Conjuration", "castTime": "1 action", "range": "500 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Teleporteer jezelf (+ 1 willing creature) naar bekende plek binnen 500 ft."}, {"name": "Divination", "level": 4, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Cleric", "Druid", "Wizard"], "desc": "Stel vraag over een doel of event in de komende 7 dagen. DM geeft cryptisch antwoord."}, {"name": "Dominate Beast", "level": 4, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger", "Sorcerer"], "desc": "WIS save of beast is charmed en obeys commands. Saven bij schade (advantage). +1 per extra slot."}, {"name": "Faithful Hound", "level": 4, "school": "Conjuration", "castTime": "1 action", "range": "30 ft", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Phantom watchdog: blaff als onzichtbare creature binnen 30 ft. Attack (spell attack: 4d8 piercing) op hostile creatures binnen 5 ft."}, {"name": "Fire Shield", "level": 4, "school": "Evocation", "castTime": "1 action", "range": "Self", "duration": "10 minutes", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Warm shield: resistance cold damage, melee attackers nemen 2d8 fire. Of cold shield: resistance fire, melee attackers nemen 2d8 cold."}, {"name": "Freedom of Movement", "level": 4, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Ranger"], "desc": "Raak creature: ignore difficult terrain, magic kan niet speed verlagen/paralyze. Kan ontssnappen uit grapple met 5 ft movement."}, {"name": "Greater Invisibility", "level": 4, "school": "Illusion", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Raak willing creature: onzichtbaar (verdwijnt NIET bij aanvallen/casten)."}, {"name": "Ice Storm", "level": 4, "school": "Evocation", "castTime": "1 action", "range": "300 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "20-ft-straal (40 ft hoog): DEX save of 2d8 bludgeoning + 4d6 cold (halve bij succes). Difficult terrain tot volgend beurt."}, {"name": "Locate Creature", "level": 4, "school": "Divination", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Ranger", "Wizard"], "desc": "Voel richting van specifiek creature of soort binnen 1000 ft (running water blokkeert)."}, {"name": "Phantasmal Killer", "level": 4, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Wizard"], "desc": "WIS save of frightened + 4d10 psychic per beurt (WIS save). +1d10 per extra slot."}, {"name": "Polymorph", "level": 4, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Sorcerer", "Wizard"], "desc": "WIS save (unwilling) of creature wordt beast (CR ≤ level). Eigen HP neergezet als beast HP op 0 gaat."}, {"name": "Stone Shape", "level": 4, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Wizard"], "desc": "Vorm steen (max 5 cubic ft) in gewenste vorm."}, {"name": "Stoneskin", "level": 4, "school": "Transmutation", "castTime": "1 action", "range": "Touch", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Ranger", "Sorcerer", "Wizard"], "desc": "Raak willing creature: resistance bludgeoning/piercing/slashing (nonmagisch)."}, {"name": "Wall of Fire", "level": 4, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "Muur vuur (60 ft lang, 20 ft hoog, 1 ft dik). 5d8 fire damage bij doorheen, elk begin van beurt in of naast (DEX save, halve). +1d8 per extra slot."}, {"name": "Animate Objects", "level": 5, "school": "Transmutation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Animeer tot 10 kleine/5 medium/2 large of 1 huge object (niet worn). Elk object obeys commands."}, {"name": "Arcane Hand", "level": 5, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Wizard"], "desc": "Gigantische hand (AC 20). Kies per actie: Clenched Fist (4d8 force), Forceful Hand (push), Grasping Hand (grapple, 2d6 crush/beurt), Interposing Hand (half cover)."}, {"name": "Cloudkill", "level": 5, "school": "Conjuration", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "20-ft-straal gele mist: CON save of 5d8 poison damage (halve bij succes). Beweegt 10 ft weg per beurt. +1d8 per extra slot."}, {"name": "Commune", "level": 5, "school": "Divination", "castTime": "1 minute", "range": "Self", "duration": "1 minute", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": true, "classes": ["Cleric"], "desc": "Stel deity 3 ja/nee vragen. Betrouwbare maar soms verhulde antwoorden."}, {"name": "Cone of Cold", "level": 5, "school": "Evocation", "castTime": "1 action", "range": "Self (60-ft cone)", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "60-ft cone: CON save of 8d8 cold damage (halve bij succes). +1d8 per extra slot."}, {"name": "Conjure Elemental", "level": 5, "school": "Conjuration", "castTime": "1 minute", "range": "90 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Wizard"], "desc": "Roep 1 elemental (CR ≤ level - 1) op. Als concentratie breekt: hostile. +1 CR per extra slot."}, {"name": "Contact Other Plane", "level": 5, "school": "Divination", "castTime": "1 minute", "range": "Self", "duration": "1 minute", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": true, "classes": ["Warlock", "Wizard"], "desc": "Neem contact op met demigod/geest. INT save (DC 15) of 6d6 psychic damage en incapacitated tot lange rust. 5 vragen."}, {"name": "Dominate Person", "level": 5, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "WIS save of humanoid is charmed en obeys commands. Saven bij schade (advantage). Duur stijgt per extra slot."}, {"name": "Dream", "level": 5, "school": "Illusion", "castTime": "1 minute", "range": "Special", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Warlock", "Wizard"], "desc": "Stuur bericht via dromen naar slapend creature. Messenger kan droomlandschap shapen. Nightmare variant doet psychic damage."}, {"name": "Flame Strike", "level": 5, "school": "Evocation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "10-ft-straal (40 ft hoog): CON save of 4d6 fire + 4d6 radiant (halve bij succes). +1d6 elk per extra slot."}, {"name": "Geas", "level": 5, "school": "Enchantment", "castTime": "1 minute", "range": "60 ft", "duration": "30 days", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Paladin", "Wizard"], "desc": "WIS save of verplicht tot/verbod op bepaalde actie. Bij schenden: 5d10 psychic per dag. Duur stijgt per extra slot."}, {"name": "Greater Restoration", "level": 5, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid"], "desc": "Raak creature: beëindig exhaustion, charmed/petrified/cursed, ability score reduction, of HP maximum reduction."}, {"name": "Hold Monster", "level": 5, "school": "Enchantment", "castTime": "1 action", "range": "90 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "1 creature (niet undead): WIS save of paralyzed. Saven aan einde elke beurt. +1 creature per extra slot."}, {"name": "Legend Lore", "level": 5, "school": "Divination", "castTime": "10 minutes", "range": "Self", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Wizard"], "desc": "Roep kennis op over legendarisch persoon/plek/item. Soms cryptisch."}, {"name": "Mass Cure Wounds", "level": 5, "school": "Abjuration", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid"], "desc": "Tot 6 creatures (30-ft straal): herstel 5d8 + spellcasting modifier HP. +1d8 per extra slot."}, {"name": "Mislead", "level": 5, "school": "Illusion", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 hour", "compV": false, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Wizard"], "desc": "Word onzichtbaar + laat illusoir dubbelganger achter. Actie: zie/hoor via dubbelganger, kun hem bewegen."}, {"name": "Passwall", "level": 5, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Maak tunnel (5 ft breed, 8 ft hoog, 20 ft diep) door hout/plaster/steen/metaal."}, {"name": "Planar Binding", "level": 5, "school": "Abjuration", "castTime": "1 hour", "range": "60 ft", "duration": "24 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Wizard"], "desc": "Bind een celestial/elemental/fey/fiend: CHA save of moet jou gehoorzamen. Duur stijgt per extra slot."}, {"name": "Raise Dead", "level": 5, "school": "Necromancy", "castTime": "1 hour", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Paladin"], "desc": "Breng creature terug dat max 10 dagen dood is (niet undead). Komt terug met 1 HP. Penalty op alle rolls voor 4 dagen."}, {"name": "Scrying", "level": 5, "school": "Divination", "castTime": "10 minutes", "range": "Self", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Cleric", "Druid", "Warlock", "Wizard"], "desc": "Observeer bekend creature: WIS save (modifier op basis van hoe goed je het kent/hebt). Zie/hoor omgeving."}, {"name": "Seeming", "level": 5, "school": "Illusion", "castTime": "1 action", "range": "30 ft", "duration": "8 hours", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Alle creatures die je kiest: verander uiterlijk (kleding, lichaamsbouw, geluid). WIS save (Investigation DC = 8 + Prof + INT) om te ontmaskeren."}, {"name": "Telekinesis", "level": 5, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Beweeg object/creature: object ≤1000 lb (30 ft), creature STR save of 30 ft bewogen + restrained."}, {"name": "Teleportation Circle", "level": 5, "school": "Conjuration", "castTime": "1 minute", "range": "10 ft", "duration": "1 round", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Portaal naar bekende teleportation circle. Open 1 ronde."}, {"name": "Wall of Force", "level": 5, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Wizard"], "desc": "Onzichtbare muur (force, max 10 panelen 10x10). Ondoordringbaar, immuun voor alle schade, blokkeert Disintegrate."}, {"name": "Wall of Stone", "level": 5, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Druid", "Sorcerer", "Wizard"], "desc": "Steen muur (10 panelen, 10x10x6 inch). Kan permanent worden als concentratie vol duurt."}, {"name": "Arcane Gate", "level": 6, "school": "Conjuration", "castTime": "1 action", "range": "500 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "Twee portalen (10 ft diameter) verbinden twee punten binnen 500 ft."}, {"name": "Blade Barrier", "level": 6, "school": "Evocation", "castTime": "1 action", "range": "90 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric"], "desc": "Muur van rondzwiepende zwaarden (100 ft lang, 20 ft hoog, 5 ft dik). DEX save of 6d10 slashing."}, {"name": "Chain Lightning", "level": 6, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Primair target: 10d8 lightning (DEX save, halve). Springt naar 3 extra targets (10d8 elk). +1 target per extra slot."}, {"name": "Circle of Death", "level": 6, "school": "Necromancy", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "60-ft-straal: CON save of 8d6 necrotic (halve bij succes). +2d6 per extra slot."}, {"name": "Contingency", "level": 6, "school": "Evocation", "castTime": "10 minutes", "range": "Self", "duration": "10 days", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Stel 1 spreuk (≤level 5) in als contingent spell met trigger conditie. Activeer automatisch als conditie optreedt."}, {"name": "Create Undead", "level": 6, "school": "Necromancy", "castTime": "1 minute", "range": "10 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Warlock", "Wizard"], "desc": "Maak tot 3 ghouls. Elke dag opnieuw binden. Per extra slot sterkere undead (ghast, wight, etc.)."}, {"name": "Disintegrate", "level": 6, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "DEX save of 10d6+40 force damage. Als HP 0: turned to dust (True Resurrection needed). +3d6 per extra slot."}, {"name": "Eyebite", "level": 6, "school": "Necromancy", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Kies per actie: Asleep (WIS save of bewusteloos), Panicked (WIS save of frightened+flee), Sickened (CON save of poisoned+disadvantage)."}, {"name": "Flesh to Stone", "level": 6, "school": "Transmutation", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "CON save of restrained. 3 mislukte saves: petrified (permanent tenzij Dispel/Greater Restoration)."}, {"name": "Globe of Invulnerability", "level": 6, "school": "Abjuration", "castTime": "1 action", "range": "Self (10-ft radius)", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "10-ft bol: spells van level ≤5 die de bol binnenkomen hebben geen effect. +1 spell level per extra slot."}, {"name": "Mass Suggestion", "level": 6, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "24 hours", "compV": true, "compS": false, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "Tot 12 creatures: WIS save of voer redelijke suggestie uit. +1 dag per extra slot."}, {"name": "Move Earth", "level": 6, "school": "Transmutation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 2 hours", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "Herschik terrein (40 ft kubus, max 10 ft verschuiving per 10 min). Geen steen."}, {"name": "Otto's Irresistible Dance", "level": 6, "school": "Enchantment", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": false, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Wizard"], "desc": "1 creature: WIS save aan begin beurt of gedwongen te dansen (move 0, attacks disadvantage, tegen hen advantage). Saven elke beurt."}, {"name": "Programmed Illusion", "level": 6, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Until dispelled", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Wizard"], "desc": "Illusie (30-ft kubus) die reageert op een trigger (max 5 min activatie). Investigation DC = 8 + Prof + INT."}, {"name": "Sunbeam", "level": 6, "school": "Evocation", "castTime": "1 action", "range": "Self (60-ft line)", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "60 ft lijn licht: CON save of 6d8 radiant (halve) + blinded. Actie om te activeren elke beurt. Undead disadvantage."}, {"name": "True Seeing", "level": 6, "school": "Divination", "castTime": "1 action", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Warlock", "Wizard"], "desc": "Raak willing creature: truesight 120 ft, notice secret doors, zie Ethereal Plane."}, {"name": "Wall of Ice", "level": 6, "school": "Evocation", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Wizard"], "desc": "IJsmuur (10 panelen, 10x10x1 ft, AC 12, 30 HP elk). Doorbrekend: DEX save of 10d6 cold. Koude mist eromheen: 5d6 cold."}, {"name": "Wind Walk", "level": 6, "school": "Transmutation", "castTime": "1 minute", "range": "30 ft", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid"], "desc": "Tot 10 willing creatures: gaseous form (fly 300 ft, 10:1 manoeuvreerbaar). 1 minuut terug naar normaal."}, {"name": "Word of Recall", "level": 6, "school": "Conjuration", "castTime": "1 action", "range": "5 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Jij + 5 willing creatures teleporteer naar jouw heilig gebied."}, {"name": "Conjure Celestial", "level": 7, "school": "Conjuration", "castTime": "1 minute", "range": "90 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric"], "desc": "Roep celestial (CR ≤ 4) op die jou gehoorzaamt. +1 CR per extra slot."}, {"name": "Delayed Blast Fireball", "level": 7, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Gloeiende bol: ontploft na concentratie breekt of als je dat zegt. 12d6 fire + 1d6 per beurt wachten. +1d6 per extra slot."}, {"name": "Divine Word", "level": 7, "school": "Evocation", "castTime": "Bonus action", "range": "30 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Alle hostile creatures die je hoort: effect op basis van huidige HP (≤20: killed, ≤30: stunned, ≤40: frightened, ≤50: deafened/blinded). Celestials/elementals/fey/fiends direct verbannen."}, {"name": "Etherealness", "level": 7, "school": "Transmutation", "castTime": "1 action", "range": "Self", "duration": "8 hours", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Sorcerer", "Warlock", "Wizard"], "desc": "Treed de Ethereal Plane binnen. +3 creatures per extra slot."}, {"name": "Finger of Death", "level": 7, "school": "Necromancy", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Warlock", "Wizard"], "desc": "CON save of 7d8+30 necrotic (halve bij succes). Als sterft: zombie die jou permanent gehoorzaamt."}, {"name": "Fire Storm", "level": 7, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Sorcerer"], "desc": "10 10-ft-kubussen vuur (plaatsbaar zoals jij wil): DEX save of 7d10 fire (halve). Planten volledig beschadigd."}, {"name": "Forcecage", "level": 7, "school": "Evocation", "castTime": "1 action", "range": "100 ft", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Warlock", "Wizard"], "desc": "Kooi (20 ft kubus) of box (10 ft kubus, dicht) van force. Geen magisch ontsnappen tenzij specifiek."}, {"name": "Mirage Arcane", "level": 7, "school": "Illusion", "castTime": "10 minutes", "range": "Sight", "duration": "10 days", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Wizard"], "desc": "Verander landschap van 1 mijl vierkant (simuleer ander terrein). Geloofwaardig voor alle zintuigen."}, {"name": "Mordenkainen's Magnificent Mansion", "level": 7, "school": "Conjuration", "castTime": "1 minute", "range": "300 ft", "duration": "24 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Wizard"], "desc": "Portaal naar extradimensionaal 400 ft × 300 ft paleis. 100 servants."}, {"name": "Plane Shift", "level": 7, "school": "Conjuration", "castTime": "1 action", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"], "desc": "Transport 8 willing creatures naar een ander plane. Of: melee spell attack op unwilling creature: CHA save of gebannen naar plane naar keuze."}, {"name": "Power Word Fortify", "level": 7, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric"], "desc": "Geef tot 6 allies tijdelijke HP (gelijk aan je spellcasting modifier × 2 of 1d8 + modifier)."}, {"name": "Prismatic Spray", "level": 7, "school": "Evocation", "castTime": "1 action", "range": "Self (60-ft cone)", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "60-ft cone: random ray per creature (d8: rood=10d6 fire, oranje=10d6 acid, geel=10d6 lightning, groen=10d6 poison, blauw=10d6 cold, indigo=restrained→petrified, violet=blind→andere plane, 8=2 rays)."}, {"name": "Regenerate", "level": 7, "school": "Transmutation", "castTime": "1 minute", "range": "Touch", "duration": "1 hour", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric", "Druid"], "desc": "Raak creature: 4d8+15 HP hersteld direct, daarna 1 HP per 6 seconden. Herstelt afgehakte ledematen na 2 minuten."}, {"name": "Resurrection", "level": 7, "school": "Necromancy", "castTime": "1 hour", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Cleric"], "desc": "Breng dode terug (max 100 jaar dood, originele lichaam of vervanging). Volledig HP. Geen penalty. Terugkeer = 1d4 exhaustion."}, {"name": "Reverse Gravity", "level": 7, "school": "Transmutation", "castTime": "1 action", "range": "100 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "50-ft-straal (100 ft hoog): zwerkracht omgekeerd. Unsecured objecten/creatures vallen omhoog (4d6 bludgeoning bij plafond)."}, {"name": "Teleport", "level": 7, "school": "Conjuration", "castTime": "1 action", "range": "10 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Wizard"], "desc": "Teleporteer jezelf + 8 willing creatures naar bekende bestemming (fout-kans op basis van bekendheid)."}, {"name": "Abi-Dalzim's Horrid Wilting", "level": 8, "school": "Necromancy", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "30-ft-straal: CON save of 12d8 necrotic (halve). Planten geautomatiseerd geraakt."}, {"name": "Antimagic Field", "level": 8, "school": "Abjuration", "castTime": "1 action", "range": "Self (10-ft radius)", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Wizard"], "desc": "10-ft bol: geen magie werkt erin of erdoorheen. Summoned creatures verdwijnen. Artifacts/deities niet beïnvloed."}, {"name": "Antipathy/Sympathy", "level": 8, "school": "Enchantment", "castTime": "1 hour", "range": "60 ft", "duration": "10 days", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Wizard"], "desc": "Object of gebied trekt aan of stoot af één soort creature. WIS save of gevangen/gevlucht."}, {"name": "Clone", "level": 8, "school": "Necromancy", "castTime": "1 hour", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Maak kloon van levende creature. Als origineel sterft: ziel overgebracht naar kloon (na 120 uur rijping)."}, {"name": "Control Weather", "level": 8, "school": "Transmutation", "castTime": "10 minutes", "range": "Self (5-mile radius)", "duration": "Concentration, 8 hours", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Cleric", "Druid", "Wizard"], "desc": "Verander het weer in 5 mijl radius. Duurt 1d4 × 10 minuten om te veranderen."}, {"name": "Demiplane", "level": 8, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "1 hour", "compV": false, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "Deur naar een lege demiplane (30 ft kubus). Kan uitgebreid worden bij herhaling."}, {"name": "Dominate Monster", "level": 8, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "WIS save of creature is charmed en obeys commands. Saven bij schade. Duur stijgt per extra slot."}, {"name": "Earthquake", "level": 8, "school": "Evocation", "castTime": "1 action", "range": "500 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Druid", "Sorcerer"], "desc": "100-ft-straal aardbeving: difficult terrain, CON DC 15 of prone, concentratie DC stijgt, structuren beschadigd, fissures."}, {"name": "Feeblemind", "level": 8, "school": "Enchantment", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Warlock", "Wizard"], "desc": "INT save of INT en CHA dalen naar 1. Kan geen spells casten. INT save maandelijks (DC = spell DC)."}, {"name": "Glibness", "level": 8, "school": "Transmutation", "castTime": "1 action", "range": "Self", "duration": "1 hour", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Warlock"], "desc": "CHA checks: altijd 15 op d20. Magisch niet te detecteren als liegen."}, {"name": "Holy Aura", "level": 8, "school": "Abjuration", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric"], "desc": "Allies (30 ft): voordeel op saves, enemies disadvantage bij attacks, bij fiend/undead hit: blinded (CON save)."}, {"name": "Incendiary Cloud", "level": 8, "school": "Conjuration", "castTime": "1 action", "range": "150 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "20-ft-straal vuurwolk: 10d8 fire bij begin beurt (DEX save, halve). Beweegt 10 ft weg per beurt."}, {"name": "Maddening Darkness", "level": 8, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Concentration, 10 minutes", "compV": true, "compS": false, "compM": true, "concentration": true, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "60-ft-straal magical darkness: psychic damage (8d8 WIS save, halve) bij begin beurt als erin."}, {"name": "Mind Blank", "level": 8, "school": "Abjuration", "castTime": "1 action", "range": "Touch", "duration": "24 hours", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Wizard"], "desc": "Raak willing creature: immune psychic damage, charm effects, divination, emotie-manipulatie."}, {"name": "Power Word Stun", "level": 8, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Varies", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "1 creature met ≤150 HP: stunned. CON save aan einde elke beurt om bij te komen."}, {"name": "Sunburst", "level": 8, "school": "Evocation", "castTime": "1 action", "range": "150 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Druid", "Sorcerer", "Wizard"], "desc": "60-ft-straal: CON save of 12d6 radiant (halve) + blinded (CON save aan einde beurt). Undead/oozes disadvantage."}, {"name": "Telepathy", "level": 8, "school": "Evocation", "castTime": "1 action", "range": "Unlimited", "duration": "24 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Mentale verbinding met 1 willing creature (onbeperkte afstand, zelfde plane). Tweerichtingsverkeer gedachten."}, {"name": "Astral Projection", "level": 9, "school": "Necromancy", "castTime": "1 hour", "range": "10 ft", "duration": "Special", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Warlock", "Wizard"], "desc": "Jij + 8 willing creatures: project astrale lichamen. Origineel lichaam bewusteloos (ageless). Zilveren koord verbindt."}, {"name": "Foresight", "level": 9, "school": "Divination", "castTime": "1 minute", "range": "Touch", "duration": "8 hours", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Bard", "Druid", "Warlock", "Wizard"], "desc": "Raak willing creature: kan niet surprised worden, voordeel op attacks/ability/saves, enemies disadvantage bij attacks."}, {"name": "Gate", "level": 9, "school": "Conjuration", "castTime": "1 action", "range": "60 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Cleric", "Sorcerer", "Wizard"], "desc": "Portaal naar een andere plane (20 ft diameter). Kan specifiek creature oproepen (CHA save of door portaal getrokken)."}, {"name": "Imprisonment", "level": 9, "school": "Abjuration", "castTime": "1 minute", "range": "30 ft", "duration": "Until dispelled", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Warlock", "Wizard"], "desc": "WIS save of gevangen (kies methode: Burial, Chaining, Hedged Prison, Minimus Containment, Slumber). Specific Dispel vereist."}, {"name": "Mass Heal", "level": 9, "school": "Abjuration", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Cleric"], "desc": "Verdeel tot 700 HP onder alle creatures in range. Elimineer ook blinded/deafened/diseased/poisoned."}, {"name": "Meteor Swarm", "level": 9, "school": "Evocation", "castTime": "1 action", "range": "1 mile", "duration": "Instantaneous", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "4 meteoren (40-ft-straal elk): DEX save of 20d6 fire + 20d6 bludgeoning (halve bij succes)."}, {"name": "Power Word Kill", "level": 9, "school": "Enchantment", "castTime": "1 action", "range": "60 ft", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Bard", "Sorcerer", "Warlock", "Wizard"], "desc": "1 creature ≤100 HP: direct dead. Meer HP: stunned tot einde volgende beurt."}, {"name": "Prismatic Wall", "level": 9, "school": "Abjuration", "castTime": "1 action", "range": "60 ft", "duration": "10 minutes", "compV": true, "compS": true, "compM": false, "concentration": false, "ritual": false, "classes": ["Wizard"], "desc": "Muur van 7 lagen (elk andere kleur, elk ander effect). Layering dezelfde als Prismatic Spray."}, {"name": "Shapechange", "level": 9, "school": "Transmutation", "castTime": "1 action", "range": "Self", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Druid", "Wizard"], "desc": "Verander in een creature (niet construct/undead) met CR ≤ jouw level. Behoud intelligentie en abilities."}, {"name": "Time Stop", "level": 9, "school": "Transmutation", "castTime": "1 action", "range": "Self", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "Neem 1d4+1 extra beurten. Stopt als een spell/effect een ander creature raakt."}, {"name": "True Polymorph", "level": 9, "school": "Transmutation", "castTime": "1 action", "range": "30 ft", "duration": "Concentration, 1 hour", "compV": true, "compS": true, "compM": true, "concentration": true, "ritual": false, "classes": ["Bard", "Warlock", "Wizard"], "desc": "WIS save of creature → creature/object; object → creature. Na volledige duur: permanent."}, {"name": "True Resurrection", "level": 9, "school": "Necromancy", "castTime": "1 hour", "range": "Touch", "duration": "Instantaneous", "compV": true, "compS": true, "compM": true, "concentration": false, "ritual": false, "classes": ["Cleric", "Druid"], "desc": "Breng dode terug (max 200 jaar dood). Herstelt volledig, geen penalty. Kan zelfs zonder lichaam (construct nieuw lichaam)."}, {"name": "Weird", "level": 9, "school": "Illusion", "castTime": "1 action", "range": "120 ft", "duration": "Concentration, 1 minute", "compV": true, "compS": true, "compM": false, "concentration": true, "ritual": false, "classes": ["Wizard"], "desc": "30-ft-straal: WIS save of frightened + 4d10 psychic per beurt (WIS save). Als sterft: direct dood."}, {"name": "Wish", "level": 9, "school": "Conjuration", "castTime": "1 action", "range": "Self", "duration": "Instantaneous", "compV": true, "compS": false, "compM": false, "concentration": false, "ritual": false, "classes": ["Sorcerer", "Wizard"], "desc": "De krachtigste sterfelijke spreuk. Kan elke andere spreuk dupliceren (zonder kosten/componenten) of iets anders wensen. Misbruik brengt risico's mee (33% kans nooit meer Wish te casten)."}];
const CLASSES_JSON = {"Barbarian": {"hitDie": "d12", "spellcasting": null, "savingThrows": ["STR", "CON"], "subclassLevel": 3, "subclasses": ["Path of the Berserker", "Path of the Wild Heart", "Path of the World Tree", "Path of the Zealot"]}, "Bard": {"hitDie": "d8", "spellcasting": {"type": "full", "ability": "CHA"}, "savingThrows": ["DEX", "CHA"], "subclassLevel": 3, "subclasses": ["College of Dance", "College of Glamour", "College of Lore", "College of Valor"]}, "Cleric": {"hitDie": "d8", "spellcasting": {"type": "full", "ability": "WIS"}, "savingThrows": ["WIS", "CHA"], "subclassLevel": 3, "subclasses": ["Life Domain", "Light Domain", "Trickery Domain", "War Domain"]}, "Druid": {"hitDie": "d8", "spellcasting": {"type": "full", "ability": "WIS"}, "savingThrows": ["INT", "WIS"], "subclassLevel": 2, "subclasses": ["Circle of the Land", "Circle of the Moon", "Circle of the Sea", "Circle of the Stars"]}, "Fighter": {"hitDie": "d10", "spellcasting": null, "savingThrows": ["STR", "CON"], "subclassLevel": 3, "subclasses": ["Battle Master", "Champion", "Eldritch Knight", "Psi Warrior"]}, "Monk": {"hitDie": "d8", "spellcasting": null, "savingThrows": ["STR", "DEX"], "subclassLevel": 3, "subclasses": ["Warrior of Mercy", "Warrior of Shadow", "Warrior of the Elements", "Warrior of the Open Hand"]}, "Paladin": {"hitDie": "d10", "spellcasting": {"type": "half", "ability": "CHA"}, "savingThrows": ["WIS", "CHA"], "subclassLevel": 3, "subclasses": ["Oath of Devotion", "Oath of Glory", "Oath of the Ancients", "Oath of Vengeance"]}, "Ranger": {"hitDie": "d10", "spellcasting": {"type": "half", "ability": "WIS"}, "savingThrows": ["STR", "DEX"], "subclassLevel": 3, "subclasses": ["Beast Master", "Fey Wanderer", "Gloom Stalker", "Hunter"]}, "Rogue": {"hitDie": "d8", "spellcasting": null, "savingThrows": ["DEX", "INT"], "subclassLevel": 3, "subclasses": ["Arcane Trickster", "Assassin", "Soulknife", "Thief"]}, "Sorcerer": {"hitDie": "d6", "spellcasting": {"type": "full", "ability": "CHA"}, "savingThrows": ["CON", "CHA"], "subclassLevel": 3, "subclasses": ["Aberrant Sorcery", "Clockwork Sorcery", "Draconic Sorcery", "Wild Magic Sorcery"]}, "Warlock": {"hitDie": "d8", "spellcasting": {"type": "pact", "ability": "CHA"}, "savingThrows": ["WIS", "CHA"], "subclassLevel": 3, "subclasses": ["Archfey Patron", "Celestial Patron", "Fiend Patron", "Great Old One Patron"]}, "Wizard": {"hitDie": "d6", "spellcasting": {"type": "full", "ability": "INT"}, "savingThrows": ["INT", "WIS"], "subclassLevel": 3, "subclasses": ["Abjurer", "Diviner", "Evoker", "Illusionist"]}};
const CONFIG_JSON = {"_comment": "Pas dit aan voor jullie specifieke campagne. Laat arrays leeg [] om alles te tonen.", "enabledClasses": [], "enabledSpellSchools": [], "enabledSpecies": [], "enabledBackgrounds": [], "optionalRules": {"feats": true, "multiclassing": false, "actionSurge": true}, "ui": {"language": "nl", "defaultTheme": "light", "showLevelUpWizard": true}};

// ════════════════════════════════════════════════════════════════════════════
//   WEAPON & ARMOR PROFICIENCIES — PHB 2024
// ════════════════════════════════════════════════════════════════════════════
const CLASS_PROFICIENCIES = {
  Barbarian: {
    weapons: 'Simple and Martial weapons',
    armor: 'Light and Medium armor and Shields'
  },
  Bard: {
    weapons: 'Simple weapons',
    armor: 'Light armor'
  },
  Cleric: {
    weapons: 'Simple weapons',
    armor: 'Light and Medium armor and Shields'
  },
  Druid: {
    weapons: 'Simple weapons',
    armor: 'Light and Medium armor and Shields (no metal)'
  },
  Fighter: {
    weapons: 'Simple and Martial weapons',
    armor: 'Light, Medium, and Heavy armor and Shields'
  },
  Monk: {
    weapons: 'Simple weapons and Martial weapons with Light property',
    armor: 'None'
  },
  Paladin: {
    weapons: 'Simple and Martial weapons',
    armor: 'Light, Medium, and Heavy armor and Shields'
  },
  Ranger: {
    weapons: 'Simple and Martial weapons',
    armor: 'Light and Medium armor and Shields'
  },
  Rogue: {
    weapons: 'Simple weapons and Martial weapons with Finesse or Light property',
    armor: 'Light armor'
  },
  Sorcerer: {
    weapons: 'Simple weapons',
    armor: 'None'
  },
  Warlock: {
    weapons: 'Simple weapons',
    armor: 'Light armor'
  },
  Wizard: {
    weapons: 'Simple weapons',
    armor: 'None'
  }
};

// ════════════════════════════════════════════════════════════════════════════
//   TOOL PROFICIENCIES — PHB 2024
//   Fase 1: vaste tool proficiencies per klasse
//   Fase 2 (toekomstig): keuze-dropdowns voor Bard (3 instruments), Monk (1 tool/instrument)
// ════════════════════════════════════════════════════════════════════════════
const CLASS_TOOL_PROFICIENCIES = {
  Barbarian: { fixed: [], choice: null },
  Bard: { fixed: [], choice: { count: 3, options: 'musical_instruments', label: 'Muziekinstrumenten' } },
  Cleric: { fixed: [], choice: null },
  Druid: { fixed: ['Herbalism Kit'], choice: null },
  Fighter: { fixed: [], choice: null },
  Monk: { fixed: [], choice: { count: 1, options: 'artisan_or_musical', label: "Artisan's Tool of Muziekinstrument" } },
  Paladin: { fixed: [], choice: null },
  Ranger: { fixed: [], choice: null },
  Rogue: { fixed: ["Thieves' Tools"], choice: null },
  Sorcerer: { fixed: [], choice: null },
  Warlock: { fixed: [], choice: null },
  Wizard: { fixed: [], choice: null }
};

// ════════════════════════════════════════════════════════════════════════════
//   BACKGROUND TOOL PROFICIENCIES — PHB 2024
//   fixed: direct toevoegen aan state.backgroundTools
//   choice: keuzescherm in wizard (vergelijkbaar met klasse-tool-stap)
// ════════════════════════════════════════════════════════════════════════════
const BACKGROUND_TOOL_PROFICIENCIES = {
  Acolyte:     { fixed: ['Calligrapher\'s Supplies'], choice: null },
  Artisan:     { fixed: [], choice: { count: 1, options: 'artisan_tools', label: "Artisan's Tools" } },
  Charlatan:   { fixed: ['Forgery Kit'], choice: null },
  Criminal:    { fixed: ['Thieves\' Tools'], choice: null },
  Entertainer: { fixed: [], choice: { count: 1, options: 'musical_instruments', label: 'Muziekinstrument' } },
  Farmer:      { fixed: ['Carpenter\'s Tools'], choice: null },
  Guard:       { fixed: [], choice: { count: 1, options: 'gaming_sets', label: 'Gaming Set' } },
  Guide:       { fixed: ['Cartographer\'s Tools'], choice: null },
  Hermit:      { fixed: ['Herbalism Kit'], choice: null },
  Merchant:    { fixed: ['Navigator\'s Tools'], choice: null },
  Noble:       { fixed: [], choice: { count: 1, options: 'gaming_sets', label: 'Gaming Set' } },
  Sage:        { fixed: ['Calligrapher\'s Supplies'], choice: null },
  Sailor:      { fixed: ['Navigator\'s Tools'], choice: null },
  Scribe:      { fixed: ['Calligrapher\'s Supplies'], choice: null },
  Soldier:     { fixed: [], choice: { count: 1, options: 'gaming_sets', label: 'Gaming Set' } },
  Wayfarer:    { fixed: ['Thieves\' Tools'], choice: null }
};

// ════════════════════════════════════════════════════════════════════════════
//   BACKGROUND STARTING EQUIPMENT — PHB 2024
//   Optie A = specifiek pakket, Optie B = altijd 50 GP
// ════════════════════════════════════════════════════════════════════════════
const BACKGROUND_EQUIPMENT_2024 = {
  Acolyte: {
    options: [
      { label: 'A', gold: 8, items: ["Book (prayers)", "Holy Symbol", "Parchment (10 sheets)", "Robe"], toolGear: ["Calligrapher's Supplies"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Artisan: {
    options: [
      { label: 'A', gold: 32, items: ["Pouch", "Pouch", "Traveler's Clothes"], toolGear: [], toolGearFromChoice: true },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Charlatan: {
    options: [
      { label: 'A', gold: 15, items: ["Costume", "Fine Clothes"], toolGear: ["Forgery Kit"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Criminal: {
    options: [
      { label: 'A', gold: 16, weapons: [{name:'Dagger',damage:'1d4 P'},{name:'Dagger',damage:'1d4 P'}], items: ["Crowbar", "Pouch", "Pouch", "Traveler's Clothes"], toolGear: ["Thieves' Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Entertainer: {
    options: [
      { label: 'A', gold: 11, items: ["Costume", "Costume", "Mirror", "Perfume", "Traveler's Clothes"], toolGear: [], toolGearFromChoice: true },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Farmer: {
    options: [
      { label: 'A', gold: 30, weapons: [{name:'Sickle',damage:'1d4 S'}], items: ["Healer's Kit", "Iron Pot", "Shovel", "Traveler's Clothes"], toolGear: ["Carpenter's Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Guard: {
    options: [
      { label: 'A', gold: 12, weapons: [{name:'Spear',damage:'1d6 P'},{name:'Light Crossbow',damage:'1d8 P'}], ammo:[{name:'Crossbow Bolts',qty:20}], items: ["Hooded Lantern", "Manacles", "Quiver", "Traveler's Clothes"], toolGear: [], toolGearFromChoice: true },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Guide: {
    options: [
      { label: 'A', gold: 3, weapons: [{name:'Shortbow',damage:'1d6 P'}], ammo:[{name:'Arrows',qty:20}], items: ["Bedroll", "Quiver", "Tent", "Traveler's Clothes"], toolGear: ["Cartographer's Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Hermit: {
    options: [
      { label: 'A', gold: 16, weapons: [{name:'Quarterstaff',damage:'1d6 B'}], items: ["Bedroll", "Book (philosophy)", "Lamp", "Oil (3 flasks)", "Traveler's Clothes"], toolGear: ["Herbalism Kit"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Merchant: {
    options: [
      { label: 'A', gold: 22, items: ["Pouch", "Pouch", "Traveler's Clothes"], toolGear: ["Navigator's Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Noble: {
    options: [
      { label: 'A', gold: 29, items: ["Fine Clothes", "Perfume"], toolGear: [], toolGearFromChoice: true },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Sage: {
    options: [
      { label: 'A', gold: 8, weapons: [{name:'Quarterstaff',damage:'1d6 B'}], items: ["Book (history)", "Parchment (8 sheets)", "Robe"], toolGear: ["Calligrapher's Supplies"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Sailor: {
    options: [
      { label: 'A', gold: 20, weapons: [{name:'Dagger',damage:'1d4 P'}], items: ["Rope", "Traveler's Clothes"], toolGear: ["Navigator's Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Scribe: {
    options: [
      { label: 'A', gold: 23, items: ["Fine Clothes", "Lamp", "Oil (3 flasks)", "Parchment (12 sheets)"], toolGear: ["Calligrapher's Supplies"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Soldier: {
    options: [
      { label: 'A', gold: 14, weapons: [{name:'Spear',damage:'1d6 P'},{name:'Shortbow',damage:'1d6 P'}], ammo:[{name:'Arrows',qty:20}], items: ["Healer's Kit", "Quiver", "Traveler's Clothes"], toolGear: [], toolGearFromChoice: true },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  },
  Wayfarer: {
    options: [
      { label: 'A', gold: 16, weapons: [{name:'Dagger',damage:'1d4 P'},{name:'Dagger',damage:'1d4 P'}], items: ["Gaming Set", "Bedroll", "Pouch", "Pouch", "Traveler's Clothes"], toolGear: ["Thieves' Tools"] },
      { label: 'B', goldOnly: true, gold: 50 }
    ]
  }
};

// Volledige lijst van tools (PHB 2024 Chapter 6)
const TOOLS_DATA = {
  artisan_tools: [
    "Alchemist's Supplies", "Brewer's Supplies", "Calligrapher's Supplies",
    "Carpenter's Tools", "Cartographer's Tools", "Cobbler's Tools",
    "Cook's Utensils", "Glassblower's Tools", "Jeweler's Tools",
    "Leatherworker's Tools", "Mason's Tools", "Painter's Supplies",
    "Potter's Tools", "Smith's Tools", "Tinker's Tools",
    "Weaver's Tools", "Woodcarver's Tools"
  ],
  gaming_sets: [
    "Dice Set", "Dragonchess Set", "Playing Card Set", "Three-Dragon Ante Set"
  ],
  musical_instruments: [
    "Bagpipes", "Drum", "Dulcimer", "Flute", "Horn", "Lute",
    "Lyre", "Pan Flute", "Shawm", "Viol"
  ],
  other_tools: [
    "Disguise Kit", "Forgery Kit", "Herbalism Kit", "Navigator's Tools",
    "Poisoner's Kit", "Thieves' Tools"
  ]
};

// ════════════════════════════════════════════════════════════════════════════
//   STARTING EQUIPMENT — PHB 2024
//   Elke klasse heeft Optie A (specifieke items) of Optie B (gold om zelf te kopen)
//   Fighter heeft 3 opties (A/B/C)
// ════════════════════════════════════════════════════════════════════════════
const CLASS_STARTING_EQUIPMENT = {
  Barbarian: {
    options: [
      {
        label: 'A', description: 'Wapens & uitrusting',
        gold: 15,
        weapons: [
          { name: 'Greataxe', damage: '1d12', type: 'Slashing', range: 'Melee', notes: 'Heavy, Two-Handed' },
          { name: 'Handaxe', damage: '1d6', type: 'Slashing', range: 'Melee/20/60', notes: 'Light, Thrown' },
          { name: 'Handaxe', damage: '1d6', type: 'Slashing', range: 'Melee/20/60', notes: 'Light, Thrown' },
          { name: 'Handaxe', damage: '1d6', type: 'Slashing', range: 'Melee/20/60', notes: 'Light, Thrown' },
          { name: 'Handaxe', damage: '1d6', type: 'Slashing', range: 'Melee/20/60', notes: 'Light, Thrown' }
        ],
        armor: null,
        items: ["Explorer's Pack"]
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 75, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Bard: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 19,
        weapons: [
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: 'Leather',
        items: ["Entertainer's Pack"],
        choiceItems: [{ label: 'Musical Instrument', options: ['Lute', 'Flute', 'Drum', 'Lyre', 'Viol', 'Horn', 'Bagpipes', 'Dulcimer', 'Pan Flute', 'Shawm'], pick: 1 }]
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 90, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Cleric: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 7,
        weapons: [
          { name: 'Mace', damage: '1d6', type: 'Bludgeoning', range: 'Melee', notes: '' }
        ],
        armor: 'Chain Shirt',
        shield: true,
        items: ["Priest's Pack", 'Holy Symbol']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 110, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Druid: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 9,
        weapons: [
          { name: 'Quarterstaff', damage: '1d6', type: 'Bludgeoning', range: 'Melee', notes: 'Versatile (1d8), Druidic Focus' },
          { name: 'Sickle', damage: '1d4', type: 'Slashing', range: 'Melee', notes: 'Light' }
        ],
        armor: 'Leather',
        shield: true,
        items: ["Explorer's Pack", 'Herbalism Kit']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 50, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Fighter: {
    options: [
      {
        label: 'A', description: 'Zwaar armor & melee wapens',
        gold: 4,
        weapons: [
          { name: 'Greatsword', damage: '2d6', type: 'Slashing', range: 'Melee', notes: 'Heavy, Two-Handed' },
          { name: 'Flail', damage: '1d8', type: 'Bludgeoning', range: 'Melee', notes: '' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' }
        ],
        armor: 'Chain Mail',
        items: ["Dungeoneer's Pack"]
      },
      {
        label: 'B', description: 'Licht armor & ranged wapens',
        gold: 11,
        weapons: [
          { name: 'Scimitar', damage: '1d6', type: 'Slashing', range: 'Melee', notes: 'Finesse, Light' },
          { name: 'Shortsword', damage: '1d6', type: 'Piercing', range: 'Melee', notes: 'Finesse, Light' },
          { name: 'Longbow', damage: '1d8', type: 'Piercing', range: '150/600', notes: 'Ammunition, Heavy, Two-Handed' }
        ],
        armor: 'Studded Leather',
        items: ["Dungeoneer's Pack"],
        ammo: [{ name: 'Arrow', qty: 20 }],
        gear: ['Quiver']
      },
      {
        label: 'C', description: 'Goud om zelf uit te rusten',
        gold: 155, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Monk: {
    options: [
      {
        label: 'A', description: 'Wapens & uitrusting',
        gold: 11,
        weapons: [
          { name: 'Spear', damage: '1d6', type: 'Piercing', range: 'Melee/20/60', notes: 'Thrown, Versatile (1d8)' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: null,
        items: ["Explorer's Pack"],
        choiceItems: [{ label: "Artisan's Tools of Muziekinstrument", options: ["Alchemist's Supplies", "Brewer's Supplies", "Calligrapher's Supplies", "Carpenter's Tools", "Cartographer's Tools", "Cook's Utensils", "Glassblower's Tools", "Jeweler's Tools", "Leatherworker's Tools", "Mason's Tools", "Potter's Tools", "Smith's Tools", "Tinker's Tools", "Weaver's Tools", "Woodcarver's Tools", 'Bagpipes', 'Drum', 'Dulcimer', 'Flute', 'Horn', 'Lute', 'Lyre', 'Pan Flute', 'Shawm', 'Viol'], pick: 1 }]
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 50, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Paladin: {
    options: [
      {
        label: 'A', description: 'Zwaar armor, wapens & uitrusting',
        gold: 9,
        weapons: [
          { name: 'Longsword', damage: '1d8', type: 'Slashing', range: 'Melee', notes: 'Versatile (1d10)' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' },
          { name: 'Javelin', damage: '1d6', type: 'Piercing', range: 'Melee/30/120', notes: 'Thrown' }
        ],
        armor: 'Chain Mail',
        shield: true,
        items: ["Priest's Pack", 'Holy Symbol']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 150, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Ranger: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 7,
        weapons: [
          { name: 'Scimitar', damage: '1d6', type: 'Slashing', range: 'Melee', notes: 'Finesse, Light' },
          { name: 'Shortsword', damage: '1d6', type: 'Piercing', range: 'Melee', notes: 'Finesse, Light' },
          { name: 'Longbow', damage: '1d8', type: 'Piercing', range: '150/600', notes: 'Ammunition, Heavy, Two-Handed' }
        ],
        armor: 'Studded Leather',
        items: ["Explorer's Pack", 'Druidic Focus (Mistletoe)'],
        ammo: [{ name: 'Arrow', qty: 20 }],
        gear: ['Quiver']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 150, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Rogue: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 8,
        weapons: [
          { name: 'Shortsword', damage: '1d6', type: 'Piercing', range: 'Melee', notes: 'Finesse, Light' },
          { name: 'Shortbow', damage: '1d6', type: 'Piercing', range: '80/320', notes: 'Ammunition, Two-Handed' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: 'Leather',
        items: ["Burglar's Pack", "Thieves' Tools"],
        ammo: [{ name: 'Arrow', qty: 20 }],
        gear: ['Quiver']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 100, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Sorcerer: {
    options: [
      {
        label: 'A', description: 'Wapens & uitrusting',
        gold: 28,
        weapons: [
          { name: 'Spear', damage: '1d6', type: 'Piercing', range: 'Melee/20/60', notes: 'Thrown, Versatile (1d8)' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: null,
        items: ["Dungeoneer's Pack", 'Arcane Focus (Crystal)']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 50, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Warlock: {
    options: [
      {
        label: 'A', description: 'Armor, wapens & uitrusting',
        gold: 15,
        weapons: [
          { name: 'Sickle', damage: '1d4', type: 'Slashing', range: 'Melee', notes: 'Light' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: 'Leather',
        items: ["Scholar's Pack", 'Arcane Focus (Orb)', 'Book (Occult Lore)']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 100, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  },
  Wizard: {
    options: [
      {
        label: 'A', description: 'Wapens & uitrusting',
        gold: 5,
        weapons: [
          { name: 'Quarterstaff', damage: '1d6', type: 'Bludgeoning', range: 'Melee', notes: 'Versatile (1d8), Arcane Focus' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' },
          { name: 'Dagger', damage: '1d4', type: 'Piercing', range: 'Melee/20/60', notes: 'Finesse, Light, Thrown' }
        ],
        armor: null,
        items: ["Scholar's Pack", 'Spellbook', 'Robe']
      },
      {
        label: 'B', description: 'Goud om zelf uit te rusten',
        gold: 55, goldOnly: true,
        weapons: [], armor: null, items: []
      }
    ]
  }
};

// Pack inhoud — voor automatisch invullen van inventory
const PACK_CONTENTS = {
  "Explorer's Pack": [
    'Backpack', 'Bedroll', 'Mess Kit', 'Tinderbox', 'Torch (10x)', 'Rations (10 days)',
    'Waterskin', "Hempen Rope (50 ft)"
  ],
  "Priest's Pack": [
    'Backpack', 'Blanket', 'Candle (10x)', 'Tinderbox', 'Alms Box', 'Incense (2 blocks)',
    'Censer', 'Vestments', 'Rations (2 days)', 'Waterskin'
  ],
  "Scholar's Pack": [
    'Backpack', 'Book of Lore', 'Ink Bottle', 'Ink Pen', 'Parchment (10 sheets)',
    'Little Bag of Sand', 'Small Knife'
  ],
  "Dungeoneer's Pack": [
    'Backpack', 'Crowbar', 'Hammer', 'Piton (10x)', 'Torch (10x)', 'Tinderbox',
    'Rations (10 days)', 'Waterskin', "Hempen Rope (50 ft)"
  ],
  "Entertainer's Pack": [
    'Backpack', 'Bedroll', 'Costume (2x)', 'Candle (5x)', 'Rations (5 days)',
    'Waterskin', 'Disguise Kit'
  ],
  "Burglar's Pack": [
    'Backpack', 'Ball Bearings (1000x)', 'String (10 ft)', 'Bell', 'Candle (5x)',
    'Crowbar', 'Hammer', 'Piton (10x)', 'Hooded Lantern', 'Oil Flask (2x)',
    'Rations (5 days)', 'Tinderbox', 'Waterskin', "Hempen Rope (50 ft)"
  ]
};

// ════════════════════════════════════════════════════════════════════════════
//   WEAPON MASTERY — PHB 2024
//   Vaste mastery per wapen, onafhankelijk van klasse
// ════════════════════════════════════════════════════════════════════════════
const WEAPON_MASTERY = {
  // Simple Melee
  'Club':         'Slow',
  'Dagger':       'Nick',
  'Greatclub':    'Push',
  'Handaxe':      'Vex',
  'Javelin':      'Slow',
  'Light Hammer': 'Nick',
  'Mace':         'Sap',
  'Quarterstaff': 'Topple',
  'Sickle':       'Nick',
  'Spear':        'Sap',
  // Simple Ranged
  'Dart':           'Vex',
  'Light Crossbow': 'Slow',
  'Shortbow':       'Vex',
  'Sling':          'Slow',
  // Martial Melee
  'Battleaxe':   'Topple',
  'Flail':       'Sap',
  'Glaive':      'Graze',
  'Greataxe':    'Cleave',
  'Greatsword':  'Graze',
  'Halberd':     'Cleave',
  'Lance':       'Topple',
  'Longsword':   'Sap',
  'Maul':        'Topple',
  'Morningstar': 'Sap',
  'Pike':        'Push',
  'Rapier':      'Vex',
  'Scimitar':    'Nick',
  'Shortsword':  'Vex',
  'Trident':     'Topple',
  'Warhammer':   'Push',
  'War Pick':    'Sap',
  'Whip':        'Slow',
  // Martial Ranged
  'Blowgun':        'Vex',
  'Hand Crossbow':  'Vex',
  'Heavy Crossbow': 'Push',
  'Longbow':        'Slow',
  'Musket':         'Slow',
  'Pistol':         'Vex',
};

// ════════════════════════════════════════════════════════════════════════════
//   THROWN WEAPONS — PHB 2024
//   Wapens met de Thrown property die als ammo-teller werken
// ════════════════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════════════════
//   TOOL ROLL DATA — PHB 2024 Chapter 6
//   ability: welke ability score gebruikt wordt voor de check
//   utilize: lijst van Utilize-acties met naam en DC
// ════════════════════════════════════════════════════════════════════════════
const TOOL_ROLL_DATA = {
  // Artisan's Tools
  "Alchemist's Supplies":      { ability: 'INT', utilize: [{ action: 'Identify substance', dc: 15 }, { action: 'Start a fire', dc: 15 }], craft: ['Acid', "Alchemist's Fire", 'Component Pouch', 'Oil', 'Paper', 'Perfume'] },
  "Brewer's Supplies":         { ability: 'INT', utilize: [{ action: 'Detect poisoned drink', dc: 15 }, { action: 'Identify alcohol', dc: 10 }], craft: ['Antitoxin'] },
  "Calligrapher's Supplies":   { ability: 'DEX', utilize: [{ action: 'Write forgery-proof text', dc: 15 }], craft: ['Ink', 'Spell Scroll'] },
  "Carpenter's Tools":         { ability: 'STR', utilize: [{ action: 'Seal or pry open door/container', dc: 20 }], craft: ['Club', 'Greatclub', 'Quarterstaff', 'Barrel', 'Chest', 'Ladder', 'Pole', 'Portable Ram', 'Torch'] },
  "Cartographer's Tools":      { ability: 'WIS', utilize: [{ action: 'Draft a map of small area', dc: 15 }], craft: ['Map'] },
  "Cobbler's Tools":           { ability: 'DEX', utilize: [{ action: 'Modify footwear (ADV on next Acrobatics)', dc: 10 }], craft: ["Climber's Kit"] },
  "Cook's Utensils":           { ability: 'WIS', utilize: [{ action: 'Improve food flavor', dc: 10 }, { action: 'Detect spoiled/poisoned food', dc: 15 }], craft: ['Rations'] },
  "Glassblower's Tools":       { ability: 'INT', utilize: [{ action: 'Discern what glass object held recently', dc: 15 }], craft: ['Glass Bottle', 'Magnifying Glass', 'Spyglass', 'Vial'] },
  "Jeweler's Tools":           { ability: 'INT', utilize: [{ action: "Discern gem's value", dc: 15 }], craft: ['Arcane Focus', 'Holy Symbol'] },
  "Leatherworker's Tools":     { ability: 'DEX', utilize: [{ action: 'Add design to leather item', dc: 10 }], craft: ['Sling', 'Whip', 'Hide Armor', 'Leather Armor', 'Studded Leather', 'Backpack', 'Quiver', 'Waterskin'] },
  "Mason's Tools":             { ability: 'STR', utilize: [{ action: 'Chisel symbol or hole in stone', dc: 10 }], craft: ['Block and Tackle'] },
  "Painter's Supplies":        { ability: 'WIS', utilize: [{ action: 'Paint recognizable image', dc: 10 }], craft: ['Druidic Focus', 'Holy Symbol'] },
  "Potter's Tools":            { ability: 'INT', utilize: [{ action: 'Discern what ceramic object held recently', dc: 15 }], craft: ['Jug', 'Lamp'] },
  "Smith's Tools":             { ability: 'STR', utilize: [{ action: 'Pry open door or container', dc: 20 }], craft: ['Melee weapons', 'Medium & Heavy armor', 'Chain', 'Crowbar', 'Grappling Hook', 'Iron Pot', 'Iron Spikes'] },
  "Tinker's Tools":            { ability: 'DEX', utilize: [{ action: 'Assemble Tiny item from scrap (falls apart in 1 min)', dc: 20 }], craft: ['Musket', 'Pistol', 'Bell', 'Lock', 'Manacles', 'Mirror', 'Shovel', 'Tinderbox'] },
  "Weaver's Tools":            { ability: 'DEX', utilize: [{ action: 'Mend tear in clothing', dc: 10 }, { action: 'Sew a Tiny design', dc: 10 }], craft: ['Padded Armor', 'Basket', 'Bedroll', 'Blanket', 'Net', 'Robe', 'Rope', 'Tent', "Traveler's Clothes"] },
  "Woodcarver's Tools":        { ability: 'DEX', utilize: [{ action: 'Carve a pattern in wood', dc: 10 }], craft: ['Club', 'Quarterstaff', 'Ranged weapons', 'Arcane Focus', 'Arrows', 'Bolts', 'Druidic Focus', 'Ink Pen'] },
  // Gaming Sets
  "Dice Set":                  { ability: 'WIS', utilize: [{ action: 'Discern if someone is cheating', dc: 10 }, { action: 'Win the game', dc: 20 }] },
  "Dragonchess Set":           { ability: 'WIS', utilize: [{ action: 'Discern if someone is cheating', dc: 10 }, { action: 'Win the game', dc: 20 }] },
  "Playing Card Set":          { ability: 'WIS', utilize: [{ action: 'Discern if someone is cheating', dc: 10 }, { action: 'Win the game', dc: 20 }] },
  "Three-Dragon Ante Set":     { ability: 'WIS', utilize: [{ action: 'Discern if someone is cheating', dc: 10 }, { action: 'Win the game', dc: 20 }] },
  // Musical Instruments
  "Bagpipes":   { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Drum":       { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Dulcimer":   { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Flute":      { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Horn":       { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Lute":       { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Lyre":       { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Pan Flute":  { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Shawm":      { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  "Viol":       { ability: 'CHA', utilize: [{ action: 'Play a known tune', dc: 10 }, { action: 'Improvise a song', dc: 15 }] },
  // Other Tools
  "Disguise Kit":       { ability: 'CHA', utilize: [{ action: 'Apply makeup', dc: 10 }] },
  "Forgery Kit":        { ability: 'DEX', utilize: [{ action: 'Mimic handwriting (≤10 words)', dc: 15 }, { action: 'Duplicate a wax seal', dc: 20 }] },
  "Herbalism Kit":      { ability: 'INT', utilize: [{ action: 'Identify a plant', dc: 10 }] },
  "Navigator's Tools":  { ability: 'WIS', utilize: [{ action: 'Plot a course', dc: 10 }, { action: 'Determine position by stargazing', dc: 15 }] },
  "Poisoner's Kit":     { ability: 'INT', utilize: [{ action: 'Detect a poisoned object', dc: 10 }] },
  "Thieves' Tools":     { ability: 'DEX', utilize: [{ action: 'Pick a lock', dc: 15 }, { action: 'Disarm a trap', dc: 15 }] },
};

const THROWN_WEAPONS = new Set([
  'Dagger', 'Handaxe', 'Javelin', 'Light Hammer', 'Spear',
  'Dart', 'Trident', 'Net'
]);

// ════════════════════════════════════════════════════════════════════════════
//   PHB 2024 ITEMS DATABASE — voor Inventory zoekbalk
//   Wapens en armor zijn bewust weggelaten: die worden bijgehouden in de
//   Combat tab (wapentabel) en Stats tab (armor dropdown).
//
//   Formaat: { name, category, weight, cost, notes, desc? }
//   weight in lb, cost in gp (0.1 = 1 sp, 0.01 = 1 cp)
//   desc = optionele uitklapbare beschrijving (gebruik, duur, werking)
// ════════════════════════════════════════════════════════════════════════════
const ITEMS_DATABASE = [
  // ── AMMUNITION ───────────────────────────────────────────────────────────
  { name:'Arrows (20)',            category:'Ammunition', weight:1,   cost:1,     notes:'Voor Shortbow / Longbow' },
  { name:'Bolts (20)',             category:'Ammunition', weight:1.5, cost:1,     notes:'Voor Light/Heavy/Hand Crossbow' },
  { name:'Bullets, Firearm (10)', category:'Ammunition', weight:2,   cost:3,     notes:'Voor Pistol / Musket' },
  { name:'Bullets, Sling (20)',   category:'Ammunition', weight:1.5, cost:0.04,  notes:'Voor Sling' },
  { name:'Needles (50)',          category:'Ammunition', weight:1,   cost:1,     notes:'Voor Blowgun' },

  // ── LICHT & VUUR ─────────────────────────────────────────────────────────
  { name:'Candle',            category:'Licht & Vuur', weight:0,   cost:0.01, notes:'5 ft bright / 5 ft dim',
    desc:'Brandt 1 uur. Geeft bright light in een straal van 5 ft en dim light nog 5 ft verder. Wordt geblazen door wind.' },
  { name:'Torch',             category:'Licht & Vuur', weight:1,   cost:0.01, notes:'20 ft bright / 20 ft dim · 1 uur',
    desc:'Brandt 1 uur. Geeft bright light in 20 ft en dim light in nog 20 ft. Als improvised weapon: 1 fire damage bij een raak. Uitgegooide torch gaat direct uit.' },
  { name:'Lamp',              category:'Licht & Vuur', weight:1,   cost:0.5,  notes:'15 ft bright / 30 ft dim · 6 uur/flask',
    desc:'Brandt 6 uur op 1 flask oil. Geeft bright light in 15 ft en dim light in nog 30 ft. Gedekte vlam; beschermd tegen wind.' },
  { name:'Lantern, Hooded',   category:'Licht & Vuur', weight:2,   cost:5,    notes:'30 ft bright / 60 ft dim · 6 uur/flask',
    desc:'Brandt 6 uur op 1 flask oil. Geeft bright light in 30 ft en dim light in nog 60 ft. Kap dichtdoen: vermindert licht tot dim light in 5 ft (1 action). Kan dicht blijven.' },
  { name:'Lantern, Bullseye', category:'Licht & Vuur', weight:2,   cost:10,   notes:'60 ft cone bright / 120 ft dim · 6 uur/flask',
    desc:'Brandt 6 uur op 1 flask oil. Geeft bright light in een 60 ft kegel en dim light nog 60 ft verder. Schijnt alleen naar voren.' },
  { name:'Oil Flask',         category:'Licht & Vuur', weight:1,   cost:0.1,  notes:'Brandstof voor lamp/lantaarn · of als wapen',
    desc:'1 flask = 6 uur brandstof voor lamp of lantaarn. Als aanvalswapen (splash): DC 10 DEX of het gebied brandt 2 ronden (5 fire damage/ronde, DC 10 DEX om te blussen). Moet met vuur aangestoken worden.' },
  { name:'Tinderbox',         category:'Licht & Vuur', weight:1,   cost:0.5,  notes:'Vuur aansteken: 1 action (of 1 minuut zonder vrije hand)',
    desc:'Staal, vuursteen en tonder om een kleine vlam te maken. Aansteken kost 1 action als je vrije handen hebt, anders 1 minuut. Nodig om fakkels, kaarsen en lampen aan te steken.' },

  // ── VOEDSEL & WATER ──────────────────────────────────────────────────────
  { name:'Rations (1 day)',   category:'Voedsel & Water', weight:2,  cost:0.5,  notes:'1 dag voedsel voor 1 persoon',
    desc:'Gedroogd voedsel en hardtack. 1 portie = 1 dag eten voor 1 persoon. Bij gebrek aan voedsel of water: Exhaustion regels (PHB p. 185).' },
  { name:'Waterskin',        category:'Voedsel & Water', weight:5,  cost:0.2,  notes:'Houdt 4 pints · leeg: 0.5 lb',
    desc:'Houdt 4 pints (ca. 2 liter) water. Een persoon heeft 1 pint per dag nodig (meer bij heet weer of inspanning). Bij uitdroging: Exhaustion regels van toepassing.' },
  { name:'Flask or Tankard', category:'Voedsel & Water', weight:1,  cost:0.02, notes:'Houdt 1 pint vloeistof',
    desc:'Glazen of metalen fles. Houdt 1 pint. Geschikt voor water, alcohol of vloeistoffen uit de wereld.' },
  { name:'Jug or Pitcher',   category:'Voedsel & Water', weight:4,  cost:0.02, notes:'Houdt 1 gallon vloeistof' },

  // ── MEDISCH & CONSUMABLES ────────────────────────────────────────────────
  { name:'Potion of Healing',   category:'Medisch & Consumables', weight:0.5, cost:50,  notes:'Healt 2d4+2 HP · Bonus Action',
    desc:'Drink als Bonus Action om 2d4+2 HP te herstellen. Iemand anders een drankje geven kost 1 Action. Werkt direct; geen concentratie nodig.' },
  { name:'Healer\'s Kit',        category:'Medisch & Consumables', weight:3,   cost:5,   notes:'10 uses · stabiliseert zonder check',
    desc:'10 uses. Gebruik als Action om een stervend creature te stabiliseren (geen Geneeskunde-check nodig). Stabiliseren via kit kost geen DC. Kan ook bij een bewust persoon gebruikt worden maar geeft geen HP terug tenzij je de Healer feat hebt.' },
  { name:'Antitoxin (vial)',     category:'Medisch & Consumables', weight:0,   cost:50,  notes:'Advantage op Constitution saves vs. poison · 1 uur',
    desc:'Drink om 1 uur lang Advantage te krijgen op Constitution saving throws tegen poison. Heeft geen effect op het Poisoned condition dat je al hebt.' },
  { name:'Acid (vial)',          category:'Medisch & Consumables', weight:1,   cost:25,  notes:'Splash: 2d6 acid damage · ranged attack',
    desc:'Gooi als ranged attack (improvised weapon). Bij raak: 2d6 acid damage. Missen tegen een object vlakbij: 1d6 damage. Heeft permanent effect op sommige materialen (steen, metaal).' },
  { name:'Alchemist\'s Fire',    category:'Medisch & Consumables', weight:1,   cost:50,  notes:'1d4 fire/beurt · DC 10 DEX om te blussen',
    desc:'Kleefvloeistof die bij luchtcontact brandt. Ranged attack (20 ft). Bij raak: 1d4 fire damage per beurt aan het begin van elke beurt. DC 10 DEX (action) om uit te doven. Onbeperkt in duur totdat geblust.' },
  { name:'Poison, Basic (vial)', category:'Medisch & Consumables', weight:0,   cost:100, notes:'Op wapen smeren · 1 hit · DC 10 CON save',
    desc:'Smer als Bonus Action op een wapen of max 3 pijlen. Volgende hit: target moet DC 10 CON save maken of 1d4 poison damage + Poisoned voor 1 uur. Vergif verliest werking na 1 minuut op het wapen.' },
  { name:'Holy Water (flask)',   category:'Medisch & Consumables', weight:1,   cost:25,  notes:'2d6 radiant vs. undead/fiends · splash',
    desc:'Gooi als ranged attack. Bij raak op undead of fiend: 2d6 radiant damage. Heeft geen effect op andere wezens. Wordt gewijd door een Cleric of Paladin (10 gp materiaalcomponent).' },

  // ── TOUW & KLIMMEN ───────────────────────────────────────────────────────
  { name:'Rope, Hempen (50 ft)', category:'Touw & Klimmen', weight:10, cost:1,   notes:'2 HP per inch · DC 17 STR om te breken',
    desc:'50 voet touw. Kan een karakter vastzetten (Escape DC = jouw STR of Acrobatics check DC). Een vastgebonden creature is Restrained. Touw heeft 2 HP per inch dikte en wordt verbroken bij DC 17 STR. Niet geschikt voor klimmen zonder Advantage.' },
  { name:'Rope, Silk (50 ft)',   category:'Touw & Klimmen', weight:5,  cost:10,  notes:'Advantage op Climb · DC 17 STR',
    desc:'Steviger en gladder dan henneptouw. Geeft Advantage op Athletics checks bij het klimmen. 2 HP per inch, DC 17 STR om te breken. Licht genoeg voor gebruik als vangkoord.' },
  { name:'Grappling Hook',      category:'Touw & Klimmen', weight:4,  cost:2,   notes:'Bevestig touw aan richel of rand',
    desc:'Gooi naar een richel of rand (DC 13 Athletics of improvised ranged). Eenmaal bevestigd kun je het touw bekijken als een vaste lijn voor klimmen. Heeft touw nodig.' },
  { name:'Block and Tackle',    category:'Touw & Klimmen', weight:5,  cost:1,   notes:'Hijst 4× normaal gewicht',
    desc:'Combinatie van katrolblokken en touw. Stelt je in staat gewichten te verplaatsen die 4× jouw normale draagcapaciteit zijn. Heeft touw nodig. Nuttiger voor oplossingen buiten gevecht.' },
  { name:'Ladder (10 ft)',      category:'Touw & Klimmen', weight:25, cost:0.1, notes:'10 ft · klimmen zonder check',
    desc:'Een ladder maakt klimmen over 10 ft mogelijk zonder Athletics check, tenzij de situatie gevaarlijk is. Onhandig om mee te dragen.' },

  // ── GEREEDSCHAP & INBREKEN ───────────────────────────────────────────────
  { name:'Crowbar',       category:'Gereedschap & Inbreken', weight:5,  cost:2,  notes:'Advantage op STR checks bij forceren',
    desc:'Geeft Advantage op Strength ability checks voor het forceren van deuren, kisten, luiken en andere vastgezette objecten. Kan ook als improvised weapon (1d6 bludgeoning).' },
  { name:'Hammer',        category:'Gereedschap & Inbreken', weight:3,  cost:1,  notes:'Slaan van pitons, spijkers, etc.' },
  { name:'Hammer, Sledge',category:'Gereedschap & Inbreken', weight:10, cost:2,  notes:'Zware moker voor muren en deuren' },
  { name:'Shovel',        category:'Gereedschap & Inbreken', weight:5,  cost:2,  notes:'Graven; 1 hour per 5 ft kubus zand' },
  { name:'Piton',         category:'Gereedschap & Inbreken', weight:0.25,cost:0.05, notes:'Klimhaken; bevestig in steen met hamer',
    desc:'IJzeren haak die je met een hamer in een spleet klopt. Biedt een ankerpunt voor touw bij het klimmen. Piton blijft zitten; verwijderen kost 1 action + hamer.' },
  { name:'Lock',          category:'Gereedschap & Inbreken', weight:1,  cost:10, notes:'DC 15 Thieves\' Tools',
    desc:'Standaard hangslot. DC 15 Thieves\' Tools check om open te breken. Zonder sleutel ook DC 20 STR (action). Betere sloten hebben hogere DC.' },
  { name:'Manacles',      category:'Gereedschap & Inbreken', weight:6,  cost:2,  notes:'DC 20 STR · DC 15 Thieves\' Tools',
    desc:'Ijzeren boeien. Een geboeid wezen is Restrained tenzij het loskomt: DC 20 STR check of DC 15 Thieves\' Tools check. Bevestigen kost 1 action.' },
  { name:'Hunting Trap',  category:'Gereedschap & Inbreken', weight:25, cost:5,  notes:'DC 13 STR save · 1d4 piercing + Restrained',
    desc:'Val die als action geplaatst kan worden. Wanneer een Groot of kleiner wezen erop treedt: DC 13 STR save. Bij falen: 1d4 piercing damage + Restrained. Ontsnappen: DC 13 STR of DC 13 Thieves\' Tools.' },
  { name:'Caltrops (20)', category:'Gereedschap & Inbreken', weight:2,  cost:1,  notes:'Bedek 5-ft vlak · DC 15 CON of 1 piercing + speed halved',
    desc:'Strooien over een 5-ft vlak kost 1 action. Eerste wezen dat erdoor loopt: DC 15 CON save of 1 piercing damage en snelheid gehalveerd tot het 1 HP terug heeft (magic of Short Rest). Werkt niet tegen vliegende wezens.' },
  { name:'Ball Bearings (1000x)', category:'Gereedschap & Inbreken', weight:2, cost:1, notes:'Bedek 10-ft vlak · DC 10 DEX save of vallen',
    desc:'Strooien over 10-ft vlak kost 1 action. Ieder wezen dat erdoorheen loopt: DC 10 DEX save of vallen (Prone). Blijft liggen totdat opgeruimd.' },
  { name:'Chain (10 ft)', category:'Gereedschap & Inbreken', weight:10, cost:5,  notes:'AC 20 · 10 HP · breekt bij DC 20 STR',
    desc:'Stalen ketting, 10 voet lang. Kan gebruikt worden om iets vast te zetten in combinatie met een slot. Sterk maar zwaar.' },
  { name:'Spikes, Iron (10)', category:'Gereedschap & Inbreken', weight:5, cost:1, notes:'Vergrendel deuren of bevestig touw' },
  { name:'Ram, Portable',     category:'Gereedschap & Inbreken', weight:35, cost:4, notes:'+4 op STR checks voor deuren · met hulp: Advantage',
    desc:'Geeft +4 bonus op STR checks voor het forceren van deuren. Als een tweede persoon helpt, krijg je Advantage op de check in plaats van de +4. Zwaar en lastig te vervoeren.' },

  // ── NAVIGATIE & ONDERZOEK ────────────────────────────────────────────────
  { name:'Spyglass',         category:'Navigatie & Onderzoek', weight:1,  cost:1000, notes:'Vergroot ×2 bij het kijken',
    desc:'Maakt zaken op afstand ×2 groter. Handig bij verkenning, maar vergroot ook beweging en detail. Werkt niet als nachtvisie.' },
  { name:'Magnifying Glass', category:'Navigatie & Onderzoek', weight:0,  cost:100,  notes:'Advantage op Appraise checks · vuur aansteken bij zonlicht',
    desc:'Geeft Advantage op Intelligence checks voor het beoordelen van kleine objecten. Bij helder zonlicht kun je er ook mee vuur mee aansteken (1 minuut). Breekbaar.' },
  { name:'Hourglass',        category:'Navigatie & Onderzoek', weight:1,  cost:25,   notes:'Meet 1 uur precies',
    desc:'Een uur zandloper. Handig voor exact timen van spells (Concentration), wachten, of bepalen hoelang iets brandt of duurt.' },
  { name:'Mirror, Steel',    category:'Navigatie & Onderzoek', weight:0.5,cost:5,    notes:'Bekijk om hoeken · geef licht door',
    desc:'Gepolijste stalen spiegel. Handig om om hoeken te kijken, Medusa-ogen te vermijden, of een lichtstraal te weerkaatsen. Niet spiegelend als metaal.' },

  // ── SCHRIJFMATERIAAL ─────────────────────────────────────────────────────
  { name:'Ink Bottle',         category:'Schrijfmateriaal', weight:0, cost:10,  notes:'1 ounce inkt',
    desc:'Voldoende voor meerdere pagina\'s tekst of kaarten. Nodig voor het kopiëren van spells in een spellbook (met pen).' },
  { name:'Ink Pen',            category:'Schrijfmateriaal', weight:0, cost:0.02,notes:'Veer of riet pen voor inkt' },
  { name:'Parchment (1 sheet)',category:'Schrijfmateriaal', weight:0, cost:0.1, notes:'1 vel perkament; voor kaarten, brieven, spreuken' },
  { name:'Sealing Wax',        category:'Schrijfmateriaal', weight:0, cost:0.5, notes:'Verzegel brieven of rollen' },
  { name:'Book',               category:'Schrijfmateriaal', weight:5, cost:25,  notes:'Blanco of beschreven; 400 pagina\'s',
    desc:'Een blanco book heeft ca. 400 pagina\'s. Kan gebruikt worden als dagboek, kaartboek of onderzoekslog. Een Wizard\'s spellbook (50 gp) is een speciaal type book.' },
  { name:'Spellbook',          category:'Schrijfmateriaal', weight:3, cost:50,  notes:'100 pagina\'s · wizard beginspells',
    desc:'Bevat 100 pagina\'s. Wizards starten met 6 level 1 spells. Kopiëren: 2 uur + 50 gp per spell level. Beschadigd spellbook: herstel via Short Rest als je de spells nog weet. Verloren: nieuwe spells via Arcane Recovery.' },
  { name:'Chalk (1 piece)',    category:'Schrijfmateriaal', weight:0, cost:0.01,notes:'Schrijf op steen of hout' },

  // ── KLEDING & PERSOONLIJK ────────────────────────────────────────────────
  { name:'Clothes, Common',    category:'Kleding & Persoonlijk', weight:3,  cost:0.5, notes:'' },
  { name:'Clothes, Costume',   category:'Kleding & Persoonlijk', weight:4,  cost:5,   notes:'Voor vermomming of optreden' },
  { name:'Clothes, Fine',      category:'Kleding & Persoonlijk', weight:6,  cost:15,  notes:'Voor sociale situaties van hogere kringen',
    desc:'Vereist soms bij het bezoeken van hoven of edellieden. Kan ook bijdragen aan Persuasion checks in sociale situaties (DM-discretie).' },
  { name:'Clothes, Traveler\'s',category:'Kleding & Persoonlijk', weight:4, cost:2,   notes:'Stevig reiskleding met mantel en laarzen' },
  { name:'Robes',              category:'Kleding & Persoonlijk', weight:4,  cost:1,   notes:'Losse gewaden; voor monniken, wizards, priesters' },
  { name:'Perfume (vial)',     category:'Kleding & Persoonlijk', weight:0,  cost:5,   notes:'Sociale situaties; kan Persuasion helpen' },
  { name:'Soap',               category:'Kleding & Persoonlijk', weight:0,  cost:0.02,notes:'' },
  { name:'Signet Ring',        category:'Kleding & Persoonlijk', weight:0,  cost:5,   notes:'Stempel voor lakzegel; herkenningsteken van adellijk huis' },
  { name:'Mirror, Steel',      category:'Kleding & Persoonlijk', weight:0.5,cost:5,   notes:'Zie ook: Navigatie' },

  // ── OPBERGEN & TRANSPORT ─────────────────────────────────────────────────
  { name:'Backpack',           category:'Opbergen & Transport', weight:5,   cost:2,   notes:'1 cubic ft / 30 lb',
    desc:'Rugzak. Kan 1 cubic foot of 30 lb bevatten. Standaard onderdeel van de meeste adventuring packs.' },
  { name:'Pouch',              category:'Opbergen & Transport', weight:1,   cost:0.5, notes:'6 lb of 1/5 cubic ft',
    desc:'Klein zakje van leer. Voldoende voor munten, component pouch, kleine items. Standaard bij karakter start.' },
  { name:'Sack',               category:'Opbergen & Transport', weight:0.5, cost:0.01,notes:'30 lb of 1 cubic ft' },
  { name:'Chest',              category:'Opbergen & Transport', weight:25,  cost:5,   notes:'300 lb of 12 cubic ft · met slot' },
  { name:'Case, Crossbow Bolt',category:'Opbergen & Transport', weight:1,   cost:1,   notes:'Houdt 20 bolts' },
  { name:'Case, Map/Scroll',   category:'Opbergen & Transport', weight:1,   cost:1,   notes:'Waterbestendig; voor kaarten en scroll rollen' },
  { name:'Quiver',             category:'Opbergen & Transport', weight:1,   cost:1,   notes:'Houdt 20 pijlen' },
  { name:'Bottle, Glass',      category:'Opbergen & Transport', weight:2,   cost:2,   notes:'Houdt 1.5 pints vloeistof' },
  { name:'Vial',               category:'Opbergen & Transport', weight:0,   cost:1,   notes:'Houdt 4 ounces vloeistof' },
  { name:'Bucket',             category:'Opbergen & Transport', weight:2,   cost:0.05,notes:'Houdt 3 gallons vloeistof of 0.5 cubic ft vaste stof' },

  // ── KAMPEREN & OVERLEVEN ─────────────────────────────────────────────────
  { name:'Bedroll',            category:'Kamperen & Overleven', weight:7,   cost:1,   notes:'Slapen in het wild; +1 comfort',
    desc:'Een slaapzak van dik textiel. Niet strikt noodzakelijk voor een Long Rest, maar geeft comfort. Beschermt licht tegen koude ondergrond.' },
  { name:'Blanket',            category:'Kamperen & Overleven', weight:3,   cost:0.5, notes:'Extra warmte bij rust' },
  { name:'Tent, Two-Person',   category:'Kamperen & Overleven', weight:20,  cost:2,   notes:'Onderdak voor 2 personen',
    desc:'Eenvoudige tent voor bescherming tegen regen en wind bij een Long Rest buiten. Opzetten kost ca. 10 minuten en een vrije hand.' },
  { name:'Mess Kit',           category:'Kamperen & Overleven', weight:1,   cost:0.2, notes:'Kookgerei: pan, kom, bestek',
    desc:'Lichte tinnen pan met deksel (als bord), en een lepel/vork. Maakt voedselbereiding in het veld makkelijker. Nodig voor sommige Survival checks om voedsel te bereiden.' },
  { name:'Waterskin',          category:'Kamperen & Overleven', weight:5,   cost:0.2, notes:'4 pints water · leeg: 0.5 lb',
    desc:'Leren waterzak. Houdt 4 pints (ca. 2 liter). Een karakter heeft 1 pint per dag nodig (meer bij hitte of fysieke inspanning). Zorg dat deze gevuld is voor een expeditie.' },
  { name:'String (10 ft)',     category:'Kamperen & Overleven', weight:0,   cost:0,   notes:'Gratis bij backpack · touwspanning, valstrikken',
    desc:'Dun touw/draad, 10 voet. Geen noemenswaardige last. Handig als valstrik-sensor (gespannen draad + bell), of om kleine dingen aan elkaar te binden.' },

  // ── SPELLCASTING FOCI ────────────────────────────────────────────────────
  { name:'Arcane Focus: Crystal',     category:'Spellcasting Focus', weight:1,  cost:10,  notes:'Voor Sorcerer, Warlock, Wizard',
    desc:'Vervangt material components zonder gp-waarde of specifiek gewicht. Moet vastgehouden worden of zichtbaar gedragen. Goedkoopste optie voor nieuwe Wizards/Sorcerers.' },
  { name:'Arcane Focus: Orb',         category:'Spellcasting Focus', weight:3,  cost:20,  notes:'Voor Sorcerer, Warlock, Wizard' },
  { name:'Arcane Focus: Rod',         category:'Spellcasting Focus', weight:2,  cost:10,  notes:'Voor Sorcerer, Warlock, Wizard' },
  { name:'Arcane Focus: Staff',       category:'Spellcasting Focus', weight:4,  cost:5,   notes:'Voor Sorcerer, Warlock, Wizard · ook quarterstaff (1d6)',
    desc:'Kan als Spellcasting Focus én als quarterstaff (1d6 bludgeoning) gebruikt worden. Handig voor halfcasters die ook melee doen.' },
  { name:'Arcane Focus: Wand',        category:'Spellcasting Focus', weight:1,  cost:10,  notes:'Voor Sorcerer, Warlock, Wizard' },
  { name:'Druidic Focus: Mistletoe',  category:'Spellcasting Focus', weight:0,  cost:1,   notes:'Voor Druid, Ranger · twigje maretak' },
  { name:'Druidic Focus: Totem',      category:'Spellcasting Focus', weight:0,  cost:1,   notes:'Voor Druid, Ranger · dierenfiguur of veer' },
  { name:'Druidic Focus: Wooden Staff',category:'Spellcasting Focus',weight:4,  cost:5,   notes:'Voor Druid, Ranger · ook quarterstaff (1d6)' },
  { name:'Druidic Focus: Yew Wand',   category:'Spellcasting Focus', weight:1,  cost:10,  notes:'Voor Druid, Ranger' },
  { name:'Holy Symbol: Amulet',       category:'Spellcasting Focus', weight:1,  cost:5,   notes:'Voor Cleric, Paladin · om nek dragen',
    desc:'Gedragen om de nek. Beide handen vrij laten voor casting. Cleric en Paladin enige uitzondering: ze mogen focus op schild of harnas bevestigen (Emblem).' },
  { name:'Holy Symbol: Emblem',       category:'Spellcasting Focus', weight:0,  cost:5,   notes:'Voor Cleric, Paladin · op schild/armor',
    desc:'Aangebracht op een schild of wapenrusting. Unieke eigenschap: je kunt casts gebruiken terwijl je het schild vasthoudt als de symbol het schild is.' },
  { name:'Holy Symbol: Reliquary',    category:'Spellcasting Focus', weight:2,  cost:5,   notes:'Voor Cleric, Paladin · reliekhouder' },
  { name:'Component Pouch',          category:'Spellcasting Focus', weight:2,  cost:25,  notes:'Vervangt alle material components zonder gp-waarde',
    desc:'Kleine leren buidel met diverse materialen. Vervangt alle material components van spells die geen specifieke gp-waarde hebben. Goede keuze voor klassen zonder een dedicated focus.' },

  // ── SPECIALE SPULLEN ─────────────────────────────────────────────────────
  { name:'Holy Water (flask)',  category:'Speciale Spullen', weight:1,  cost:25,  notes:'2d6 radiant vs. undead/fiends · splash attack',
    desc:'Gewijde vloeistof door een Cleric of Paladin (10 gp materiaalcomponent). Gooi als ranged attack. Bij raak op undead of fiend: 2d6 radiant damage. Geen effect op andere wezens.' },
  { name:'Hunting Trap',        category:'Speciale Spullen', weight:25, cost:5,   notes:'DC 13 STR save · 1d4 + Restrained',
    desc:'Stalen klem, als action neerleggen (camouflage = Stealth check). Bij betreden: DC 13 STR saving throw. Falen: 1d4 piercing + Restrained. Ontsnappen: DC 13 STR of DC 13 Thieves\' Tools.' },
  { name:'Caltrops (20)',        category:'Speciale Spullen', weight:2,  cost:1,   notes:'5-ft gebied · DC 15 CON of 1 piercing + speed halved',
    desc:'Metalen punten. Strooien over 5-ft vlak (1 action). Eerste wezen dat erdoor beweegt: DC 15 CON save of 1 piercing + speed halved tot het HP herstelt. Werkt niet vs vliegende wezens.' },
  { name:'Ball Bearings (1000x)',category:'Speciale Spullen', weight:2,  cost:1,   notes:'10-ft gebied · DC 10 DEX save of Prone',
    desc:'Kleine stalen kogeltjes. Strooien over 10-ft vlak (1 action). Ieder wezen dat erdoorheen loopt: DC 10 DEX save of valt (Prone). Blijft tot opgeruimd.' },

  // ── PACKS (beginset) ─────────────────────────────────────────────────────
  { name:'Burglar\'s Pack',      category:'Pack', weight:0, cost:16,  notes:'Backpack, Ball Bearings (1000), Candle (5), Crowbar, Hammer, Pitons (10), Lantern (Hooded), Oil (2), Rations (5 days), Tinderbox, Waterskin, Rope' },
  { name:'Diplomat\'s Pack',     category:'Pack', weight:0, cost:39,  notes:'Chest, Fine Clothes (2), Ink, Pen, Lamp, Oil (2), Parchment (5), Perfume, Sealing Wax, Soap' },
  { name:'Dungeoneer\'s Pack',   category:'Pack', weight:0, cost:12,  notes:'Backpack, Crowbar, Hammer, Pitons (10), Torches (10), Tinderbox, Rations (10 days), Waterskin, Rope' },
  { name:'Entertainer\'s Pack',  category:'Pack', weight:0, cost:40,  notes:'Backpack, Bedroll, Costume (2), Candle (5), Rations (5 days), Waterskin, Disguise Kit' },
  { name:'Explorer\'s Pack',     category:'Pack', weight:0, cost:10,  notes:'Backpack, Bedroll, Mess Kit, Tinderbox, Torches (10), Rations (10 days), Waterskin, Rope' },
  { name:'Priest\'s Pack',       category:'Pack', weight:0, cost:19,  notes:'Backpack, Blanket, Candles (10), Tinderbox, Alms Box, Incense (2), Censer, Vestments, Rations (2 days), Waterskin' },
  { name:'Scholar\'s Pack',      category:'Pack', weight:0, cost:40,  notes:'Backpack, Book of Lore, Ink, Pen, Parchment (10), Sand Bag, Small Knife' },
];

// Unieke categorieën voor filters
const ITEMS_CATEGORIES = [...new Set(ITEMS_DATABASE.map(i => i.category))];

// ════════════════════════════════════════════════════════════════════════════
//   PHB 2024 INVENTORY ITEMS — voor de inventory zoekbalk
//   Gegroepeerd per categorie; elk item heeft naam, gewicht (lb), prijs (gp)
//   en optioneel een notitie. Gewichten/prijzen: PHB 2024 tabel.
// ════════════════════════════════════════════════════════════════════════════

const PHB_ITEMS = [

  // ── SIMPLE MELEE WEAPONS ──────────────────────────────────────────────────
  { name:'Club',          cat:'Weapon – Simple Melee',    weight:2,    price:0.1,  note:'1d4 Bludgeoning' },
  { name:'Dagger',        cat:'Weapon – Simple Melee',    weight:1,    price:2,    note:'1d4 Piercing; Finesse, Light, Thrown (20/60)' },
  { name:'Greatclub',     cat:'Weapon – Simple Melee',    weight:10,   price:0.2,  note:'1d8 Bludgeoning; Two-Handed' },
  { name:'Handaxe',       cat:'Weapon – Simple Melee',    weight:2,    price:5,    note:'1d6 Slashing; Light, Thrown (20/60)' },
  { name:'Javelin',       cat:'Weapon – Simple Melee',    weight:2,    price:0.5,  note:'1d6 Piercing; Thrown (30/120)' },
  { name:'Light Hammer',  cat:'Weapon – Simple Melee',    weight:2,    price:2,    note:'1d4 Bludgeoning; Light, Thrown (20/60)' },
  { name:'Mace',          cat:'Weapon – Simple Melee',    weight:4,    price:5,    note:'1d6 Bludgeoning' },
  { name:'Quarterstaff',  cat:'Weapon – Simple Melee',    weight:4,    price:0.2,  note:'1d6 Bludgeoning; Versatile (1d8)' },
  { name:'Sickle',        cat:'Weapon – Simple Melee',    weight:2,    price:1,    note:'1d4 Slashing; Light' },
  { name:'Spear',         cat:'Weapon – Simple Melee',    weight:3,    price:1,    note:'1d6 Piercing; Thrown (20/60), Versatile (1d8)' },

  // ── SIMPLE RANGED WEAPONS ─────────────────────────────────────────────────
  { name:'Dart',           cat:'Weapon – Simple Ranged',  weight:0.25, price:0.05, note:'1d4 Piercing; Finesse, Thrown (20/60)' },
  { name:'Light Crossbow', cat:'Weapon – Simple Ranged',  weight:5,    price:25,   note:'1d8 Piercing; Ammunition (80/320), Loading, Two-Handed' },
  { name:'Shortbow',       cat:'Weapon – Simple Ranged',  weight:2,    price:25,   note:'1d6 Piercing; Ammunition (80/320), Two-Handed' },
  { name:'Sling',          cat:'Weapon – Simple Ranged',  weight:0,    price:0.1,  note:'1d4 Bludgeoning; Ammunition (30/120)' },

  // ── MARTIAL MELEE WEAPONS ─────────────────────────────────────────────────
  { name:'Battleaxe',   cat:'Weapon – Martial Melee',     weight:4,    price:10,   note:'1d8 Slashing; Versatile (1d10)' },
  { name:'Flail',       cat:'Weapon – Martial Melee',     weight:2,    price:10,   note:'1d8 Bludgeoning' },
  { name:'Glaive',      cat:'Weapon – Martial Melee',     weight:6,    price:20,   note:'1d10 Slashing; Heavy, Reach, Two-Handed' },
  { name:'Greataxe',    cat:'Weapon – Martial Melee',     weight:7,    price:30,   note:'1d12 Slashing; Heavy, Two-Handed' },
  { name:'Greatsword',  cat:'Weapon – Martial Melee',     weight:6,    price:50,   note:'2d6 Slashing; Heavy, Two-Handed' },
  { name:'Halberd',     cat:'Weapon – Martial Melee',     weight:6,    price:20,   note:'1d10 Slashing; Heavy, Reach, Two-Handed' },
  { name:'Lance',       cat:'Weapon – Martial Melee',     weight:6,    price:10,   note:'1d10 Piercing; Heavy, Reach' },
  { name:'Longsword',   cat:'Weapon – Martial Melee',     weight:3,    price:15,   note:'1d8 Slashing; Versatile (1d10)' },
  { name:'Maul',        cat:'Weapon – Martial Melee',     weight:10,   price:10,   note:'2d6 Bludgeoning; Heavy, Two-Handed' },
  { name:'Morningstar', cat:'Weapon – Martial Melee',     weight:4,    price:15,   note:'1d8 Piercing' },
  { name:'Pike',        cat:'Weapon – Martial Melee',     weight:18,   price:5,    note:'1d10 Piercing; Heavy, Reach, Two-Handed' },
  { name:'Rapier',      cat:'Weapon – Martial Melee',     weight:2,    price:25,   note:'1d8 Piercing; Finesse' },
  { name:'Scimitar',    cat:'Weapon – Martial Melee',     weight:3,    price:25,   note:'1d6 Slashing; Finesse, Light' },
  { name:'Shortsword',  cat:'Weapon – Martial Melee',     weight:2,    price:10,   note:'1d6 Piercing; Finesse, Light' },
  { name:'Trident',     cat:'Weapon – Martial Melee',     weight:4,    price:5,    note:'1d6 Piercing; Thrown (20/60), Versatile (1d8)' },
  { name:'War Pick',    cat:'Weapon – Martial Melee',     weight:2,    price:5,    note:'1d8 Piercing' },
  { name:'Warhammer',   cat:'Weapon – Martial Melee',     weight:2,    price:15,   note:'1d8 Bludgeoning; Versatile (1d10)' },
  { name:'Whip',        cat:'Weapon – Martial Melee',     weight:3,    price:2,    note:'1d4 Slashing; Finesse, Reach' },
  { name:'Net',         cat:'Weapon – Martial Melee',     weight:3,    price:1,    note:'Thrown (5/15); Large or smaller → Restrained' },

  // ── MARTIAL RANGED WEAPONS ────────────────────────────────────────────────
  { name:'Blowgun',        cat:'Weapon – Martial Ranged', weight:1,    price:10,   note:'1 Piercing; Ammunition (25/100), Loading' },
  { name:'Hand Crossbow',  cat:'Weapon – Martial Ranged', weight:3,    price:75,   note:'1d6 Piercing; Ammunition (30/120), Light, Loading' },
  { name:'Heavy Crossbow', cat:'Weapon – Martial Ranged', weight:18,   price:50,   note:'1d10 Piercing; Ammunition (100/400), Heavy, Loading, Two-Handed' },
  { name:'Longbow',        cat:'Weapon – Martial Ranged', weight:2,    price:50,   note:'1d8 Piercing; Ammunition (150/600), Heavy, Two-Handed' },
  { name:'Musket',         cat:'Weapon – Martial Ranged', weight:10,   price:500,  note:'1d12 Piercing; Ammunition (40/120), Loading, Two-Handed' },
  { name:'Pistol',         cat:'Weapon – Martial Ranged', weight:3,    price:250,  note:'1d10 Piercing; Ammunition (30/90), Loading' },

  // ── ARMOR ─────────────────────────────────────────────────────────────────
  { name:'Padded Armor',      cat:'Armor – Light',   weight:8,  price:5,    note:'AC 11 + DEX; Disadvantage on Stealth' },
  { name:'Leather Armor',     cat:'Armor – Light',   weight:10, price:10,   note:'AC 11 + DEX' },
  { name:'Studded Leather',   cat:'Armor – Light',   weight:13, price:45,   note:'AC 12 + DEX' },
  { name:'Hide Armor',        cat:'Armor – Medium',  weight:12, price:10,   note:'AC 12 + DEX (max 2)' },
  { name:'Chain Shirt',       cat:'Armor – Medium',  weight:20, price:50,   note:'AC 13 + DEX (max 2)' },
  { name:'Scale Mail',        cat:'Armor – Medium',  weight:45, price:50,   note:'AC 14 + DEX (max 2); Disadvantage on Stealth' },
  { name:'Breastplate',       cat:'Armor – Medium',  weight:20, price:400,  note:'AC 14 + DEX (max 2)' },
  { name:'Half Plate',        cat:'Armor – Medium',  weight:40, price:750,  note:'AC 15 + DEX (max 2); Disadvantage on Stealth' },
  { name:'Ring Mail',         cat:'Armor – Heavy',   weight:40, price:30,   note:'AC 14; Disadvantage on Stealth; STR 13' },
  { name:'Chain Mail',        cat:'Armor – Heavy',   weight:55, price:75,   note:'AC 16; Disadvantage on Stealth; STR 13' },
  { name:'Splint Armor',      cat:'Armor – Heavy',   weight:60, price:200,  note:'AC 17; Disadvantage on Stealth; STR 15' },
  { name:'Plate Armor',       cat:'Armor – Heavy',   weight:65, price:1500, note:'AC 18; Disadvantage on Stealth; STR 15' },
  { name:'Shield',            cat:'Armor – Shield',  weight:6,  price:10,   note:'+2 AC; niet combineerbaat met twee-handige wapens' },

  // ── ADVENTURING GEAR ──────────────────────────────────────────────────────
  { name:'Abacus',              cat:'Adventuring Gear', weight:2,   price:2,    note:'' },
  { name:'Acid (vial)',         cat:'Adventuring Gear', weight:1,   price:25,   note:'2d6 acid damage, splash 1' },
  { name:'Alchemist\'s Fire',   cat:'Adventuring Gear', weight:1,   price:50,   note:'1d4 fire/turn, Bonus Action DC 10 to douse' },
  { name:'Antitoxin (vial)',    cat:'Adventuring Gear', weight:0,   price:50,   note:'Advantage on saves vs. poison for 1 hour' },
  { name:'Backpack',            cat:'Adventuring Gear', weight:5,   price:2,    note:'Carries 30 lb / 1 cu. ft.' },
  { name:'Ball Bearings (bag)', cat:'Adventuring Gear', weight:2,   price:1,    note:'1000 bearings; DC 10 DEX or fall prone' },
  { name:'Bedroll',             cat:'Adventuring Gear', weight:7,   price:1,    note:'' },
  { name:'Bell',                cat:'Adventuring Gear', weight:0,   price:1,    note:'' },
  { name:'Blanket',             cat:'Adventuring Gear', weight:3,   price:0.5,  note:'' },
  { name:'Block & Tackle',      cat:'Adventuring Gear', weight:5,   price:1,    note:'Hoists up to 4× STR' },
  { name:'Book',                cat:'Adventuring Gear', weight:5,   price:25,   note:'' },
  { name:'Bottle (glass)',      cat:'Adventuring Gear', weight:2,   price:2,    note:'' },
  { name:'Bucket',              cat:'Adventuring Gear', weight:2,   price:0.05, note:'' },
  { name:'Caltrops (bag)',      cat:'Adventuring Gear', weight:2,   price:1,    note:'20 caltrops; DC 15 DEX or 1 piercing, speed ½' },
  { name:'Candle',              cat:'Adventuring Gear', weight:0,   price:0.01, note:'Bright 5 ft, dim 10 ft; 1 hour' },
  { name:'Case (crossbow bolt)',cat:'Adventuring Gear', weight:1,   price:1,    note:'Holds 20 bolts' },
  { name:'Case (map/scroll)',   cat:'Adventuring Gear', weight:1,   price:1,    note:'Cylinder 4 in × 1 ft' },
  { name:'Chain (10 ft)',       cat:'Adventuring Gear', weight:10,  price:5,    note:'AC 19, 10 HP' },
  { name:'Chalk (1 piece)',     cat:'Adventuring Gear', weight:0,   price:0.01, note:'' },
  { name:'Chest',               cat:'Adventuring Gear', weight:25,  price:5,    note:'Holds 300 lb / 12 cu. ft.' },
  { name:'Clothes (Common)',    cat:'Adventuring Gear', weight:3,   price:0.5,  note:'' },
  { name:'Clothes (Costume)',   cat:'Adventuring Gear', weight:4,   price:5,    note:'' },
  { name:'Clothes (Fine)',      cat:'Adventuring Gear', weight:6,   price:15,   note:'' },
  { name:'Clothes (Traveler\'s)',cat:'Adventuring Gear',weight:4,   price:2,    note:'' },
  { name:'Component Pouch',     cat:'Adventuring Gear', weight:2,   price:25,   note:'Spellcasting focus substitute' },
  { name:'Crowbar',             cat:'Adventuring Gear', weight:5,   price:2,    note:'Advantage on STR checks to pry' },
  { name:'Fishing Tackle',      cat:'Adventuring Gear', weight:4,   price:1,    note:'' },
  { name:'Flask',               cat:'Adventuring Gear', weight:1,   price:0.02, note:'Holds 1 pint liquid' },
  { name:'Grappling Hook',      cat:'Adventuring Gear', weight:4,   price:2,    note:'' },
  { name:'Hammer',              cat:'Adventuring Gear', weight:3,   price:1,    note:'' },
  { name:'Hammer (Sledge)',     cat:'Adventuring Gear', weight:10,  price:2,    note:'' },
  { name:'Healer\'s Kit',       cat:'Adventuring Gear', weight:3,   price:5,    note:'10 uses; stabilize at 0 HP' },
  { name:'Holy Symbol',         cat:'Adventuring Gear', weight:1,   price:5,    note:'Spellcasting focus (Cleric, Paladin)' },
  { name:'Holy Water (flask)',  cat:'Adventuring Gear', weight:1,   price:25,   note:'2d6 radiant to undead/fiends' },
  { name:'Hooded Lantern',      cat:'Adventuring Gear', weight:2,   price:5,    note:'Bright 30 ft (cone), dim 60 ft; 6 hr/oil' },
  { name:'Hunting Trap',        cat:'Adventuring Gear', weight:25,  price:5,    note:'DC 13 DEX or 1d4 piercing + restrained' },
  { name:'Ink (1-oz bottle)',   cat:'Adventuring Gear', weight:0,   price:10,   note:'' },
  { name:'Ink Pen',             cat:'Adventuring Gear', weight:0,   price:0.02, note:'' },
  { name:'Jug / Pitcher',       cat:'Adventuring Gear', weight:4,   price:0.02, note:'Holds 1 gallon' },
  { name:'Ladder (10 ft)',      cat:'Adventuring Gear', weight:25,  price:0.1,  note:'' },
  { name:'Lamp',                cat:'Adventuring Gear', weight:1,   price:0.5,  note:'Bright 15 ft, dim 30 ft; 6 hr/oil' },
  { name:'Lantern (Bullseye)',  cat:'Adventuring Gear', weight:2,   price:10,   note:'Bright 60 ft (cone), dim 120 ft; 6 hr/oil' },
  { name:'Lock',                cat:'Adventuring Gear', weight:1,   price:10,   note:'DC 15 Thieves\' Tools' },
  { name:'Magnifying Glass',    cat:'Adventuring Gear', weight:0,   price:100,  note:'Advantage on Appraise/Examine checks' },
  { name:'Manacles',            cat:'Adventuring Gear', weight:6,   price:2,    note:'STR DC 20 or DC 15 Thieves\' Tools to escape' },
  { name:'Mess Kit',            cat:'Adventuring Gear', weight:1,   price:0.2,  note:'' },
  { name:'Mirror (Steel)',      cat:'Adventuring Gear', weight:0.5, price:5,    note:'' },
  { name:'Net (fishing)',       cat:'Adventuring Gear', weight:3,   price:1,    note:'' },
  { name:'Oil (flask)',         cat:'Adventuring Gear', weight:1,   price:0.1,  note:'Slick 10 ft²; fire 5 min' },
  { name:'Paper (sheet)',       cat:'Adventuring Gear', weight:0,   price:0.2,  note:'' },
  { name:'Parchment (sheet)',   cat:'Adventuring Gear', weight:0,   price:0.1,  note:'' },
  { name:'Perfume (vial)',      cat:'Adventuring Gear', weight:0,   price:5,    note:'' },
  { name:'Pick (Miner\'s)',     cat:'Adventuring Gear', weight:10,  price:2,    note:'' },
  { name:'Piton',               cat:'Adventuring Gear', weight:0.25,price:0.05, note:'' },
  { name:'Poison (basic, vial)',cat:'Adventuring Gear', weight:0,   price:100,  note:'1d4 poison + poisoned 1 min; DC 10 CON' },
  { name:'Pole (10 ft)',        cat:'Adventuring Gear', weight:7,   price:0.05, note:'' },
  { name:'Pot (iron)',          cat:'Adventuring Gear', weight:10,  price:2,    note:'Holds 1 gallon' },
  { name:'Pouch',               cat:'Adventuring Gear', weight:1,   price:0.5,  note:'Holds 6 lb / ⅕ cu. ft.' },
  { name:'Quiver',              cat:'Adventuring Gear', weight:1,   price:1,    note:'Holds 20 arrows' },
  { name:'Ram (portable)',      cat:'Adventuring Gear', weight:35,  price:4,    note:'+4 STR checks to break down doors; 2 users' },
  { name:'Rations (1 day)',     cat:'Adventuring Gear', weight:2,   price:0.5,  note:'' },
  { name:'Robes',               cat:'Adventuring Gear', weight:4,   price:1,    note:'' },
  { name:'Rope (Hemp, 50 ft)',  cat:'Adventuring Gear', weight:10,  price:1,    note:'AC 11, 2 HP; DC 17 STR to break' },
  { name:'Rope (Silk, 50 ft)',  cat:'Adventuring Gear', weight:5,   price:10,   note:'AC 11, 2 HP; DC 17 STR to break' },
  { name:'Sack',                cat:'Adventuring Gear', weight:0.5, price:0.01, note:'Holds 30 lb / 1 cu. ft.' },
  { name:'Scale (Merchant\'s)', cat:'Adventuring Gear', weight:3,   price:5,    note:'' },
  { name:'Sealing Wax',         cat:'Adventuring Gear', weight:0,   price:0.5,  note:'' },
  { name:'Shovel',              cat:'Adventuring Gear', weight:5,   price:2,    note:'' },
  { name:'Signal Whistle',      cat:'Adventuring Gear', weight:0,   price:0.05, note:'' },
  { name:'Signet Ring',         cat:'Adventuring Gear', weight:0,   price:5,    note:'' },
  { name:'Soap',                cat:'Adventuring Gear', weight:0,   price:0.02, note:'' },
  { name:'Spellbook',           cat:'Adventuring Gear', weight:3,   price:50,   note:'100 pages; Wizard spellcasting focus' },
  { name:'Spikes (Iron, 10x)', cat:'Adventuring Gear',  weight:5,   price:1,    note:'' },
  { name:'Spyglass',            cat:'Adventuring Gear', weight:1,   price:1000, note:'2× magnification' },
  { name:'String (10 ft)',      cat:'Adventuring Gear', weight:0,   price:0.01, note:'' },
  { name:'Tent (two-person)',   cat:'Adventuring Gear', weight:20,  price:2,    note:'' },
  { name:'Tinderbox',           cat:'Adventuring Gear', weight:1,   price:0.5,  note:'Action to light a fire' },
  { name:'Torch',               cat:'Adventuring Gear', weight:1,   price:0.01, note:'Bright 20 ft, dim 40 ft; 1 hour; 1 Bludgeoning' },
  { name:'Vial',                cat:'Adventuring Gear', weight:0,   price:1,    note:'Holds 4 oz liquid' },
  { name:'Waterskin',           cat:'Adventuring Gear', weight:5,   price:0.2,  note:'Holds 4 pints water (full)' },
  { name:'Whetstone',           cat:'Adventuring Gear', weight:1,   price:0.01, note:'' },

  // ── AMMUNITION ────────────────────────────────────────────────────────────
  { name:'Arrows (20)',           cat:'Ammunition', weight:1,   price:1,    note:'For Shortbow / Longbow' },
  { name:'Blowgun Needles (50)',  cat:'Ammunition', weight:1,   price:1,    note:'For Blowgun' },
  { name:'Crossbow Bolts (20)',   cat:'Ammunition', weight:1.5, price:1,    note:'For any Crossbow' },
  { name:'Sling Bullets (20)',    cat:'Ammunition', weight:1.5, price:0.04, note:'For Sling' },
  { name:'Pistol Bullets (10)',   cat:'Ammunition', weight:2,   price:3,    note:'For Pistol' },
  { name:'Musket Bullets (10)',   cat:'Ammunition', weight:2,   price:3,    note:'For Musket' },

  // ── POTIONS ───────────────────────────────────────────────────────────────
  { name:'Potion of Healing',          cat:'Potion', weight:0.5, price:50,   note:'Regain 2d4+2 HP' },
  { name:'Potion of Greater Healing',  cat:'Potion', weight:0.5, price:100,  note:'Regain 4d4+4 HP' },
  { name:'Potion of Superior Healing', cat:'Potion', weight:0.5, price:500,  note:'Regain 8d4+8 HP' },
  { name:'Potion of Supreme Healing',  cat:'Potion', weight:0.5, price:5000, note:'Regain 10d4+20 HP' },
  { name:'Potion of Climbing',         cat:'Potion', weight:0.5, price:75,   note:'Climbing speed = walking speed; 1 hour' },
  { name:'Potion of Darkvision',       cat:'Potion', weight:0.5, price:90,   note:'Darkvision 60 ft; 8 hours' },
  { name:'Potion of Invisibility',     cat:'Potion', weight:0.5, price:180,  note:'Invisible; 1 hour or until attack/spell' },
  { name:'Potion of Mind Reading',     cat:'Potion', weight:0.5, price:180,  note:'Detect Thoughts as if cast; 1 hour' },
  { name:'Potion of Poison',           cat:'Potion', weight:0.5, price:100,  note:'Looks like Healing; DC 13 CON or 3d6 poison + poisoned 1 hour' },
  { name:'Potion of Speed',            cat:'Potion', weight:0.5, price:400,  note:'Haste effect; 1 minute' },

  // ── HOLY SYMBOLS / FOCI ───────────────────────────────────────────────────
  { name:'Arcane Focus (Crystal)',  cat:'Spellcasting Focus', weight:1, price:10,  note:'Wizard / Sorcerer / Warlock focus' },
  { name:'Arcane Focus (Orb)',      cat:'Spellcasting Focus', weight:3, price:20,  note:'Wizard / Sorcerer / Warlock focus' },
  { name:'Arcane Focus (Rod)',      cat:'Spellcasting Focus', weight:2, price:10,  note:'Wizard / Sorcerer / Warlock focus' },
  { name:'Arcane Focus (Staff)',    cat:'Spellcasting Focus', weight:4, price:5,   note:'Wizard / Sorcerer / Warlock focus; also a Quarterstaff' },
  { name:'Arcane Focus (Wand)',     cat:'Spellcasting Focus', weight:1, price:10,  note:'Wizard / Sorcerer / Warlock focus' },
  { name:'Druidic Focus (Sprig)',   cat:'Spellcasting Focus', weight:0, price:1,   note:'Druid / Ranger focus' },
  { name:'Druidic Focus (Staff)',   cat:'Spellcasting Focus', weight:4, price:5,   note:'Druid / Ranger focus; also a Quarterstaff' },
  { name:'Druidic Focus (Totem)',   cat:'Spellcasting Focus', weight:0, price:1,   note:'Druid / Ranger focus' },
  { name:'Druidic Focus (Wand)',    cat:'Spellcasting Focus', weight:1, price:10,  note:'Druid / Ranger focus' },
  { name:'Holy Symbol (Amulet)',    cat:'Spellcasting Focus', weight:1, price:5,   note:'Cleric / Paladin focus' },
  { name:'Holy Symbol (Emblem)',    cat:'Spellcasting Focus', weight:0, price:5,   note:'Cleric / Paladin focus; worn on armor/shield' },
  { name:'Holy Symbol (Reliquary)', cat:'Spellcasting Focus', weight:2, price:5,   note:'Cleric / Paladin focus' },

  // ── MOUNTS & TACK ─────────────────────────────────────────────────────────
  { name:'Riding Horse',  cat:'Mount', weight:0, price:75,   note:'Speed 60 ft; Large; Carry 480 lb' },
  { name:'Warhorse',      cat:'Mount', weight:0, price:400,  note:'Speed 60 ft; Large; Carry 540 lb' },
  { name:'Pony',          cat:'Mount', weight:0, price:30,   note:'Speed 40 ft; Medium; Carry 225 lb' },
  { name:'Donkey / Mule', cat:'Mount', weight:0, price:8,    note:'Speed 40 ft; Medium; Carry 420 lb' },
  { name:'Camel',         cat:'Mount', weight:0, price:50,   note:'Speed 50 ft; Large; Carry 480 lb' },
  { name:'Elephant',      cat:'Mount', weight:0, price:200,  note:'Speed 40 ft; Huge; Carry 1320 lb' },
  { name:'Saddle (Riding)',  cat:'Tack', weight:25, price:10, note:'' },
  { name:'Saddle (Military)',cat:'Tack', weight:30, price:20, note:'Advantage on saves to stay mounted' },
  { name:'Saddle (Pack)',    cat:'Tack', weight:15, price:5,  note:'' },
  { name:'Saddlebags',       cat:'Tack', weight:8,  price:4,  note:'Holds 20 lb / 2 cu. ft.' },
  { name:'Bit & Bridle',     cat:'Tack', weight:1,  price:2,  note:'' },

  // ── VEHICLES ──────────────────────────────────────────────────────────────
  { name:'Rowboat',      cat:'Vehicle', weight:0, price:50,    note:'Speed 1½ mph; 2 passengers' },
  { name:'Sailing Ship', cat:'Vehicle', weight:0, price:10000, note:'Speed 2 mph; 20 passengers' },
  { name:'Cart',         cat:'Vehicle', weight:0, price:15,    note:'Carry 200 lb; 2 wheels' },
  { name:'Wagon',        cat:'Vehicle', weight:0, price:35,    note:'Carry 400 lb; 4 wheels' },

];
