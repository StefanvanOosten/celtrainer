/* Domein 9-12: Brock H4 (4.6-4.19), 8.11, 24, 25, 28.5-28.7 */
D(9, 'Groei van populaties');
C('binair', 'B4', 'Binaire deling', 'binary fission', 'Eén cel groeit tot dubbele lengte en splitst via een septum in twee gelijke dochtercellen.',
  ['Elke dochtercel krijgt een kopie van het chromosoom en genoeg ribosomen en eiwitten om zelfstandig te leven.'], { z: 'generatietijd knopvorming' });
C('generatietijd', 'B4', 'Generatietijd', 'generation time', 'De tijd waarin een populatie verdubbelt.',
  ['g = t/n. Het aantal generaties volgt uit N = N₀ · 2ⁿ, dus n = 3,3 · (log N − log N₀).', 'E. coli haalt onder ideale omstandigheden ongeveer 20 minuten. Op een semilogaritmische grafiek is de helling 0,301/g.'], { z: 'exponentieel groeicurve' });
C('exponentieel', 'B4', 'Exponentiële groei', 'exponential growth', 'Groei waarbij het aantal cellen in gelijke tijdstappen steeds verdubbelt.',
  ['Op een logaritmische as geeft dit een rechte lijn. Eerst lijkt het langzaam te gaan, daarna gaat het explosief. Daarom bederft oude melk ineens snel.'], { z: 'generatietijd groeicurve' });
C('groeicurve', 'B4', 'Groeicurve', 'growth curve', 'Verloop van een batchcultuur in vier fasen: lag, exponentieel, stationair en afsterving.',
  ['Lag: de cellen passen zich aan. Stationair: netto geen groei meer, door gebrek aan voedsel of ophoping van afval. Afsterving: meer cellen sterven dan er bijkomen.', 'Een actieve cultuur in hetzelfde verse medium heeft nauwelijks een lagfase.'], { z: 'exponentieel chemostaat' });
C('chemostaat', 'B4', 'Chemostaat', 'chemostat', 'Continue kweek waarin vers medium in hetzelfde tempo wordt toegevoerd als cultuur wordt afgevoerd.',
  ['De verdunningssnelheid bepaalt de groeisnelheid. De concentratie van de beperkende voedingsstof bepaalt de opbrengst.', 'Is de verdunning te snel, dan spoelen de cellen weg (washout). Cellen blijven wekenlang in de exponentiële fase.'], { z: 'groeicurve' });
C('biofilm', 'B4 B25', 'Biofilm', 'biofilm', 'Gemeenschap van cellen in een plakkerige matrix van polysachariden, vastgehecht aan een oppervlak.',
  ['Vrij zwevende groei heet planktonisch, vastzittende groei sessiel.', 'Cellen in een biofilm zijn beter beschermd tegen antibiotica en afweer. Voorbeelden: tandplak, katheters en longinfecties met Pseudomonas aeruginosa bij taaislijmziekte.'], { z: 'plaque kapsel resistentie' });
C('knopvorming', 'B4', 'Andere manieren van delen', 'budding, hyphae, multiple fission', 'Alternatieven voor binaire deling, zoals knopvorming en groei in draden.',
  ['Knopvorming geeft ongelijke cellen: bij Caulobacter blijft de gesteelde moedercel zitten en zwemt de dochtercel weg.', 'Actinomyceten zoals Streptomyces groeien aan de punt van hyfen en vormen arthrosporen door meervoudige deling.'], { z: 'binair endospore' });
D(9, 'Temperatuur');
C('kardinaal', 'B4', 'Kardinale temperaturen', 'cardinal temperatures', 'Het minimum, optimum en maximum waarbij een organisme groeit.',
  ['Het optimum ligt dichter bij het maximum dan bij het minimum. Het maximum wordt bepaald door denaturatie, het minimum door een stug membraan.', 'E. coli: minimum 8 °C, optimum 39 °C, maximum 48 °C.'], { z: 'mesofiel denaturatie vloeibaarheid' });
C('mesofiel', 'B4', 'Mesofiel', 'mesophile', 'Organisme met een groeioptimum bij gematigde temperatuur, zoals in het lichaam van warmbloedigen.',
  ['E. coli is het standaardvoorbeeld. Vrijwel alle ziekteverwekkers van de mens horen in deze groep.'], { z: 'psychrofiel thermofiel kardinaal' });
C('psychrofiel', 'B4', 'Psychrofiel', 'psychrophile', 'Koudeminnaar: optimum 15 °C of lager, maximum onder 20 °C, minimum 0 °C of lager.',
  ['Een psychrotolerante soort groeit ook bij 0 °C, maar heeft een optimum van 20–40 °C. Die vind je in de koelkast.', 'Aanpassingen: enzymen met meer alfa-helix en minder zwakke bindingen, veel onverzadigde vetzuren, koudeschokeiwitten en antivriesstoffen.'], { z: 'vloeibaarheid thermofiel' });
C('thermofiel', 'B4', 'Thermofiel en hyperthermofiel', 'thermophile and hyperthermophile', 'Warmteminnaars: optimum boven 45 °C, respectievelijk boven 80 °C.',
  ['Hyperthermofielen zijn vooral Archaea. Aanpassingen: hittestabiele eiwitten (meer ionbindingen, sterk hydrofobe kern), veel verzadigde vetzuren of een lipide-monolaag.', 'Toepassing: Taq-polymerase voor PCR.'], { z: 'archaeamembraan psychrofiel' });
