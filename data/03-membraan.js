/* Domein 3: membraan en transport (Campbell H8, Brock 2.1-2.2) */
D(3, 'Bouw van het membraan');
C('dubbellaag', 'L3 B2', 'Fosfolipide-dubbellaag', 'phospholipid bilayer', 'Twee lagen amfipathische moleculen met de hydrofobe staarten naar elkaar toe; de basis van elk celmembraan.',
  ['De hydrofobe kern laat kleine apolaire stoffen door, zoals O₂ en CO₂, maar houdt ionen en grote polaire stoffen tegen.', 'De koppen liggen aan beide kanten in het water. Een membraan is ongeveer 8 nm dik.'], { z: 'fosfolipide mozaiek selectief' });
C('mozaiek', 'L3 B2', 'Vloeibaar-mozaïekmodel', 'fluid mosaic model', 'Beschrijving van het membraan als een beweeglijke laag lipiden waarin allerlei eiwitten drijven.',
  ['Lipiden en veel eiwitten kunnen zijwaarts bewegen. Omklappen naar de andere laag gebeurt zelden, want de kop moet dan door de hydrofobe kern.'], { m: 'Voor het cytoplasmamembraan van bacteriën geldt hetzelfde model. Sommige bacteriën verstevigen het met hopanoïden, die op sterolen lijken.', z: 'dubbellaag vloeibaarheid' });
C('vloeibaarheid', 'L3 B4', 'Vloeibaarheid van het membraan', 'membrane fluidity', 'De mate waarin lipiden kunnen bewegen; hangt af van temperatuur, vetzuren en cholesterol.',
  ['Onverzadigde vetzuren (knikken) maken het membraan vloeibaarder. Verzadigde vetzuren maken het stugger.', 'Te stug betekent dat transport en enzymen niet goed werken. Organismen passen hun lipiden aan op de temperatuur.'], { m: 'Psychrofielen hebben veel onverzadigde en korte vetzuren, zodat het membraan in de kou soepel blijft. Thermofielen hebben juist lange, verzadigde ketens.', z: 'verzadigd cholesterol psychrofiel thermofiel' });
C('cholesterol', 'L3', 'Cholesterol als buffer', 'cholesterol as fluidity buffer', 'Steroïde in dierlijke membranen die de beweeglijkheid dempt bij warmte en stolling tegengaat bij kou.',
  ['Bij 37 °C remt het de beweging van fosfolipiden. Bij lage temperatuur verstoort het de dichte pakking, zodat het membraan niet stijf wordt.'], { z: 'steroide vloeibaarheid' });
C('membraaneiwit', 'L3 B2', 'Integrale en perifere eiwitten', 'integral and peripheral proteins', 'De eerste groep steekt in de hydrofobe kern van het membraan, de tweede zit er los tegenaan.',
  ['Veel integrale eiwitten gaan er helemaal doorheen (transmembraan). Het deel in de kern bestaat vaak uit alfa-helices van apolaire aminozuren.'], { z: 'mozaiek membraanfunctie' });
C('membraanfunctie', 'L3', 'Functies van membraaneiwitten', 'functions of membrane proteins', 'Transport, enzymactiviteit, signaaloverdracht, herkenning, verbinding tussen cellen en verankering.',
  ['De eiwitten bepalen welke taken een membraan kan uitvoeren. Verschillende celtypen hebben daarom verschillende sets eiwitten.'], { z: 'membraaneiwit glyco' });
C('glyco', 'L3', 'Glycoproteïnen en glycolipiden', 'glycoproteins and glycolipids', 'Eiwitten en lipiden met een suikerketen aan de buitenkant van het membraan, voor herkenning tussen cellen.',
  ['De suikerketen wordt aangebracht in het ER en het golgi-apparaat. Bloedgroepen A, B, AB en O berusten op verschillen in deze ketens.'], { z: 'golgi membraanfunctie' });
C('membraantaken', 'B2', 'Taken van het cytoplasmamembraan', 'functions of the cytoplasmic membrane', 'Bij prokaryoten: selectieve barrière, ankerplaats voor eiwitten en plek waar energie wordt vastgelegd.',
  ['De energie wordt vastgelegd als protongradiënt. Eukaryoten doen dat in mitochondriën en chloroplasten, prokaryoten in hun cytoplasmamembraan.'], { z: 'pmf dubbellaag' });
