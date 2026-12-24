/* Domein 4: celademhaling en gisting (Campbell H10, Brock 3.6-3.10) */
D(4, 'Overzicht');
C('ademhaling', 'L5 B3', 'Aerobe celademhaling', 'aerobic respiration', 'Volledige afbraak van glucose met O₂ tot CO₂ en H₂O, waarbij veel ATP ontstaat.',
  ['C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energie. ΔG is ongeveer −686 kcal/mol (rond −2870 kJ).', 'De energie komt in kleine stappen vrij, via NADH en FADH₂. Zo gaat er minder verloren als warmte.'], { m: 'Bij prokaryoten verlopen glycolyse en citroenzuurcyclus in het cytoplasma, en de elektronentransportketen in het cytoplasmamembraan.', z: 'glycolyse czc oxfos' });
C('atpopbrengst', 'L7 B3', 'ATP-opbrengst van glucose', 'ATP yield', 'Bij celademhaling maximaal ongeveer 32 (of 30) moleculen per glucose, waarvan 28 (of 26) via de protongradiënt.',
  ['Rekenregel les 7/8: NADH pompt 10 H⁺, FADH₂ 6 H⁺ en één ATP kost 4 H⁺. Dus 10 NADH + 2 FADH₂ = 112 H⁺ = 28 ATP. Plus 2 uit de glycolyse en 2 uit de citroenzuurcyclus is 32.', 'NADH uit de glycolyse komt niet zelf het mitochondrion in. Een shuttle geeft de elektronen door aan NAD⁺ (lever, hart) of aan FAD (hersenen). In het laatste geval is de opbrengst 30.', 'Het echte aantal ligt lager, omdat de protongradiënt ook ander werk aandrijft.'],
  { m: 'Let op: Brock noemt 38 ATP per glucose voor een prokaryoot, waarvan 34 via oxidatieve fosforylering. Dat is een andere, theoretische telling (3 ATP per NADH, 2 per FADH₂) en er is geen shuttle nodig. Gebruik per vak het getal uit het eigen boek.', z: 'oxfos chemiosmose' });
D(4, 'Glycolyse');
C('glycolyse', 'L5 B3', 'Glycolyse', 'glycolysis', 'Splitst in tien stappen glucose in twee pyruvaat, in het cytoplasma en zonder zuurstof.',
  ['Netto: glucose + 2 ADP + 2 Pi + 2 NAD⁺ → 2 pyruvaat + 2 ATP + 2 NADH (+ 2 H⁺ + 2 H₂O).', 'Er komt geen CO₂ vrij. Bijna alle organismen kunnen dit, wat wijst op een zeer oude route.', 'Tussenproducten om te kennen: glucose, G3P, 1,3-bisfosfoglyceraat en pyruvaat.'], { m: 'Een andere naam is de Embden-Meyerhof-Parnasroute. Tussenproducten kunnen worden afgetapt voor biosynthese.', z: 'investering opbrengstfase pyruvaatoxidatie gisting' });
C('investering', 'L5 B3', 'Investeringsfase', 'energy investment phase', 'Eerste helft van de glycolyse (stap 1–5): de cel verbruikt 2 ATP.',
  ['In stap 1 en stap 3 wordt een fosfaatgroep van ATP op de suiker gezet. Daarna splitst de suiker in twee C3-moleculen (G3P).'], { z: 'glycolyse opbrengstfase' });
C('opbrengstfase', 'L5 B3', 'Opbrengstfase', 'energy payoff phase', 'Tweede helft van de glycolyse (stap 6–10): levert 4 ATP en 2 NADH op.',
  ['In stap 6 wordt G3P geoxideerd en ontstaat NADH. In stap 7 en 10 ontstaat ATP door substraatniveau-fosforylering. Alles telt dubbel, want er zijn twee G3P.'], { z: 'investering substraatniveau' });