D(9, 'pH, zout en zuurstof');
C('acidofiel', 'B4', 'Acidofiel, neutrofiel en alkalifiel', 'acidophile, neutrophile, alkaliphile', 'Indeling naar optimale pH: onder 5,5, tussen 5,5 en 7,9, of 8 en hoger.',
  ['De pH binnen de cel blijft altijd redelijk neutraal (5–9). Echte zuurminnaars hebben H⁺ nodig om hun membraan stabiel te houden.', 'Bacillus firmus, een alkalifiel, gebruikt Na⁺ in plaats van H⁺ voor transport en zijn flagel.', 'Een buffer in het medium houdt de pH constant.'], { z: 'extremofiel pmf' });
C('wateractiviteit', 'B4', 'Wateractiviteit', 'water activity (aw)', 'Maat van 0 tot 1 voor hoeveel water vrij beschikbaar is.',
  ['Zuiver water heeft 1, zeewater 0,98. Zout en suiker verlagen de waarde, en daarmee conserveer je voedsel.'], { z: 'osmose halofiel' });
C('halofiel', 'B4', 'Halofiel, halotolerant en xerofiel', 'halophile, halotolerant, xerophile', 'Zoutminnend, zoutverdragend en droogteminnend.',
  ['Een halofiel heeft NaCl echt nodig, een halotolerante soort niet. Extreem halofielen groeien bij 15–30% NaCl. Staphylococcus aureus is halotolerant en leeft op zoute huid.'], { z: 'wateractiviteit compatibel' });
C('compatibel', 'B4', 'Compatibele stof', 'compatible solute', 'Onschadelijke stof die een cel ophoopt om water binnen te houden in een zout of droog milieu.',
  ['Voorbeelden: glycinebetaïne, trehalose en glycerol. Extreem halofiele Archaea gebruiken KCl.'], { z: 'halofiel osmose' });
C('zuurstofklasse', 'B4', 'Zuurstofklassen', 'oxygen classes', 'Indeling van microben naar hun behoefte aan of gevoeligheid voor O₂.',
  ['Obligaat aeroob heeft O₂ nodig. Facultatief kan met en zonder, maar groeit beter met. Micro-aerofiel wil minder dan in lucht.', 'Aerotolerant verdraagt O₂ maar gebruikt het niet. Obligaat anaeroob wordt geremd of gedood.', 'In thioglycolaatbouillon zie je dit aan de hoogte waarop ze groeien.'], { z: 'zuurstofgif anaeroob' });
C('zuurstofgif', 'B4', 'Giftige zuurstofvormen', 'toxic forms of oxygen', 'Reactieve bijproducten van O₂-reductie: superoxide, waterstofperoxide en het hydroxylradicaal.',
  ['Superoxidedismutase maakt van superoxide H₂O₂ en O₂. Katalase of peroxidase ruimt H₂O₂ op.', 'Obligaat anaeroben missen vaak deze enzymen. Sommige gebruiken superoxidereductase, waarbij geen O₂ ontstaat.', 'Katalasetest: een druppel H₂O₂ op cellen geeft belletjes (O₂).'], { z: 'zuurstofklasse peroxisoom' });

L('gcurve', 'groeicurve', 'Fasen van de groeicurve', true, [['Lagfase', 'aanpassen'], ['Exponentiële fase', 'maximale verdubbeling'], ['Stationaire fase', 'netto geen groei'], ['Afstervingsfase', 'aantal levende cellen daalt']]);
L('bfst', 'biofilm', 'Ontwikkeling van een biofilm', true, [['Hechting', 'zwevende cellen landen'], ['Kolonisatie', 'groei en productie van matrix'], ['Ontwikkeling', 'structuur en veranderd metabolisme'], ['Verspreiding', 'cellen laten los']]);
L('tempk', 'kardinaal', 'Temperatuurklassen', false, [['Psychrofielen', 'optimum ≤ 15 °C'], ['Mesofielen', 'optimum rond 39 °C'], ['Thermofielen', 'optimum > 45 °C'], ['Hyperthermofielen', 'optimum > 80 °C']]);
L('o2k', 'zuurstofklasse', 'Groei in een buis thioglycolaatbouillon', false, [['Obligaat aeroob', 'alleen bovenin'], ['Facultatief aeroob', 'overal, vooral bovenin'], ['Micro-aerofiel', 'net onder het oppervlak'], ['Aerotolerant anaeroob', 'gelijkmatig door de buis'], ['Obligaat anaeroob', 'alleen onderin']]);
L('o2enz', 'zuurstofgif', 'Enzymen tegen giftige zuurstof', false, [['Katalase', 'H₂O₂ wordt H₂O en O₂'], ['Peroxidase', 'H₂O₂ wordt H₂O met behulp van NADH'], ['Superoxidedismutase', 'superoxide wordt H₂O₂ en O₂'], ['Superoxidereductase', 'superoxide wordt H₂O₂ zonder O₂']]);