C('archaeamembraan', 'B2', 'Archaeaal membraan', 'archaeal membrane', 'Membraan met etherbindingen en isoprenoïde staarten in plaats van esterbindingen en vetzuren.',
  ['Bacteria en Eukarya hebben esterbindingen. Bij sommige Archaea lopen de lipiden door van de ene naar de andere kant: een lipide-monolaag. Die is extra hittebestendig en komt veel voor bij hyperthermofielen.'], { z: 'fosfolipide archaea thermofiel' });
D(3, 'Passief transport');
C('selectief', 'L3 B2', 'Selectieve permeabiliteit', 'selective permeability', 'De eigenschap dat een membraan sommige stoffen makkelijker doorlaat dan andere.',
  ['Apolair en klein gaat snel. Water gaat langzaam. Glucose gaat nog langzamer en ionen gaan vrijwel niet zonder transporteiwit.'], { z: 'dubbellaag diffusie' });
C('diffusie', 'L4 B2', 'Diffusie', 'diffusion', 'Netto verplaatsing van deeltjes van een hoge naar een lage concentratie door hun eigen beweging.',
  ['Het kost de cel geen energie, dus het is passief transport. Elke stof volgt zijn eigen concentratiegradiënt, los van andere stoffen.'], { m: 'Bacteriën hebben in het cytoplasma geen actief transport en leunen op diffusie. Over korte afstand is die snel, en dat is één reden waarom ze klein zijn.', z: 'gefaciliteerd osmose oppervlak' });
C('osmose', 'L4 B4', 'Osmose', 'osmosis', 'Diffusie van water door een selectief doorlaatbaar membraan, naar de kant met de meeste opgeloste stof.',
  ['Water gaat van een hoge naar een lage concentratie vrij water. Opgeloste deeltjes houden water vast, dus meer opgeloste stof betekent minder vrij water.'], { m: 'Brock drukt beschikbaar water uit als wateractiviteit. Normaal is de concentratie in de cel hoger dan erbuiten, zodat water naar binnen wil.', z: 'toniciteit wateractiviteit' });
C('toniciteit', 'L4 B4', 'Toniciteit', 'tonicity', 'Het vermogen van een oplossing om een cel water te laten opnemen of verliezen.',
  ['Isotoon: geen netto verplaatsing. Hypertoon: de oplossing heeft meer niet-doorlatende deeltjes, dus de cel verliest water. Hypotoon: de cel neemt water op.', 'Een dierlijke cel doet het het best in isotoon milieu. In hypotoon milieu barst hij (lyse), in hypertoon milieu schrompelt hij.'], { z: 'turgor osmose' });
C('turgor', 'L4 B2', 'Turgor', 'turgor pressure', 'Druk van de celinhoud tegen de celwand door wateropname.',
  ['Een plantencel is het gezondst in hypotoon milieu: hij is dan turgescent (stevig). In isotoon milieu wordt hij slap (flaccid).', 'In hypertoon milieu laat het membraan los van de wand. Dat heet plasmolyse.'], { m: 'In bacteriën is de druk rond 2 atmosfeer, ongeveer die van een autoband. Zonder peptidoglycaan zou de cel barsten.', z: 'toniciteit celwandplant peptidoglycaan' });
C('gefaciliteerd', 'L4 B2', 'Gefaciliteerde diffusie', 'facilitated diffusion', 'Passief transport door een eiwit, met de concentratiegradiënt mee.',
  ['Kanaaleiwitten vormen een tunnel. Carriereiwitten binden de stof en veranderen van vorm. Beide zijn specifiek en kosten geen energie.', 'Sommige kanalen gaan pas open bij een signaal: gated channels.'], { z: 'aquaporine actief' });
C('aquaporine', 'L4 B2', 'Aquaporine', 'aquaporin', 'Kanaaleiwit dat water snel door het membraan laat.',
  ['Eén kanaal laat tot 3 miljard watermoleculen per seconde door, netjes achter elkaar.'], { z: 'gefaciliteerd osmose' });
D(3, 'Actief transport');
C('actief', 'L4 B2', 'Actief transport', 'active transport', 'Stoffen tegen hun gradiënt in verplaatsen met behulp van energie en een carriereiwit.',
  ['Alleen carriereiwitten kunnen dit, kanaaleiwitten niet. De energie komt vaak van ATP.'], { m: 'Bacteriën kennen drie systemen: eenvoudig transport (protongradiënt), groepstranslocatie (PEP) en ABC-transporters (ATP).', z: 'natriumkalium cotransport abc fosfotransferase' });