D(4, 'Pyruvaatoxidatie en citroenzuurcyclus');
C('pyruvaatoxidatie', 'L7 B3', 'Pyruvaatoxidatie', 'pyruvate oxidation', 'Zet pyruvaat om in acetyl-CoA; levert per pyruvaat 1 NADH en 1 CO₂ op.',
  ['Drie stappen: CO₂ afsplitsen, de rest oxideren (NADH) en co-enzym A koppelen. Het pyruvaatdehydrogenasecomplex doet alle drie.', 'In eukaryoten gebeurt dit in de mitochondriale matrix. Pyruvaat gaat naar binnen via cotransport met H⁺.'], { z: 'acetylcoa czc glycolyse' });
C('acetylcoa', 'L7 B3', 'Acetyl-CoA', 'acetyl coenzyme A', 'Verbinding van een C2-groep met co-enzym A; startstof van de citroenzuurcyclus.',
  ['De binding is energierijk. Ook vetzuren en sommige aminozuren worden tot deze stof afgebroken.'], { z: 'pyruvaatoxidatie czc betaoxidatie' });
C('czc', 'L7 B3', 'Citroenzuurcyclus', 'citric acid cycle (Krebs cycle)', 'Kringloop van acht stappen die de acetylgroep volledig oxideert tot CO₂ en NADH en FADH₂ maakt.',
  ['Per acetyl-CoA: 3 NADH (stap 3, 4 en 8), 1 FADH₂ (stap 6), 1 ATP of GTP (stap 5) en 2 CO₂ (stap 3 en 4).', 'Start: acetyl-CoA (C2) + oxaalacetaat (C4) → citraat (C6). Aan het eind is oxaalacetaat weer terug.', 'Per glucose loopt de cyclus twee keer.'], { m: 'De cyclus levert ook bouwstenen, zoals alfa-ketoglutaraat en oxaalacetaat (aminozuren) en succinyl-CoA (heem). Tekort aan oxaalacetaat vult de cel aan door CO₂ aan pyruvaat of PEP te koppelen.', z: 'oxaalacetaat acetylcoa etk glyoxylaat' });
C('oxaalacetaat', 'L7 B3', 'Oxaalacetaat', 'oxaloacetate', 'C4-verbinding die de acetylgroep opvangt en aan het eind van de citroenzuurcyclus weer ontstaat.',
  ['Zonder deze stof stopt de cyclus. Hij is dus nodig, maar wordt niet verbruikt.'], { z: 'czc' });
C('glyoxylaat', 'B3', 'Glyoxylaatcyclus', 'glyoxylate cycle', 'Variant van de citroenzuurcyclus waarmee microben kunnen groeien op C2-stoffen zoals acetaat.',
  ['Twee extra enzymen, isocitraatlyase en malaatsynthase, omzeilen de stappen waarin CO₂ verloren gaat. Zo blijft er oxaalacetaat over voor biosynthese.'], { z: 'czc oxaalacetaat' });
D(4, 'Oxidatieve fosforylering');
C('oxfos', 'L7 B3', 'Oxidatieve fosforylering', 'oxidative phosphorylation', 'ATP maken met de energie van elektronentransport en een protongradiënt.',
  ['Het bestaat uit twee delen: de elektronentransportketen en chemiosmose. Samen leveren ze ongeveer 90% van het ATP.'], { z: 'etk chemiosmose substraatniveau' });
C('etk', 'L7 B3', 'Elektronentransportketen', 'electron transport chain', 'Reeks eiwitcomplexen in een membraan die elektronen stapsgewijs doorgeven en daarbij H⁺ pompen.',
  ['NADH geeft zijn elektronen af bij complex I, FADH₂ bij complex II. Daarom levert FADH₂ minder op: complex I wordt overgeslagen.', 'Aan het eind neemt O₂ de elektronen op en ontstaat H₂O. De keten maakt zelf geen ATP.', 'In eukaryoten zit hij in het binnenmembraan van het mitochondrion.'], { m: 'In bacteriën zit hij in het cytoplasmamembraan. Per NADH (2 e⁻) gaan er 10 H⁺ naar buiten: 4 bij complex I, 4 bij III (Q-cyclus) en 2 bij IV. Complex II pompt niet.', z: 'chinon cytochroom pmf mitochondrion' });