F('generatietijd', 'Een cultuur groeit in 2 uur van 10⁴ naar 8 × 10⁴ cellen. Wat is de generatietijd?', ['40 minuten', '20 minuten', '60 minuten', '15 minuten']);
F('groeicurve', 'Wanneer is er géén lagfase?', ['Bij een actieve cultuur in hetzelfde verse medium', 'Bij een oude cultuur', 'Van rijk naar arm medium', 'Na hitteschade']);
F('chemostaat', 'Wat bepaalt in een chemostaat de groeisnelheid?', ['De verdunningssnelheid', 'De kleur van het medium', 'De grootte van het vat', 'De beginhoeveelheid cellen']);
F('chemostaat', 'Wat gebeurt er als de verdunningssnelheid te hoog wordt?', ['De cellen spoelen weg', 'De cellen groeien steeds sneller', 'De dichtheid stijgt', 'Er gebeurt niets']);
F('kardinaal', 'Wat bepaalt meestal de maximumtemperatuur voor groei?', ['Denaturatie van eiwitten', 'Verstijving van het membraan', 'Gebrek aan water', 'Bevriezing']);
F('psychrofiel', 'Welke vetzuren vind je veel in het membraan van een psychrofiel?', ['Onverzadigde', 'Verzadigde', 'Lange, rechte', 'Geen vetzuren']);
F('acidofiel', 'Welke pH heeft het cytoplasma van een extreem zuurminnende microbe ongeveer?', ['Redelijk neutraal', 'Ongeveer 1', 'Ongeveer 12', 'Gelijk aan de omgeving']);
F('compatibel', 'Welke stof stapelen extreem halofiele Archaea in de cel?', ['KCl', 'NaCl', 'Glycerol', 'PHB']);
F('wateractiviteit', 'Wat is de wateractiviteit van zeewater?', ['0,98', '1,00', '0,75', '0,50']);
F('zuurstofgif', 'Welk enzym test je met een druppel H₂O₂ op cellen?', ['Katalase', 'Coagulase', 'Superoxidedismutase', 'Lysozym']);
F('zuurstofklasse', 'E. coli kan met en zonder O₂ groeien. Hoe heet dat?', ['Facultatief aeroob', 'Obligaat aeroob', 'Aerotolerant', 'Micro-aerofiel']);

D(10, 'Fysische en chemische bestrijding');
C('steriel', 'B4', 'Steriliseren en desinfecteren', 'sterilization and disinfection', 'Het eerste doodt alles, ook endosporen en virussen; het tweede richt zich op ziekteverwekkers en laat mogelijk wat over.',
  ['Decontaminatie maakt een voorwerp veilig om aan te raken, soms alleen door afvegen.'], { z: 'dwaarde antisepticum endospore' });
C('dwaarde', 'B4', 'Decimale reductietijd (D)', 'decimal reduction time', 'De tijd die bij een bepaalde temperatuur nodig is om een populatie tien keer kleiner te maken.',
  ['Zet je log D uit tegen de temperatuur, dan krijg je een rechte lijn. Hoe heter, hoe korter D (figuur 4.33).', 'In het voorbeeld is D 3 minuten bij 70 °C, 12 bij 60 °C en 42 bij 50 °C.', 'D hangt niet af van het beginaantal cellen. De thermische doodtijd (alles dood) wel.'], { z: 'steriel endospore' });
C('cidaal', 'B4', 'Bacteriostatisch, bactericide en bacteriolytisch', '-static, -cidal, -lytic', 'Middelen die respectievelijk de groei remmen, doden zonder lysis, of doden door de cel open te breken.',
  ['Statisch: totaal en levend aantal blijven gelijk. Cide: totaal blijft gelijk, levend daalt. Lytisch: beide dalen.', 'Een statisch middel bindt zwak aan zijn doelwit. Haal je het weg, dan groeien ze weer.'], { z: 'mic betalactam' });
C('mic', 'B4', 'Minimale remmende concentratie (MIC)', 'minimum inhibitory concentration', 'De laagste concentratie van een middel die groei net tegenhoudt.',
  ['Je bepaalt hem met een verdunningsreeks: de eerste heldere buis.', 'Bij de schijfdiffusietest meet je de heldere zone rond een schijfje. De grootte hangt ook af van oplosbaarheid en diffusie van het middel.'], { z: 'cidaal' });
C('antisepticum', 'B4', 'Sterilant, desinfectans en antisepticum', 'sterilant, disinfectant, sanitizer, antiseptic', 'Chemische middelen, ingedeeld naar wat ze doden en waarop je ze gebruikt.',
  ['Sterilant: doodt alles, ook sporen (bijv. ethyleenoxide). Desinfectans: voor oppervlakken, niet per se tegen sporen. Sanitizer: verlaagt het aantal microben.', 'Antisepticum: mild genoeg voor levend weefsel, zoals 60–85% alcohol of jodium.'], { z: 'steriel' });
D(10, 'Antibiotica');
C('antibioticum', 'B8 B28', 'Antibioticum', 'antibiotic', 'Antimicrobiële stof die van nature door een micro-organisme wordt gemaakt.',
  ['Producenten zijn vooral bacteriën (Streptomyces) en schimmels (Penicillium). Minder dan 1% van de bekende stoffen is bruikbaar als medicijn.', 'Synthetische middelen, zoals sulfa en chinolonen, zijn strikt genomen geen antibioticum.'], { z: 'selectief-toxisch spectrum' });
C('selectief-toxisch', 'B28', 'Selectieve toxiciteit', 'selective toxicity', 'Het middel schaadt de ziekteverwekker, maar niet de gastheer.',
  ['Dat lukt het best als het doelwit alleen bij de microbe voorkomt, zoals peptidoglycaan. Bij virussen en schimmels is dat moeilijker.'], { z: 'antibioticum antifungaal' });
C('spectrum', 'B28', 'Smal en breed spectrum', 'narrow- and broad-spectrum', 'Geeft aan hoeveel soorten bacteriën gevoelig zijn voor een middel.',
  ['Tetracycline is breed: het werkt op grampositief en gramnegatief. Vancomycine is smal: alleen grampositief.'], { z: 'antibioticum betalactam' });
C('betalactam', 'B8 B28', 'Bètalactamantibiotica', 'β-lactam antibiotics', 'Groep met penicillines en cefalosporines die de dwarsverbindingen in peptidoglycaan blokkeert.',
  ['Ze binden aan transpeptidasen, ook wel penicillinebindende eiwitten (PBP’s). Autolysinen knippen door, de wand verzwakt en de cel barst.', 'Penicilline G werkt vooral op grampositieven. Ampicilline is halfsynthetisch en breder. Meticilline is bestand tegen bètalactamase.', 'Samen zijn ze ongeveer twee derde van het wereldgebruik.'], { z: 'peptidoglycaan mrsa wandremmers' });
