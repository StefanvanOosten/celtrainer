/* Domein 2: energie en enzymen (Campbell H6, Brock 3.1-3.5) */
D(2, 'Metabolisme');
C('metabolisme', 'L2 B3', 'Metabolisme', 'metabolism', 'Alle chemische reacties in een cel of organisme samen.',
  ['Reacties zijn geordend in routes, waarbij elke stap een eigen enzym heeft. Katabolisme breekt af en levert energie. Anabolisme bouwt op en kost energie.'], { m: 'Brock voegt toe dat elke cel naast energie ook reducerend vermogen (een bron van elektronen) en een koolstofbron nodig heeft.', z: 'katabolisme anabolisme reducerend' });
C('katabolisme', 'L2 B3', 'Katabolisme', 'catabolism', 'Afbraak van complexe moleculen tot eenvoudigere, waarbij energie vrijkomt.',
  ['Celademhaling is het belangrijkste voorbeeld. De vrijgekomen energie wordt deels vastgelegd in ATP.'], { z: 'anabolisme metabolisme' });
C('anabolisme', 'L2 B3', 'Anabolisme', 'anabolism', 'Opbouw van complexe moleculen uit eenvoudige bouwstenen; kost energie.',
  ['Voorbeelden zijn de synthese van eiwitten uit aminozuren en fotosynthese. ATP koppelt de energie van afbraak aan opbouw.'], { z: 'katabolisme koppeling' });
D(2, 'Energieleer');
C('energievormen', 'L2', 'Kinetische en potentiële energie', 'kinetic and potential energy', 'Energie van beweging tegenover energie die in plaats of structuur ligt opgeslagen.',
  ['Warmte is kinetische energie van moleculen. Chemische energie is potentiële energie die bij een reactie kan vrijkomen.'], { z: 'hoofdwet1' });
C('hoofdwet1', 'L2 B3', 'Eerste hoofdwet', 'first law of thermodynamics', 'Energie kan worden omgezet en overgedragen, maar niet ontstaan of verdwijnen.',
  ['Een cel maakt dus geen energie, maar zet energie uit de omgeving om in een bruikbare vorm.'], { z: 'hoofdwet2' });
C('hoofdwet2', 'L2', 'Tweede hoofdwet', 'second law of thermodynamics', 'Bij elke energieomzetting neemt de entropie (wanorde) van het heelal toe.',
  ['Een deel van de energie gaat altijd verloren als warmte. Een cel kan wel orde scheppen, zolang de omgeving maar meer wanorde krijgt.'], { z: 'hoofdwet1 deltag' });
C('deltag', 'L2 B3', 'Vrije energie (ΔG)', 'free energy change', 'Het deel van de energie dat arbeid kan verrichten; de verandering is eindtoestand min begintoestand.',
  ['ΔG = G(eind) − G(begin). Is ΔG negatief, dan kan de reactie spontaan verlopen. ΔG = ΔH − TΔS moet je begrijpen, niet uit het hoofd kennen.', 'Spontaan zegt niets over de snelheid. Bij evenwicht is ΔG nul en kan een systeem geen arbeid leveren. Een levende cel is dus nooit in evenwicht.'], { m: 'Brock rekent met ΔG°′ (standaardomstandigheden, pH 7) in kJ. Je berekent het uit vormingsenergieën (producten min reactanten) of uit redoxpotentialen: ΔG°′ = −nFΔE°′.', z: 'exergoon endergoon redoxpotentiaal' });
C('exergoon', 'L2 B3', 'Exergone reactie', 'exergonic reaction', 'Reactie waarbij vrije energie vrijkomt; ΔG is negatief.',
  ['Zo’n reactie verloopt spontaan. Celademhaling is sterk exergoon: ongeveer −686 kcal per mol glucose (rond −2870 kJ).'], { z: 'endergoon deltag' });
C('endergoon', 'L2 B3', 'Endergone reactie', 'endergonic reaction', 'Reactie die vrije energie opneemt; ΔG is positief.',
  ['Zo’n reactie verloopt niet spontaan. De cel laat hem toch verlopen door hem te koppelen aan een exergone reactie.'], { z: 'exergoon koppeling' });