C('natriumkalium', 'L4', 'Natrium-kaliumpomp', 'sodium-potassium pump', 'Pompt per ATP 3 Na⁺ de cel uit en 2 K⁺ de cel in.',
  ['Netto gaat er één positieve lading naar buiten, dus de pomp helpt de membraanpotentiaal in stand te houden. Het is de belangrijkste elektrogene pomp van dierlijke cellen.'], { z: 'membraanpotentiaal actief' });
C('membraanpotentiaal', 'L4', 'Membraanpotentiaal', 'membrane potential', 'Spanningsverschil over het membraan, met de binnenkant negatief: ongeveer −50 tot −200 mV.',
  ['Positieve ionen worden naar binnen getrokken, negatieve naar buiten. Samen met de concentratiegradiënt vormt dit de elektrochemische gradiënt.'], { z: 'natriumkalium protonpomp' });
C('protonpomp', 'L4', 'Protonpomp', 'proton pump', 'Elektrogene pomp die H⁺ de cel uit pompt; de belangrijkste in planten, schimmels en bacteriën.',
  ['De pomp slaat energie op als protongradiënt en spanning. De cel gebruikt die energie daarna voor bijvoorbeeld cotransport.'], { z: 'cotransport pmf' });
C('cotransport', 'L4 B2', 'Cotransport', 'cotransport', 'Een stof tegen zijn gradiënt in laten meeliften met een andere stof die met zijn gradiënt mee gaat.',
  ['Planten nemen zo sacharose op, samen met H⁺. In je darm lift glucose mee met Na⁺.'], { m: 'Brock gebruikt symport (zelfde richting, bijv. lactose + H⁺ via Lac-permease in E. coli) en antiport (tegengestelde richting).', z: 'protonpomp actief' });
C('fosfotransferase', 'B2', 'Groepstranslocatie', 'group translocation (phosphotransferase system)', 'Transport waarbij de stof onderweg chemisch wordt veranderd; PEP levert de energie.',
  ['Het bekendste voorbeeld is het fosfotransferasesysteem van E. coli. Het maakt van glucose tijdens opname glucose-6-fosfaat. Vijf eiwitten geven de fosfaatgroep aan elkaar door.'], { z: 'actief abc' });
C('abc', 'B2', 'ABC-transporter', 'ABC transporter', 'Transportsysteem met een bindingseiwit, een transmembraankanaal en een eiwit dat ATP splitst.',
  ['Het bindingseiwit heeft een zeer hoge affiniteit en vangt stoffen zelfs bij minder dan 1 micromolair. Handig in voedselarme milieus.'], { z: 'actief fosfotransferase' });
D(3, 'Bulktransport');
C('exocytose', 'L4', 'Exocytose', 'exocytosis', 'Blaasjes versmelten met het celmembraan en lossen hun inhoud buiten de cel.',
  ['Zo scheidt een alvleeskliercel insuline uit en geeft een zenuwcel neurotransmitters af.'], { z: 'endocytose golgi' });
C('endocytose', 'L4', 'Endocytose', 'endocytosis', 'Opname van materiaal doordat het celmembraan instulpt en een blaasje afsnoert.',
  ['Drie vormen: fagocytose (grote deeltjes), pinocytose (vloeistof met opgeloste stoffen) en receptor-gemedieerde endocytose (specifieke stoffen, bijv. LDL-cholesterol).'], { z: 'exocytose lysosoom' });