C('wandremmers', 'B8 B28', 'Vancomycine, bacitracine en isoniazide', 'other cell wall inhibitors', 'Drie andere remmers van celwandopbouw, elk met een eigen aangrijpingspunt.',
  ['Vancomycine bindt het pentapeptide van de voorloper. Bacitracine blokkeert bactoprenol, dat voorlopers over het membraan brengt.', 'Isoniazide remt de aanmaak van mycolzuur en werkt alleen tegen mycobacteriën (tuberculose).'], { z: 'betalactam sulfa' });
C('translatieremmers', 'B8 B28', 'Remmers van eiwitsynthese', 'protein synthesis inhibitors', 'Middelen die binden aan het 70S-ribosoom van bacteriën.',
  ['30S: aminoglycosiden (streptomycine, gentamicine) en tetracyclines. 50S: macroliden (erytromycine). Puromycine lijkt op een tRNA-uiteinde en breekt de keten af.', 'Tetracycline bindt calcium: niet geven aan zwangeren en jonge kinderen vanwege tandverkleuring.'], { z: 'ribosoom antibioticum' });
C('nucleineremmers', 'B8 B28', 'Remmers van DNA- en RNA-synthese', 'nucleic acid synthesis inhibitors', 'Chinolonen blokkeren DNA-gyrase, rifampicine blokkeert RNA-polymerase.',
  ['Ciprofloxacine is een fluorchinolon. Rifampicine bindt de bèta-subunit en kleurt urine en tranen oranjerood. Actinomycine bindt aan DNA en stopt de verlenging van RNA.'], { z: 'antibioticum' });
C('sulfa', 'B28', 'Groeifactoranalogen (sulfa)', 'growth factor analogs', 'Stoffen die op een groeifactor lijken en zo een biosyntheseroute blokkeren.',
  ['Sulfanilamide lijkt op PABA en remt de aanmaak van foliumzuur. De mens haalt foliumzuur uit voeding en heeft er geen last van.', 'Met trimethoprim blokkeer je twee stappen in dezelfde route. Resistentie wordt dan veel zeldzamer.'], { z: 'selectief-toxisch wandremmers' });
C('membraanmiddel', 'B8 B28', 'Daptomycine, polymyxine en platensimycine', 'membrane- and lipid-targeting drugs', 'Middelen tegen het membraan of de aanmaak van lipiden.',
  ['Daptomycine maakt poriën in het membraan van grampositieven, zodat het depolariseert. Polymyxine bindt LPS van gramnegatieven. Platensimycine remt de vetzuursynthese.'], { z: 'lps antibioticum' });
C('antifungaal', 'B28', 'Middelen tegen schimmels en parasieten', 'antifungal and antiparasitic drugs', 'Moeilijk te maken, omdat deze ziekteverwekkers net als wij eukaryoot zijn.',
  ['Doelwit bij schimmels: ergosterol (polyenen binden het, azolen en allylaminen remmen de aanmaak) en de celwand (echinocandinen remmen glucaan).', 'Malaria: kinine, chloroquine en artemisinine. Metronidazol werkt tegen anaerobe protozoën en clostridia.'], { z: 'selectief-toxisch' });
C('antiviraal', 'B28', 'Waarom antivirale middelen lastig zijn', 'antiviral drugs (principle)', 'Een virus gebruikt de machinerie van de gastheer, dus remmen treft al snel ook de eigen cel.',
  ['De middelen zelf vallen buiten je selectie (28.6). Onthoud alleen dit principe.'], { z: 'virus selectief-toxisch' });
D(10, 'Resistentie');
C('resistentie', 'B8 B28', 'Antibioticaresistentie', 'antibiotic resistance', 'Verworven vermogen van een microbe om een middel te weerstaan waar hij eerst gevoelig voor was.',
  ['Vier mechanismen: doelwit veranderen, middel afbreken of aanpassen, middel uitpompen (efflux) en een omweg in het metabolisme.', 'Oorzaken: spontane mutaties en overdracht van genen, vooral via R-plasmiden. Veel en onnodig gebruik selecteert resistente stammen.'], { z: 'efflux mrsa rplasmide biofilm' });
C('efflux', 'B8 B28', 'Effluxpomp', 'efflux pump', 'Transporteiwit dat antibiotica de cel uit pompt, zodat de concentratie binnen laag blijft.',
  ['Veel pompen zijn weinig kieskeurig en geven dus resistentie tegen meerdere middelen. AcrAB-TolC van E. coli is het bekendste voorbeeld. In biofilms zijn ze extra actief.'], { z: 'resistentie' });
C('rplasmide', 'B8 B28', 'R-plasmide', 'R plasmid', 'Overdraagbaar stukje DNA met resistentiegenen.',
  ['Het gaat van cel naar cel, ook tussen soorten. Vaak codeert het voor enzymen die het middel onwerkzaam maken, zoals bètalactamase. Eén plasmide kan resistentie tegen meerdere middelen dragen.'], { z: 'resistentie' });
C('mrsa', 'B8 B28', 'MRSA', 'methicillin-resistant S. aureus', 'Staphylococcus aureus die ongevoelig is voor bètalactams door een alternatief penicillinebindend eiwit.',
  ['Het gen mecA ligt op een chromosomaal eiland (SCCmec). Het eiwit MecA bindt meticilline slecht en bouwt gewoon door aan de wand.', 'De bacterie maakt MecA alleen als er een bètalactam aanwezig is.'], { z: 'betalactam resistentie' });