C('cytochroom', 'L7 B3', 'Cytochroom', 'cytochrome', 'Elektronendragend eiwit met een heemgroep waarin een ijzeratoom wisselt tussen Fe²⁺ en Fe³⁺.',
  ['Cytochromen dragen alleen elektronen, geen protonen. Aan het eind van de keten geeft cytochroom a₃ ze aan O₂.'], { m: 'Ook ijzer-zwaveleiwitten dragen alleen elektronen. Hun ijzer zit niet in heem maar in clusters met zwavel.', z: 'etk chinon' });
C('chinon', 'L7 B3', 'Ubichinon (Q)', 'ubiquinone / coenzyme Q', 'Kleine, hydrofobe elektronendrager die vrij door het membraan beweegt; geen eiwit.',
  ['Hij neemt elektronen aan van complex I en II en brengt ze naar complex III.'], { m: 'Flavoproteïnen en chinonen nemen 2 e⁻ én 2 H⁺ op, maar geven alleen elektronen door. De protonen komen aan de buitenkant vrij.', z: 'etk cytochroom' });
C('pmf', 'L7 B2 B3', 'Proton motive force', 'proton motive force', 'Elektrochemische gradiënt van H⁺ over een membraan; opgeslagen energie.',
  ['In mitochondriën is de concentratie H⁺ hoog in de intermembraanruimte en laag in de matrix. H⁺ stroomt terug via ATP-synthase.'], { m: 'In bacteriën zijn de protonen buiten en OH⁻ binnen, zoals bij een geladen batterij. De gradiënt drijft ook transport en de flagel aan, niet alleen ATP-synthase.', z: 'chemiosmose flagel etk' });
C('chemiosmose', 'L7 B3', 'Chemiosmose', 'chemiosmosis', 'Energie van een H⁺-gradiënt gebruiken voor werk in de cel, zoals ATP-synthese.',
  ['Dit koppelt de elektronentransportketen aan het maken van ATP. Het gebeurt in mitochondriën, chloroplasten en prokaryoten.'], { z: 'pmf atpsynthase' });
C('atpsynthase', 'L7 B3', 'ATP-synthase', 'ATP synthase', 'Enzymcomplex dat als een draaiende motor ATP maakt terwijl H⁺ erdoorheen stroomt.',
  ['Vier delen: rotor, stator, inwendige staaf (internal rod) en katalytische kop (catalytic knob). H⁺ gaat via de stator de rotor in, die draait. De staaf draait mee en activeert de katalytische plaatsen in de kop.'], { m: 'Brock noemt de delen F₁ (in het cytoplasma, maakt ATP) en F₀ (in het membraan, vervoert H⁺). Bij E. coli kost één ATP ongeveer 3,3 H⁺. Het enzym werkt ook omgekeerd: strikt gistende bacteriën splitsen ATP om een protongradiënt te maken.', z: 'chemiosmose pmf flagel' });
D(4, 'Zonder zuurstof');
C('gisting', 'L5 B3', 'Fermentatie (gisting)', 'fermentation', 'ATP maken zonder elektronentransportketen, waarbij pyruvaat of een afgeleide de elektronen van NADH opneemt.',
  ['Het doel van de extra stappen is NAD⁺ terugwinnen, zodat de glycolyse door kan. De opbrengst is 2 ATP per glucose, uit de glycolyse.', 'Bij celademhaling is dat ongeveer 16 keer zoveel.'], { m: 'Twee eisen gelden altijd: energie vastleggen (substraatniveau) en redoxbalans. De producten worden uitgescheiden.', z: 'alcohol melkzuur anaeroob' });
C('alcohol', 'L5 B3', 'Alcoholische gisting', 'alcohol fermentation', 'Pyruvaat wordt in twee stappen ethanol, waarbij CO₂ vrijkomt.',
  ['Eerst splitst CO₂ af en ontstaat aceetaldehyde. Daarna reduceert NADH dit tot ethanol. Gist doet dit; we gebruiken het voor brood, bier en wijn.', 'Netto: glucose + 2 ADP + 2 Pi → 2 ethanol + 2 CO₂ + 2 ATP + 2 H₂O.'], { z: 'gisting melkzuur' });