D(2, 'ATP');
C('atp', 'L2 L5 B3', 'ATP', 'adenosine triphosphate', 'Energiedrager van de cel: ribose met adenine en drie fosfaatgroepen.',
  ['Bij hydrolyse tot ADP en Pi komt −7,3 kcal/mol vrij (standaardomstandigheden). De drie negatief geladen fosfaatgroepen stoten elkaar af, dus het molecuul is instabiel.', 'De energie komt niet uit het breken van de binding zelf, maar doordat de producten een lagere vrije energie hebben.', 'De cel maakt ATP continu opnieuw uit ADP en Pi, met energie uit katabolisme.'], { m: 'In kJ: ΔG°′ = −31,8 kJ/mol. Andere energierijke stoffen zijn fosfo-enolpyruvaat (PEP), 1,3-bisfosfoglyceraat en acetyl-CoA.', z: 'koppeling fosforylering' });
C('koppeling', 'L2 L5 B3', 'Energiekoppeling', 'energy coupling', 'Een exergoon proces gebruiken om een endergoon proces te laten verlopen, meestal via ATP.',
  ['Voorbeeld: glutaminezuur + NH₃ → glutamine kost energie. ATP fosforyleert eerst glutaminezuur, waarna ammoniak de fosfaatgroep verdringt. Samen is de reactie exergoon.'], { z: 'atp fosforylering' });
C('fosforylering', 'L2 L5', 'Fosforylering', 'phosphorylation', 'Overdracht van een fosfaatgroep, vaak van ATP, op een ander molecuul.',
  ['Het ontvangende molecuul wordt reactiever of verandert van vorm. ATP drijft zo chemische arbeid en transport aan. Motoreiwitten binden ATP eerst niet-covalent.'], { z: 'atp koppeling substraatniveau' });
D(2, 'Enzymen');
C('enzym', 'L2 B3', 'Enzym', 'enzyme', 'Biologische katalysator, meestal een eiwit, die een reactie versnelt zonder zelf verbruikt te worden.',
  ['Een enzym verlaagt de activeringsenergie. Het verandert de ΔG en het evenwicht niet. Enkele RNA-moleculen kunnen ook katalyseren (ribozymen).'], { z: 'activeringsenergie actiefcentrum' });
C('activeringsenergie', 'L2 B3', 'Activeringsenergie', 'activation energy', 'De energie die nodig is om een reactie op gang te brengen.',
  ['Moleculen moeten eerst een instabiele overgangstoestand bereiken. Een enzym verlaagt deze drempel, zodat de reactie bij lichaamstemperatuur snel genoeg gaat.'], { z: 'enzym' });
C('actiefcentrum', 'L2 B3', 'Actief centrum', 'active site', 'Holte in een enzym waar het substraat bindt en wordt omgezet.',
  ['De vorm past bij het substraat, vandaar de specificiteit. Na de reactie laat het product los en is het enzym weer vrij.'], { z: 'inducedfit enzym' });
C('inducedfit', 'L2', 'Induced fit', 'induced fit', 'Het enzym verandert iets van vorm als het substraat bindt, zodat het nauwer aansluit.',
  ['Daardoor komen de juiste chemische groepen op de goede plek. Dit model is nauwkeuriger dan het oude sleutel-slotmodel.'], { z: 'actiefcentrum' });
C('cofactor', 'L2 B3', 'Cofactor en co-enzym', 'cofactor / coenzyme', 'Niet-eiwit hulpstof die een enzym nodig heeft; is die organisch, dan spreek je van een co-enzym.',
  ['Voorbeelden zijn metaalionen (zink, ijzer) en vitamines of stoffen die daarvan zijn afgeleid, zoals NAD⁺.'], { m: 'Brock maakt nog een onderscheid: een prosthetische groep zit stevig en blijvend aan het enzym vast (bijv. heem), een co-enzym bindt los en tijdelijk (bijv. NAD⁺).', z: 'enzym nad' });