C('voorkomen', 'B28', 'Resistentie tegengaan', 'preventing resistance', 'Alleen gebruiken als het nodig is, met een voldoende hoge dosis en lang genoeg.',
  ['Combineren van twee middelen helpt. Ook vaccinatie, goede diagnose en hygiëne tellen mee. Gebruik in de veehouderij versnelt resistentie.', 'Voor gonorroe werd penicilline vervangen door ciprofloxacine, en dat weer door ceftriaxon met azitromycine.'], { z: 'resistentie' });

L('stat3', 'cidaal', 'Effect op een groeiende cultuur', false, [['Bacteriostatisch', 'totaal en levend blijven gelijk'], ['Bactericide', 'totaal blijft gelijk, levend daalt'], ['Bacteriolytisch', 'totaal en levend dalen']]);
L('abdoel', 'antibioticum', 'Doelwit per middel', false, [['Penicilline', 'dwarsverbinding van peptidoglycaan'], ['Tetracycline', '30S-subunit'], ['Erytromycine', '50S-subunit'], ['Ciprofloxacine', 'DNA-gyrase'], ['Rifampicine', 'RNA-polymerase'], ['Sulfanilamide', 'foliumzuursynthese'], ['Daptomycine', 'cytoplasmamembraan']]);
L('res4', 'resistentie', 'Vier resistentiemechanismen', false, [['Doelwit veranderen', 'bijv. ander RNA-polymerase'], ['Inactivatie door enzymen', 'bijv. bètalactamase'], ['Efflux', 'het middel uitpompen'], ['Metabole omweg', 'bijv. MecA bij MRSA']]);
L('fung', 'antifungaal', 'Middelen tegen schimmels', false, [['Polyenen', 'binden ergosterol'], ['Azolen', 'remmen ergosterolsynthese'], ['Echinocandinen', 'remmen glucaan in de celwand'], ['Polyoxinen', 'remmen chitine; alleen in de landbouw']]);

F('dwaarde', 'D is 3 minuten bij 70 °C. Hoe lang duurt het om van 10⁶ naar 10² cellen te gaan?', ['12 minuten', '9 minuten', '18 minuten', '3 minuten']);
F('dwaarde', 'Wat gebeurt er met D als de temperatuur stijgt?', ['D wordt korter', 'D wordt langer', 'D blijft gelijk', 'D wordt nul']);
F('cidaal', 'Een middel verlaagt het levende aantal, maar de troebelheid blijft gelijk. Wat is het?', ['Bactericide', 'Bacteriostatisch', 'Bacteriolytisch', 'Inactief']);
F('mic', 'Buizen met 1, 2, 4 en 8 µg/ml. Alleen 4 en 8 zijn helder. Wat is de MIC?', ['4 µg/ml', '2 µg/ml', '8 µg/ml', '1 µg/ml']);
F('antisepticum', 'Welk middel is veilig op levende huid?', ['Antisepticum', 'Sterilant', 'Ethyleenoxide', 'Formaldehyde']);
F('betalactam', 'Waarom werkt penicilline G slecht op gramnegatieve bacteriën?', ['Het komt niet door het buitenmembraan', 'Ze hebben geen peptidoglycaan', 'Ze hebben 80S-ribosomen', 'Ze hebben geen membraan']);
F('translatieremmers', 'Welke groep bindt aan de 50S-subunit?', ['Macroliden', 'Tetracyclines', 'Aminoglycosiden', 'Chinolonen']);
F('sulfa', 'Waarom heeft de mens weinig last van sulfamiddelen?', ['Wij halen foliumzuur uit voeding', 'Wij hebben geen DNA', 'Wij maken PABA zelf', 'Het wordt niet opgenomen']);
F('mrsa', 'Hoe is MRSA resistent?', ['Met een ander penicillinebindend eiwit', 'Door de celwand weg te laten', 'Door meticilline te splitsen', 'Met een effluxpomp']);
F('antifungaal', 'Welke stof in schimmelmembranen is een goed doelwit?', ['Ergosterol', 'Cholesterol', 'LPS', 'Peptidoglycaan']);
F('spectrum', 'Welk middel heeft een smal spectrum?', ['Vancomycine', 'Tetracycline', 'Ampicilline', 'Ciprofloxacine']);

D(11, 'Overzicht en darm');
C('microbioom', 'B24', 'Menselijk microbioom', 'human microbiome', 'Alle microben op en in het lichaam: ongeveer 10¹³ cellen, evenveel als onze eigen cellen.',
  ['Elke lichaamsplek heeft een eigen gemeenschap. Tussen mensen zijn de verschillen op soortniveau groot, op hoger niveau kleiner.', 'Veel verbanden met ziekte zijn nog correlaties. Oorzaak en gevolg zijn vaak niet bewezen.'], { z: 'darmmicrobiota huidmicrobiota omics' });
C('omics', 'B24', 'Onderzoek naar het microbioom', 'methods (16S rRNA, metagenomics)', 'Vooral met sequencing, bijvoorbeeld van het 16S-rRNA-gen, omdat veel soorten niet te kweken zijn.',
  ['Kweken blijft nodig om te begrijpen wat een soort doet. De resultaten van sequencing helpen om goede kweekomstandigheden te vinden.'], { z: 'microbioom' });
C('veerkracht', 'B24', 'Eigenheid en veerkracht', 'individuality and resilience', 'Een volwassen darmgemeenschap ontstaat rond het derde jaar, is persoonlijk en herstelt meestal na een verstoring.',
  ['Dieet, antibiotica en huisgenoten veranderen de samenstelling. Na de verstoring keert die meestal terug. Ongeveer twee derde van de stammen is na jaren nog aanwezig.'], { z: 'microbioom enterotype' });