C('melkzuur', 'L5 B3', 'Melkzuurgisting', 'lactic acid fermentation', 'NADH reduceert pyruvaat direct tot lactaat, zonder dat er CO₂ vrijkomt.',
  ['Bacteriën maken zo yoghurt en kaas. Ook spiercellen doen dit bij zuurstoftekort.', 'Netto: glucose + 2 ADP + 2 Pi → 2 lactaat + 2 ATP + 2 H₂O.'], { m: 'Melkzuurbacteriën zijn ook de veroorzakers van tandbederf.', z: 'gisting plaque' });
C('anaeroob', 'L5 B3', 'Anaerobe ademhaling', 'anaerobic respiration', 'Ademhaling mét elektronentransportketen, maar met een andere eindacceptor dan O₂.',
  ['Voorbeelden van acceptoren zijn nitraat en sulfaat. Dit is iets anders dan gisting: daar is geen elektronentransportketen.'], { m: 'De opbrengst is lager dan met O₂, omdat het verschil in reductiepotentiaal kleiner is. E. coli gebruikt eerst O₂ en schakelt pas over op nitraat als O₂ ontbreekt.', z: 'gisting etk redoxpotentiaal' });
D(4, 'Andere brandstoffen');
C('betaoxidatie', 'L5', 'Bèta-oxidatie en deaminering', 'beta oxidation / deamination', 'Afbraak van vetzuren tot C2-stukken, en het verwijderen van de aminogroep van aminozuren vóór verbranding.',
  ['Vetzuren leveren acetyl-CoA, NADH en FADH₂. Per gram geeft vet meer dan twee keer zoveel ATP als koolhydraat.', 'De stikstof van aminozuren verlaat het lichaam als bijvoorbeeld ureum.'], { z: 'acetylcoa triglyceride' });

L('fasen', 'ademhaling', 'Fasen van de celademhaling', true, [['Glycolyse', 'cytoplasma'], ['Pyruvaatoxidatie', 'matrix, maakt acetyl-CoA'], ['Citroenzuurcyclus', 'matrix, maakt CO₂ en elektronendragers'], ['Elektronentransport en chemiosmose', 'binnenmembraan']], 'L5 L7');
L('prokplek', 'ademhaling', 'Plaats van de processen in een prokaryoot', false, [['Glycolyse en citroenzuurcyclus', 'in het cytoplasma'], ['Elektronentransport', 'in het cytoplasmamembraan'], ['Ophoping van H⁺', 'buiten de cel']], 'L7 B3');
L('opbr', 'czc', 'Opbrengst van de citroenzuurcyclus per acetyl-CoA', false, [['3 NADH', 'stap 3, 4 en 8'], ['1 FADH₂', 'stap 6'], ['1 GTP of ATP', 'stap 5'], ['2 CO₂', 'stap 3 en 4']], 'L7');
L('pyrst', 'pyruvaatoxidatie', 'Stappen van pyruvaatoxidatie', true, [['CO₂ afsplitsen', 'decarboxylatie'], ['Oxidatie', 'NAD⁺ wordt NADH'], ['Co-enzym A binden', 'er ontstaat acetyl-CoA']], 'L7');
L('synth', 'atpsynthase', 'Onderdelen van ATP-synthase', false, [['Stator', 'verankerd in het membraan, met H⁺-kanaal'], ['Rotor', 'draait door de H⁺-stroom'], ['Inwendige staaf', 'draait mee en steekt in de kop'], ['Katalytische kop', 'maakt ATP uit ADP en Pi']], 'L7');
L('etkv', 'etk', 'Weg van elektronen vanaf NADH', true, [['NADH', ''], ['Complex I', ''], ['Ubichinon (Q)', ''], ['Complex III', ''], ['Cytochroom c', ''], ['Complex IV', ''], ['O₂', 'wordt H₂O']]);
L('hpomp', 'etk', 'H⁺ gepompt per 2 elektronen', false, [['Complex I', '4 H⁺'], ['Complex II', '0 H⁺, pompt niet'], ['Complex III', '4 H⁺ via de Q-cyclus'], ['Complex IV', '2 H⁺']], 'B3');
L('zonder', 'gisting', 'Vergelijk de drie routes', false, [['Aerobe ademhaling', 'eindacceptor O₂'], ['Anaerobe ademhaling', 'andere eindacceptor, wel elektronentransport'], ['Gisting', 'organische eindacceptor, geen elektronentransport']]);