C('enzymoptimum', 'L2', 'Optimum van een enzym', 'optimal conditions', 'De temperatuur en pH waarbij de activiteit het hoogst is.',
  ['Boven de optimale temperatuur daalt de snelheid scherp door denaturatie. Pepsine in de maag werkt het best rond pH 2, trypsine in de darm rond pH 8.'], { z: 'denaturatie enzym' });
D(2, 'Redox en elektronendragers');
C('redox', 'L5 B3', 'Redoxreactie', 'redox reaction', 'Reactie waarbij elektronen van de ene stof naar de andere gaan.',
  ['Oxidatie is elektronen verliezen, reductie is elektronen opnemen. De elektronendonor (reductor) wordt geoxideerd, de elektronenacceptor (oxidator) wordt gereduceerd.', 'Ezelsbrug: OIL RIG, Oxidation Is Loss, Reduction Is Gain.', 'Bij celademhaling wordt glucose geoxideerd tot CO₂ en O₂ gereduceerd tot H₂O.'], { m: 'Brock schrijft een redoxkoppel als geoxideerd/gereduceerd, bijvoorbeeld CO₂/glucose of ½O₂/H₂O.', z: 'halfreactie nad redoxpotentiaal' });
C('halfreactie', 'L5 B3', 'Halfreactie', 'half reaction', 'Eén helft van een redoxreactie: alleen de oxidatie of alleen de reductie, met de elektronen erbij.',
  ['Kloppend maken in vier stappen: eerst C, dan O met H₂O, dan H met H⁺ en als laatste de lading met e⁻.', 'Voorbeeld: C₆H₁₂O₆ + 6 H₂O → 6 CO₂ + 24 H⁺ + 24 e⁻.', 'Oefen dit met de oefenvorm Rekenen.'], { z: 'redox' });
C('nad', 'L5 B3', 'NAD⁺/NADH', 'nicotinamide adenine dinucleotide', 'Co-enzym dat elektronen vervoert: het neemt 2 elektronen en 1 proton op van een brandstofmolecuul.',
  ['NAD⁺ + 2 e⁻ + 2 H⁺ → NADH + H⁺. Dehydrogenasen verzorgen deze overdracht.', 'NADH brengt de elektronen naar de elektronentransportketen. FADH₂ doet hetzelfde, maar levert minder energie op.'], { m: 'E°′ van NAD⁺/NADH is −0,32 V, dus NADH is een goede elektronendonor. NADPH lijkt erop, maar wordt vooral voor anabolisme gebruikt.', z: 'redox etk' });
C('redoxpotentiaal', 'B3', 'Reductiepotentiaal', 'reduction potential (E°′)', 'Maat in volt voor de neiging van een stof om elektronen op te nemen.',
  ['Hoe negatiever, hoe beter een stof elektronen afstaat. Hoe positiever, hoe beter hij ze opneemt. ½O₂/H₂O heeft +0,82 V en is een heel sterke acceptor.', 'In de redoxtoren vallen elektronen van boven (negatief) naar beneden (positief). Hoe dieper de val, hoe meer energie: ΔG°′ = −nFΔE°′, met F = 96,5 kJ/V·mol.'], { z: 'redox deltag anaeroob' });
C('reducerend', 'B3', 'Reducerend vermogen', 'reducing power', 'Het vermogen om elektronen te leveren voor reacties in de cel.',
  ['Een cel heeft zowel vrije energie (ATP) als elektronen (bijv. NADH of NADPH) nodig. Beide zijn onmisbaar voor biosynthese.'], { z: 'nad anabolisme' });
C('substraatniveau', 'L5 B3', 'Substraatniveau-fosforylering', 'substrate-level phosphorylation', 'ATP maken doordat een enzym een fosfaatgroep rechtstreeks van een energierijk substraat op ADP overzet.',
  ['Dit gebeurt in de glycolyse en in de citroenzuurcyclus. Er is geen membraan of protongradiënt voor nodig.'], { m: 'Bij gisting is dit de enige manier waarop een cel ATP maakt.', z: 'oxfos glycolyse gisting' });