C('darmmicrobiota', 'B24', 'Darmmicrobiota', 'gastrointestinal microbiota', 'Microben in maag en darmen; veruit de meeste zitten in de dikke darm, vooral obligaat anaeroben.',
  ['De dikke darm bevat 10¹⁰–10¹¹ bacteriën per gram en werkt als gistingsvat. Bacteroidetes en grampositieven (Firmicutes) zijn samen meer dan 99%.', 'Facultatieve soorten zoals E. coli zijn met weinig, maar maken de laatste O₂ op.', 'In de maag (pH 2) leven weinig soorten. Helicobacter pylori kan er zweren veroorzaken.'], { z: 'mucus darmproducten zuurstofklasse' });
C('mucus', 'B24', 'Slijmlaag van de darm', 'intestinal mucus layer', 'Bescherming van het epitheel door slijmbekercellen; de binnenste laag is vrijwel zonder bacteriën.',
  ['De buitenste laag is dun bevolkt, het lumen dichtbevolkt. Het epitheel maakt ook antimicrobiële peptiden.'], { z: 'darmmicrobiota kolonisatie' });
C('darmproducten', 'B24', 'Wat darmbacteriën voor ons maken', 'gut microbial products', 'Onder andere vitamine B₁₂ en K, essentiële aminozuren en vluchtige vetzuren.',
  ['Ze vergisten vezels en resistent zetmeel tot korteketenvetzuren. Ook passen ze galzuren aan. Sommige producten werken op zenuwen: de darm-hersen-as.', 'Gassen als CO₂, H₂ en CH₄ zijn bijproducten.'], { z: 'darmmicrobiota immuun' });
C('immuun', 'B24', 'Microbioom en afweer', 'microbiome and immune development', 'Vroeg contact met microben leert het immuunsysteem vriend en vijand te onderscheiden.',
  ['Te veel hygiëne op jonge leeftijd wordt in verband gebracht met allergie, astma en darmontsteking.', 'Bacteroides fragilis maakt polysacharide A, dat tolerantie opwekt en muizen beschermt tegen darmontsteking.'], { z: 'darmproducten' });
C('enterotype', 'B24', 'Enterotype', 'enterotype', 'Indeling van darmgemeenschappen in drie groepen naar de dominante bacterie.',
  ['1: Bacteroides. 2: Prevotella. 3: Ruminococcus. Het type kan de reactie op dieet en medicijnen beïnvloeden.'], { z: 'veerkracht' });
D(11, 'Huid');
C('huidmicrobiota', 'B24', 'Huidmicrobiota', 'skin microbiota', 'Ongeveer 10¹⁰ bacteriën op 2 m² huid, vooral Actinobacteria, Firmicutes, Proteobacteria en Bacteroidetes.',
  ['De drie belangrijkste geslachten zijn Corynebacterium, Propionibacterium en Staphylococcus. De gist Malassezia is de meest voorkomende schimmel.', 'Zout, droogte en vetzuren maken de huid lastig om op te leven. Dat is een natuurlijke barrière.'], { z: 'huidmilieu microbioom' });
C('huidmilieu', 'B24', 'Drie micromilieus van de huid', 'skin microenvironments', 'Vochtige, droge en vettige plekken, elk met een eigen gemeenschap.',
  ['Vochtig (oksel, navel): corynebacteriën en stafylokokken. Droog (onderarm): gemengd, met Betaproteobacteria. Vettig (gezicht, rug): Propionibacterium.', 'Propionibacterium acnes splitst talg in vetzuren en speelt een rol bij acne.'], { z: 'huidmicrobiota' });

L('huid3', 'huidmilieu', 'Micromilieus van de huid', false, [['Vochtig', 'Corynebacterium en Staphylococcus'], ['Droog', 'gemengd, met Betaproteobacteria'], ['Vettig', 'Propionibacterium']]);
L('enter3', 'enterotype', 'Drie enterotypen', true, [['Bacteroides', 'type 1'], ['Prevotella', 'type 2'], ['Ruminococcus', 'type 3']]);
L('darmgeeft', 'darmproducten', 'Bijdragen van de darmmicrobiota', false, [['Vitamines', 'B₁₂ en K'], ['Aminozuren', 'essentiële, zoals lysine'], ['Korteketenvetzuren', 'uit vezels'], ['Galzuren', 'worden aangepast']]);
F('microbioom', 'Hoeveel microbiële cellen draagt een mens ongeveer?', ['10¹³', '10⁹', '10³⁰', '10¹⁸']);
F('darmmicrobiota', 'Welk type bacterie overheerst in de dikke darm?', ['Obligaat anaeroben', 'Obligaat aeroben', 'Fototrofen', 'Facultatieve bacteriën']);
F('darmmicrobiota', 'Wat is het nut van facultatieve bacteriën voor de andere darmbewoners?', ['Ze verbruiken de resterende O₂', 'Ze maken O₂', 'Ze maken maagzuur', 'Ze verteren cellulose als enige']);
F('darmproducten', 'Welke vitamines maken darmbacteriën voor ons?', ['B₁₂ en K', 'C en D', 'A en E', 'Alleen C']);
F('omics', 'Welk gen gebruikt men vaak om bacteriën te identificeren?', ['16S-rRNA', 'mecA', 'Insuline', '18S-rRNA']);
F('huidmilieu', 'Welk geslacht overheerst op vettige huid?', ['Propionibacterium', 'Bacteroides', 'Lactobacillus', 'Escherichia']);
F('veerkracht', 'Rond welke leeftijd lijkt de darmgemeenschap op die van een volwassene?', ['3 jaar', '3 maanden', '12 jaar', '18 jaar']);