L('fluid', 'vloeibaarheid', 'Wat maakt een membraan vloeibaarder of stugger?', false, [['Onverzadigde vetzuren', 'vloeibaarder door knikken'], ['Verzadigde vetzuren', 'stugger door dichte pakking'], ['Cholesterol bij 37 °C', 'remt de beweging'], ['Cholesterol bij kou', 'voorkomt stolling']]);
L('ton', 'toniciteit', 'Cel in verschillende oplossingen', false, [['Hypotoon, dierlijke cel', 'zwelt en barst (lyse)'], ['Hypotoon, plantencel', 'stevig (turgescent), het best'], ['Isotoon, plantencel', 'slap (flaccid)'], ['Hypertoon, plantencel', 'plasmolyse'], ['Hypertoon, dierlijke cel', 'schrompelt']]);
L('endo', 'endocytose', 'Vormen van endocytose', false, [['Fagocytose', 'opname van grote deeltjes of cellen'], ['Pinocytose', 'opname van vloeistof'], ['Receptor-gemedieerd', 'opname van specifieke, gebonden stoffen']]);
L('btrans', 'actief', 'Drie transportsystemen van prokaryoten', false, [['Eenvoudig transport', 'aangedreven door de protongradiënt'], ['Groepstranslocatie', 'stof wordt veranderd, energie uit PEP'], ['ABC-systeem', 'bindingseiwit, energie uit ATP']], 'B2');
L('mfun', 'membraanfunctie', 'Zes functies van membraaneiwitten', false, [['Transport', ''], ['Enzymactiviteit', ''], ['Signaaloverdracht', ''], ['Cel-celherkenning', ''], ['Verbinding tussen cellen', ''], ['Verankering', 'aan cytoskelet en extracellulaire matrix']]);
L('nakst', 'natriumkalium', 'Kringloop van de natrium-kaliumpomp', true, [['3 Na⁺ binden aan de binnenkant', ''], ['ATP fosforyleert de pomp', ''], ['Vormverandering, 3 Na⁺ naar buiten', ''], ['2 K⁺ binden aan de buitenkant', ''], ['Fosfaatgroep laat los', ''], ['Oude vorm terug, 2 K⁺ naar binnen', '']]);

F('dubbellaag', 'Welke stof gaat het makkelijkst door een zuivere lipidedubbellaag?', ['O₂', 'Na⁺', 'Glucose', 'Cl⁻']);
F('mozaiek', 'Welke beweging van een fosfolipide is zeldzaam?', ['Omklappen naar de andere laag', 'Zijwaarts bewegen', 'Draaien om de eigen as', 'Bewegen van de staarten']);
F('toniciteit', 'Je legt een rode bloedcel in zuiver water. Wat gebeurt er?', ['Hij zwelt op en barst', 'Hij schrompelt', 'Er gebeurt niets', 'Plasmolyse']);
F('turgor', 'Waarom staat een goed bewaterde plant rechtop?', ['De cellen zijn turgescent door een hypotone omgeving', 'De cellen zijn geplasmolyseerd', 'De cellen zijn isotoon', 'De celwand trekt water aan']);
F('turgor', 'Hoe hoog is de osmotische druk in een bacterie ongeveer?', ['2 atmosfeer', '0,2 atmosfeer', '20 atmosfeer', '200 atmosfeer'], 'B2');
F('natriumkalium', 'Wat pompt de natrium-kaliumpomp per ATP?', ['3 Na⁺ uit en 2 K⁺ in', '2 Na⁺ uit en 3 K⁺ in', '3 Na⁺ in en 2 K⁺ uit', '1 Na⁺ uit en 1 K⁺ in']);
F('membraanpotentiaal', 'Welke kant van het membraan is negatief?', ['De binnenkant', 'De buitenkant', 'Geen van beide', 'Dat wisselt per seconde']);
F('cotransport', 'Hoe neemt E. coli lactose op via Lac-permease?', ['Symport met H⁺', 'Antiport met H⁺', 'Met ATP via een bindingseiwit', 'Met PEP'], 'B2');
F('fosfotransferase', 'Wat gebeurt er met glucose bij groepstranslocatie?', ['Het wordt gefosforyleerd tijdens opname', 'Het wordt buiten de cel gesplitst', 'Het komt onveranderd binnen', 'Het wordt geoxideerd tot pyruvaat']);
F('abc', 'Welke energiebron gebruikt een ABC-transporter?', ['ATP', 'Protongradiënt', 'PEP', 'Licht']);
F('archaeamembraan', 'Welke binding is typisch voor lipiden van Archaea?', ['Etherbinding', 'Esterbinding', 'Peptidebinding', 'Glycosidische binding']);
F('endocytose', 'Hoe neemt een cel LDL-cholesterol uit het bloed op?', ['Receptor-gemedieerde endocytose', 'Fagocytose', 'Gefaciliteerde diffusie', 'Exocytose']);
F('gefaciliteerd', 'Wat is het verschil met actief transport?', ['Het gaat met de gradiënt mee en kost geen energie', 'Er is geen eiwit nodig', 'Het gaat tegen de gradiënt in', 'Het werkt alleen voor water']);