F('glycolyse', 'Wat is de netto-opbrengst van de glycolyse per glucose?', ['2 ATP en 2 NADH', '4 ATP en 2 NADH', '2 ATP en 2 FADH₂', '36 ATP']);
F('glycolyse', 'Waar vindt de glycolyse plaats?', ['In het cytoplasma', 'In de mitochondriale matrix', 'In het binnenmembraan', 'In de kern']);
F('investering', 'In welke stappen van de glycolyse wordt ATP verbruikt?', ['1 en 3', '7 en 10', '1 en 6', '2 en 5'], 'L5');
F('opbrengstfase', 'In welke stap van de glycolyse ontstaat NADH?', ['Stap 6', 'Stap 1', 'Stap 7', 'Stap 10'], 'L5');
F('pyruvaatoxidatie', 'Hoeveel CO₂ komt er per glucose vrij bij de pyruvaatoxidatie?', ['2', '1', '4', '6'], 'L7');
F('czc', 'Hoeveel NADH levert de citroenzuurcyclus per glucose?', ['6', '3', '8', '10'], 'L7');
F('czc', 'Hoeveel C-atomen heeft citraat?', ['6', '4', '5', '2']);
F('czc', 'Hoeveel NADH ontstaat er per pyruvaat tot en met de citroenzuurcyclus?', ['4', '3', '1', '5'], 'L7');
F('etk', 'Waarom levert FADH₂ minder ATP op dan NADH?', ['De elektronen komen pas bij complex II binnen', 'FADH₂ draagt maar 1 elektron', 'FADH₂ kan het membraan niet bereiken', 'FADH₂ geeft elektronen aan ATP-synthase']);
F('etk', 'Wat is de rol van O₂ in de celademhaling?', ['Laatste elektronenacceptor', 'Bron van de O in CO₂', 'Brandstof', 'Protonenpomp']);
F('atpopbrengst', 'Hoeveel ATP levert één glucose maximaal volgens les 7/8 (hart/lever)?', ['32', '38', '28', '36'], 'L7');
F('atpopbrengst', 'Hoeveel ATP noemt Brock voor aerobe ademhaling van één glucose?', ['38', '32', '30', '2'], 'B3');
F('atpopbrengst', 'Hoeveel H⁺ zijn er per ATP nodig volgens les 7/8?', ['4', '10', '6', '1'], 'L7');
F('atpsynthase', 'Hoeveel H⁺ kost één ATP bij E. coli volgens Brock?', ['Ongeveer 3,3', 'Ongeveer 10', 'Ongeveer 1', 'Ongeveer 6'], 'B3');
F('atpsynthase', 'Waarom hebben strikt gistende bacteriën toch ATP-synthase?', ['Omgekeerd gebruikt maakt het een protongradiënt', 'Ze gebruiken het voor glycolyse', 'Het is altijd kapot', 'Het maakt NADH'], 'B3');
F('gisting', 'Waarom is gisting nodig nadat de glycolyse klaar is?', ['Om NAD⁺ terug te winnen', 'Om extra ATP te maken', 'Om CO₂ te binden', 'Om O₂ te maken']);
F('melkzuur', 'Welk gas komt vrij bij melkzuurgisting?', ['Geen', 'CO₂', 'O₂', 'H₂']);
F('anaeroob', 'Wat is het verschil tussen anaerobe ademhaling en gisting?', ['Bij anaerobe ademhaling is er wel een elektronentransportketen', 'Gisting gebruikt nitraat', 'Anaerobe ademhaling levert 2 ATP', 'Er is geen verschil']);
F('glyoxylaat', 'Op welk type stof kunnen microben groeien dankzij de glyoxylaatcyclus?', ['C2-stoffen zoals acetaat', 'Alleen glucose', 'Methaan', 'CO₂']);
F('cytochroom', 'Welke dragers vervoeren alleen elektronen?', ['Cytochromen en ijzer-zwaveleiwitten', 'Flavoproteïnen en chinonen', 'NADH en FADH₂', 'Alle dragers'], 'B3');