D(12, 'Van contact naar ziekte');
C('infectie', 'B25', 'Infectie en ziekte', 'infection versus disease', 'Groei van microben op of in de gastheer, tegenover daadwerkelijke schade die functies aantast.',
  ['Een infectie leidt dus niet altijd tot ziekte. Volgorde: blootstelling, hechting, kolonisatie, invasie en schade.'], { z: 'adherentie kolonisatie virulentie' });
C('adherentie', 'B25', 'Adherentie', 'adherence', 'Het vermogen van een microbe om zich te hechten aan een cel of oppervlak; nodig maar niet voldoende voor ziekte.',
  ['Adhesinen op de microbe passen op receptoren van de gastheer. Daardoor heeft een ziekteverwekker voorkeur voor bepaalde weefsels.', 'Hulpstructuren zijn kapsels, fimbriae, pili en soms flagellen.'], { z: 'fimbriae kapsel kolonisatie' });
C('kolonisatie', 'B25', 'Kolonisatie', 'colonization', 'Groei van een micro-organisme nadat het toegang heeft gekregen tot weefsel van de gastheer.',
  ['Dit begint vaak op slijmvliezen van luchtwegen, darm en urinewegen. Slijm spoelt de meeste microben weg.'], { z: 'adherentie invasie mucus' });
C('plaque', 'B25', 'Tandplak en cariës', 'dental plaque and caries', 'Biofilm op tanden waarin streptokokken melkzuur maken dat het glazuur oplost.',
  ['Streptococcus mutans en S. sobrinus zijn de hoofdrolspelers. S. mutans maakt uit sacharose het plakkerige dextraan. Daarom is tafelsuiker zo slecht voor je tanden.'], { z: 'biofilm melkzuur' });
C('invasie', 'B25', 'Invasie', 'invasion', 'Binnendringen in cellen of weefsels van de gastheer en verspreiding met ziekte als gevolg.',
  ['Bacteriëmie: bacteriën in het bloed, meestal kort en zonder klachten. Septicemie (sepsis): ze vermeerderen zich in het bloed, met kans op shock en overlijden. Viremie: virus in het bloed.'], { z: 'enzymvirulentie virulentie' });
C('virulentie', 'B25', 'Pathogeniteit en virulentie', 'pathogenicity and virulence', 'Het vermogen om ziekte te veroorzaken, en de mate waarin dat lukt.',
  ['Virulentie hangt af van de stam, de gastheer en de omstandigheden. Virulentiefactoren zijn onder andere kapsels, enzymen en toxinen.'], { z: 'ld50 toxine' });
C('ld50', 'B25', 'LD₅₀', 'lethal dose 50', 'De dosis die de helft van een testgroep doodt; hoe lager, hoe virulenter.',
  ['Bij zeer virulente stammen, zoals S. pneumoniae met kapsel bij muizen, is er weinig verschil tussen de dosis voor 50% en voor 100%.'], { z: 'virulentie' });
D(12, 'Enzymen als wapen');
C('enzymvirulentie', 'B25', 'Enzymen als virulentiefactor', 'enzymes as virulence factors', 'Eiwitten waarmee bacteriën weefsel afbreken, zich verspreiden of zich verbergen.',
  ['Hyaluronidase breekt het cement tussen cellen af. Collagenase breekt collageen af (gasgangreen). Streptokinase lost stolsels op, coagulase maakt ze juist.', 'IgA-protease knipt antilichamen op slijmvliezen.'], { z: 'stolling invasie ecm' });
C('stolling', 'B25', 'Streptokinase en coagulase', 'streptokinase and coagulase', 'Twee enzymen met tegengesteld effect op fibrine: stolsel oplossen om te verspreiden, of stolsel maken om te schuilen.',
  ['Streptococcus pyogenes maakt streptokinase, dat ook als medicijn tegen bloedstolsels dient. Staphylococcus aureus maakt coagulase en blijft daardoor vaak lokaal, zoals in een steenpuist.'], { z: 'enzymvirulentie' });
D(12, 'Toxinen');
C('toxine', 'B25', 'Exotoxine', 'exotoxin', 'Giftig eiwit dat een levende bacterie uitscheidt en dat vaak ver van de infectieplaats werkt.',
  ['Drie groepen: AB-toxinen, cytolytische toxinen en superantigenen. Een toxine dat op de dunne darm werkt heet een enterotoxine.', 'Ze zijn vaak zeer giftig, hittegevoelig en sterk immunogeen. Behandeld worden ze een toxoïd, geschikt voor vaccins.'], { z: 'abtoxine cytolytisch superantigeen endotoxine' });
C('abtoxine', 'B25', 'AB-toxine', 'AB toxin', 'Exotoxine met twee delen: het ene bindt aan de cel, het andere richt binnen schade aan.',
  ['B staat voor binding, A voor activiteit. Voorbeelden: difterie, tetanus, botulisme en cholera.'], { z: 'difterie tetanus botulisme cholera' });
C('difterie', 'B25', 'Difterietoxine', 'diphtheria toxin', 'Blokkeert de eiwitsynthese van eukaryote cellen door elongatiefactor 2 uit te schakelen.',
  ['Het hecht ADP-ribose aan EF-2. Eén molecuul kan een cel doden.', 'Het gen tox zit in een faag. Alleen Corynebacterium diphtheriae met die faag maakt het toxine.'], { z: 'abtoxine' });
C('botulisme', 'B25', 'Botulinetoxine', 'botulinum toxin', 'Remt de afgifte van acetylcholine, zodat spieren niet meer samentrekken: slappe verlamming.',
  ['Het komt van Clostridium botulinum en is het giftigste biologische middel dat we kennen. Meestal krijg je het via voedsel binnen. Verdund heet het Botox.'], { z: 'tetanus abtoxine' });