L('halfst', 'halfreactie', 'Stappen om een halfreactie kloppend te maken', true, [['C kloppend maken', 'met coëfficiënten'], ['O kloppend maken', 'met H₂O'], ['H kloppend maken', 'met H⁺'], ['Lading kloppend maken', 'met e⁻']]);
L('ezels', 'redox', 'Redoxbegrippen', false, [['Oxidatie', 'verlies van elektronen'], ['Reductie', 'opname van elektronen'], ['Elektronendonor', 'wordt zelf geoxideerd'], ['Elektronenacceptor', 'wordt zelf gereduceerd']]);
L('energiebeh', 'oxfos', 'Drie manieren om energie vast te leggen in ATP', false, [['Substraatniveau-fosforylering', 'fosfaat direct van een energierijke stof'], ['Oxidatieve fosforylering', 'protongradiënt door ademhaling'], ['Fotofosforylering', 'protongradiënt door licht']], 'B3');
L('enzcyc', 'actiefcentrum', 'Kringloop van een enzym', true, [['Substraat bindt', 'in het actieve centrum'], ['Enzym-substraatcomplex', 'induced fit'], ['Omzetting', 'substraat wordt product'], ['Product laat los', 'enzym is weer beschikbaar']]);

F('deltag', 'Een reactie heeft een negatieve ΔG. Wat weet je dan?', ['Hij kan spontaan verlopen', 'Hij verloopt snel', 'Hij kost energie', 'Hij is in evenwicht']);
F('deltag', 'Wat is ΔG bij evenwicht?', ['0', 'Maximaal positief', 'Maximaal negatief', 'Gelijk aan de activeringsenergie']);
F('deltag', 'Welke formule koppelt vrije energie aan redoxpotentialen?', ['ΔG°′ = −nFΔE°′', 'ΔG°′ = nF/ΔE°′', 'ΔG°′ = −RT/nF', 'ΔG°′ = ΔE°′ − nF'], 'B3');
F('atp', 'Hoeveel vrije energie komt vrij bij hydrolyse van 1 mol ATP onder standaardomstandigheden?', ['7,3 kcal', '73 kcal', '686 kcal', '0,73 kcal'], 'L2 L5');
F('atp', 'Wat is ΔG°′ van ATP-hydrolyse volgens Brock?', ['−31,8 kJ/mol', '−318 kJ/mol', '+31,8 kJ/mol', '−7,3 kJ/mol'], 'B3');
F('enzym', 'Wat verandert een enzym aan een reactie?', ['De activeringsenergie', 'De ΔG', 'De ligging van het evenwicht', 'De energie van de producten']);
F('cofactor', 'Wat is het verschil tussen een prosthetische groep en een co-enzym?', ['Een prosthetische groep zit blijvend vast, een co-enzym bindt los', 'Een prosthetische groep is een eiwit', 'Een co-enzym is altijd een metaalion', 'Er is geen verschil'], 'B3');
F('redox', 'Welke stof wordt geoxideerd bij celademhaling?', ['Glucose', 'Zuurstof', 'Water', 'CO₂']);
F('halfreactie', 'Hoeveel elektronen komen vrij bij volledige oxidatie van één glucose tot CO₂?', ['24', '12', '6', '36']);
F('halfreactie', 'Hoeveel elektronen komen vrij bij oxidatie van glucose tot 2 pyruvaat?', ['4', '2', '24', '8'], 'L5');
F('nad', 'Wat ontstaat er als NAD⁺ 2 e⁻ en 2 H⁺ opneemt?', ['NADH + H⁺', 'NADH₂', 'NADPH', 'NAD⁺ + H₂']);
F('redoxpotentiaal', 'Welk koppel is de sterkste elektronenacceptor?', ['½O₂/H₂O (+0,82 V)', 'NAD⁺/NADH (−0,32 V)', 'CO₂/glucose (−0,43 V)', 'NO₃⁻/NO₂⁻ (+0,42 V)']);
F('reducerend', 'Wat heeft een cel naast ATP nodig om celmateriaal op te bouwen?', ['Elektronen, bijvoorbeeld uit NADPH', 'Altijd zuurstof', 'Altijd licht', 'Een celkern']);