C('tetanus', 'B25', 'Tetanustoxine', 'tetanus toxin', 'Remt de afgifte van glycine, zodat spieren niet meer ontspannen: spastische verlamming.',
  ['Clostridium tetani groeit in diepe, zuurstofloze wonden. Het toxine reist langs zenuwen naar het ruggenmerg. Kaakklem is een bekend verschijnsel.'], { z: 'botulisme abtoxine' });
C('cholera', 'B25', 'Choleratoxine', 'cholera toxin', 'Enterotoxine dat cAMP in darmcellen verhoogt, waardoor zouten en water de darm in stromen.',
  ['Deel B bindt het glycolipide GM1. Deel A activeert adenylaatcyclase. Na⁺-opname stopt en Cl⁻ en bicarbonaat gaan naar buiten.', 'Behandeling: vocht en zouten aanvullen (ORS).'], { z: 'abtoxine osmose' });
C('cytolytisch', 'B25', 'Cytolytisch toxine', 'cytolytic toxin', 'Exotoxine dat het celmembraan van de gastheer beschadigt, zodat de cel barst.',
  ['Hemolysinen breken rode bloedcellen af. Op bloedagar zie je dan een heldere zone. Alfa-toxine van Clostridium perfringens is een lecithinase; dat van S. aureus maakt een porie van zeven delen.', 'Leukocidinen doden witte bloedcellen.'], { z: 'toxine superantigeen' });
C('superantigeen', 'B25', 'Superantigeen', 'superantigen', 'Toxine dat veel te veel T-cellen tegelijk activeert, met hevige ontsteking als gevolg.',
  ['Voorbeeld is het toxische-shocksyndroom door S. aureus of S. pyogenes: koorts, lage bloeddruk en orgaanfalen.'], { z: 'toxine cytolytisch' });
C('endotoxine', 'B25', 'Endotoxine', 'endotoxin', 'Lipide A-deel van LPS uit gramnegatieve bacteriën, dat vooral vrijkomt als de cel barst.',
  ['Het is geen eiwit. Het geeft koorts, ontsteking en in grote hoeveelheid shock. Per gram is het veel minder giftig dan een exotoxine.', 'De LAL-test met bloed van de degenkrab (Limulus) toont het aan in medicijnen en infuusvloeistof.'], { z: 'lps toxine' });

L('path', 'infectie', 'Stappen van contact tot ziekte', true, [['Blootstelling', 'contact met de microbe'], ['Adherentie', 'hechten'], ['Kolonisatie', 'vermeerderen'], ['Invasie', 'binnendringen'], ['Weefselschade', 'ziekte']]);
L('enzv', 'enzymvirulentie', 'Enzymen van ziekteverwekkers', false, [['Hyaluronidase', 'breekt cement tussen cellen af'], ['Collagenase', 'breekt collageen af'], ['Streptokinase', 'lost stolsels op'], ['Coagulase', 'maakt stolsels'], ['IgA-protease', 'knipt antilichamen']]);
L('abt', 'abtoxine', 'AB-toxinen en hun werking', false, [['Difterietoxine', 'stopt eiwitsynthese'], ['Botulinetoxine', 'spieren trekken niet samen'], ['Tetanustoxine', 'spieren ontspannen niet'], ['Choleratoxine', 'verhoogt cAMP, waterverlies']]);
L('exoendo', 'endotoxine', 'Soorten toxinen uit elkaar houden', false, [['Exotoxine', 'uitgescheiden eiwit, zeer giftig'], ['Endotoxine', 'lipide A, vrij bij lysis, geeft koorts'], ['Enterotoxine', 'werkt op de dunne darm'], ['Toxoïd', 'onschadelijk gemaakt, voor vaccins']]);

F('infectie', 'Wat is het verschil tussen infectie en ziekte?', ['Bij ziekte is er schade die functies aantast', 'Infectie komt alleen door virussen', 'Er is geen verschil', 'Ziekte gaat altijd vooraf aan infectie']);
F('adherentie', 'Hoe heten de moleculen waarmee een ziekteverwekker hecht?', ['Adhesinen', 'Porines', 'Integrasen', 'Hemolysinen']);
F('plaque', 'Welke suiker heeft Streptococcus mutans nodig voor dextraan?', ['Sacharose', 'Lactose', 'Fructose', 'Cellobiose']);
F('invasie', 'Bacteriën vermeerderen zich in het bloed en de patiënt raakt in shock. Hoe heet dit?', ['Septicemie', 'Bacteriëmie', 'Viremie', 'Kolonisatie']);
F('ld50', 'Stam A heeft een LD₅₀ van 10 cellen, stam B van 10.000. Welke is virulenter?', ['Stam A', 'Stam B', 'Even virulent', 'Niet te zeggen']);
F('stolling', 'Welk enzym van S. aureus maakt een beschermend stolsel?', ['Coagulase', 'Streptokinase', 'Hyaluronidase', 'Collagenase']);
F('difterie', 'Welk molecuul schakelt difterietoxine uit?', ['Elongatiefactor 2', 'DNA-gyrase', 'Adenylaatcyclase', 'Acetylcholine']);
F('tetanus', 'Welke verlamming hoort bij tetanus?', ['Spastische', 'Slappe', 'Geen', 'Afwisselend']);
F('cholera', 'Welke boodschapper stijgt in darmcellen door choleratoxine?', ['cAMP', 'Ca²⁺', 'Glycine', 'ATP']);
F('endotoxine', 'Welke test toont endotoxine aan?', ['LAL-test (Limulus)', 'Katalasetest', 'Coagulasetest', 'Bloedagar']);
F('toxine', 'Wat is een toxoïd?', ['Een onschadelijk gemaakt exotoxine voor vaccins', 'Een giftig lipide', 'Een schimmel', 'Een virus met toxine-gen']);
