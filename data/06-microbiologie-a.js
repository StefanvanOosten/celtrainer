/* Domein 6-8: Brock H1 (deel I), H2 (I-III), H3 (I-III) */
D(6, 'Microben en hun cellen');
C('microbe', 'B1', 'Micro-organisme', 'microorganism', 'Levensvorm die te klein is om met het blote oog te zien; meestal eencellig.',
  ['Bacteriën, archaea en microbiële eukaryoten hebben cellen. Virussen worden meegerekend in de microbiologie, maar zijn geen cellen.', 'Slechts een klein deel van de microben maakt ziek. De meeste zijn onschadelijk of onmisbaar.'], { z: 'virus domeinen' });
C('levenskenmerk', 'B1', 'Eigenschappen van cellen', 'properties of cells', 'Wat elke cel doet: metabolisme, groei en evolutie; sommige kunnen daarnaast meer.',
  ['Alleen bij sommige cellen: differentiatie (bijv. een endospore vormen), communicatie met signaalstoffen, uitwisseling van genen en beweging.', 'Microben evolueren snel doordat ze snel delen en genen van andere cellen kunnen opnemen (horizontale genoverdracht).'], { z: 'metabolisme endospore chemotaxis' });
C('grootte', 'B1', 'Celgrootte van prokaryoten', 'cell size', 'Meestal 0,5 tot 10 µm; de kleinste rond 0,2 µm en de grootste meer dan 600 µm lang.',
  ['Prokaryoten leunen op diffusie voor transport in het cytoplasma. Dat beperkt hun maat.', 'Reuzen hebben een truc. Epulopiscium heeft meer dan 10.000 kopieën van zijn genoom. Thiomargarita heeft een grote vacuole, zodat het cytoplasma maar een dun laagje is.', 'Het blote oog ziet niets onder ongeveer 100 µm.'], { z: 'oppervlak diffusie' });
C('morfologie', 'B1', 'Celvormen', 'cell morphology', 'Indeling van bacteriën naar uiterlijk, zoals coccus, bacil en spiril.',
  ['Een spiril is stijf, een spirocheet is buigzaam. Cocci kunnen in paren (diplokokken), ketens (streptokokken) of trossen (stafylokokken) liggen.', 'Er zijn ook knopvormende, gesteelde en draadvormige bacteriën.'], { z: 'grootte knopvorming' });
D(6, 'De boom van het leven');
C('domeinen', 'B1', 'Drie domeinen', 'three domains', 'Hoogste indeling van cellulair leven: Bacteria, Archaea en Eukarya.',
  ['Alle drie stammen af van LUCA, de laatste universele gemeenschappelijke voorouder. Eukarya zijn later uit Archaea ontstaan en staan dus dichter bij Archaea dan bij Bacteria.'], { z: 'bacteria archaea prokeuk' });
C('bacteria', 'B1', 'Bacteria', 'Bacteria', 'Domein met prokaryote cellen, zeer divers; bevat vrijwel alle prokaryote ziekteverwekkers.',
  ['Meer dan 90% van de gekweekte soorten hoort bij vier fyla: Actinobacteria, Firmicutes, Proteobacteria en Bacteroidetes. DNA uit de natuur wijst op minstens 80 fyla.'], { z: 'archaea domeinen' });
C('archaea', 'B1', 'Archaea', 'Archaea', 'Domein met prokaryote cellen waarvan geen enkele bekende soort ziekte veroorzaakt.',
  ['Veel soorten leven in extreme milieus (heet, zout, zuur), maar ook in gewone bodem en oceaan. Methanogenen maken methaan in moerassen en darmen.', 'Ze hebben geen peptidoglycaan.'], { z: 'archaeamembraan pseudomureine extremofiel' });
C('virus', 'B1', 'Virus', 'virus', 'Verplichte parasiet zonder cel, die zich alleen in een gastheercel kan vermeerderen.',
  ['Een virus heeft geen cytoplasmamembraan, cytoplasma of ribosomen en geen eigen metabolisme. Het genoom is DNA of RNA, enkel- of dubbelstrengs.', 'Een virus dat bacteriën infecteert heet een bacteriofaag (faag).'], { z: 'microbe antiviraal' });
D(6, 'Microben en de aarde');
C('tijdlijn', 'B1', 'Tijdlijn van het leven', 'history of life', 'De aarde is 4,6 miljard jaar oud; microben waren er zeker 3,8 miljard jaar geleden al.',
  ['De eerste 2 miljard jaar was er geen O₂. De eerste fototrofen maakten geen zuurstof.', 'Cyanobacteriën maakten later wel O₂. De eerste sporen in de atmosfeer zijn 2,4 miljard jaar oud. Het huidige niveau kwam pas 500–800 miljoen jaar geleden. Planten en dieren bestaan pas ongeveer een half miljard jaar.'], { z: 'cyanobacterie domeinen' });
C('cyanobacterie', 'B1', 'Cyanobacteriën', 'Cyanobacteria', 'Fototrofe bacteriën die als eerste zuurstof produceerden.',
  ['Ze leefden in microbiële matten, die je nu nog kunt vinden. Dankzij de zuurstof kon meercellig leven ontstaan.'], { z: 'tijdlijn fototroof' });
C('biosfeer', 'B1', 'Microben in de biosfeer', 'microorganisms and the biosphere', 'Ongeveer 2 × 10³⁰ cellen, die een groot deel van de biomassa en de meeste stikstof en fosfor van het leven bevatten.',
  ['Ze veranderen hun omgeving. Te veel voedingsstoffen in kustwater laat microben O₂ opmaken, waardoor zuurstofloze dode zones ontstaan.'], { z: 'extremofiel impact' });
C('extremofiel', 'B1 B4', 'Extremofiel', 'extremophile', 'Organisme dat juist goed groeit in een milieu dat voor de meeste andere te zwaar is.',
  ['Denk aan heetwaterbronnen, ijs, zoutmeren en zeer zuur water. Achtervoegsels helpen: thermo- (heet), psychro- (koud), acido- (zuur), alkali- (basisch), halo- (zout), piezo/baro- (druk).'], { z: 'thermofiel psychrofiel acidofiel halofiel' });
C('impact', 'B1', 'Invloed van microben op de mens', 'impact of microorganisms', 'Microben veroorzaken ziekte, maar zijn onmisbaar voor landbouw, voedsel, industrie en gezondheid.',
  ['Landbouw: stikstoffixatie in wortelknolletjes en afbraak van cellulose in de pens. Voedsel: kaas, yoghurt, brood, bier. Industrie: antibiotica, enzymen, biobrandstof en afvalwaterzuivering.', 'Infectieziekten zijn in rijke landen niet meer de belangrijkste doodsoorzaak, dankzij hygiëne, vaccins en antibiotica.'], { z: 'biosfeer melkzuur microbioom' });

L('dom3', 'domeinen', 'De drie domeinen', false, [['Bacteria', 'prokaryoot, met peptidoglycaan'], ['Archaea', 'prokaryoot, etherlipiden, geen ziekteverwekkers'], ['Eukarya', 'cellen met een kern']]);
L('vorm', 'morfologie', 'Celvormen', false, [['Coccus', 'bol'], ['Bacil', 'staaf'], ['Spiril', 'stijve spiraal'], ['Spirocheet', 'buigzame spiraal'], ['Vibrio', 'kommavormige staaf']]);
L('tijd', 'tijdlijn', 'Geschiedenis van het leven', true, [['Aarde ontstaat', '4,6 miljard jaar geleden'], ['Eerste cellen', 'zeker 3,8 miljard jaar geleden'], ['Eerste fototrofen', 'zonder O₂-productie'], ['Cyanobacteriën maken O₂', 'eerste sporen 2,4 miljard jaar geleden'], ['Planten en dieren', 'ongeveer 0,5 miljard jaar geleden']]);
L('altijd', 'levenskenmerk', 'Eigenschappen van álle cellen', false, [['Metabolisme', 'stoffen opnemen en omzetten'], ['Groeien', 'materiaal opbouwen en delen'], ['Evolutie', 'erfelijke verandering over generaties']]);
L('fyla', 'bacteria', 'Vier fyla met de meeste gekweekte bacteriën', false, [['Actinobacteria', ''], ['Firmicutes', ''], ['Proteobacteria', ''], ['Bacteroidetes', '']]);

F('microbe', 'Waarom is een virus geen cel?', ['Het heeft geen membraan, cytoplasma en ribosomen', 'Het heeft geen erfelijk materiaal', 'Het is te groot', 'Het kan niet evolueren']);
F('domeinen', 'Welk domein is het nauwst verwant aan Eukarya?', ['Archaea', 'Bacteria', 'Virussen', 'Cyanobacteriën']);
F('archaea', 'Wat is opvallend aan Archaea?', ['Er zijn geen bekende ziekteverwekkers', 'Ze hebben een kern', 'Ze leven alleen in hete bronnen', 'Ze hebben peptidoglycaan']);
F('grootte', 'Waarom blijven de meeste prokaryoten klein?', ['Ze zijn afhankelijk van diffusie in het cytoplasma', 'Ze hebben geen DNA', 'Ze hebben geen ribosomen', 'Hun celwand kan niet groeien']);
F('tijdlijn', 'Hoe oud is de aarde?', ['4,6 miljard jaar', '2,4 miljard jaar', '13,8 miljard jaar', '600 miljoen jaar']);
F('cyanobacterie', 'Welke organismen brachten als eerste O₂ in de atmosfeer?', ['Cyanobacteriën', 'Planten', 'Methanogenen', 'Purperen zwavelbacteriën']);
F('biosfeer', 'Hoeveel microbiële cellen zijn er naar schatting op aarde?', ['2 × 10³⁰', '2 × 10¹³', '7 × 10²²', '2 × 10⁹']);
F('morfologie', 'Wat is het verschil tussen een spiril en een spirocheet?', ['Een spirocheet is buigzaam, een spiril stijf', 'Een spiril is rond', 'Een spirocheet is geen bacterie', 'Een spiril heeft een kern']);

D(7, 'Celenvelop');
C('peptidoglycaan', 'B2', 'Peptidoglycaan', 'peptidoglycan', 'Stevig netwerk van suikerketens met korte peptiden in de celwand; alleen bij Bacteria.',
  ['De ruggengraat bestaat uit N-acetylglucosamine (NAG) en N-acetylmuraminezuur (NAM), om en om, met bèta-1,4-bindingen. Aan NAM zit een kort peptide.', 'Dwarsverbindingen tussen de peptiden maken er één groot molecuul van. Bijzonder zijn de D-aminozuren en diaminopimelinezuur (DAP).', 'Lysozym (in tranen en speeksel) knipt de suikerketen. Penicilline blokkeert het maken van dwarsverbindingen.'], { z: 'grampositief gramnegatief betalactam turgor' });
C('grampositief', 'B2', 'Grampositieve celenvelop', 'gram-positive cell envelope', 'Dikke celwand (20–35 nm) van veel lagen peptidoglycaan, zonder buitenmembraan; kleurt paars.',
  ['Tot 90% van de wand is peptidoglycaan. Er zitten teichoïnezuren in. Lipoteichoïnezuren zitten vast aan membraanlipiden.', 'Bij Staphylococcus aureus vormen vijf glycines een tussenbrug.'], { z: 'gramnegatief teichoine peptidoglycaan' });
C('teichoine', 'B2', 'Teichoïnezuur', 'teichoic acid', 'Zuur polymeer van glycerol- of ribitolfosfaat in de wand van grampositieve bacteriën.',
  ['De negatieve lading trekt ionen als Mg²⁺ en Ca²⁺ aan. Is het verbonden met membraanlipiden, dan heet het lipoteichoïnezuur.'], { z: 'grampositief' });
C('gramnegatief', 'B2', 'Gramnegatieve celenvelop', 'gram-negative cell envelope', 'Dunne laag peptidoglycaan met daaromheen een buitenmembraan; kleurt roze.',
  ['Tussen de twee membranen ligt het periplasma, met onder andere bindingseiwitten en afbraakenzymen.', 'Het buitenmembraan houdt veel antibiotica tegen, zoals natuurlijke penicilline.'], { z: 'buitenmembraan lps grampositief' });
C('buitenmembraan', 'B2', 'Buitenmembraan en porines', 'outer membrane and porins', 'Tweede membraan van gramnegatieve bacteriën, met LPS aan de buitenkant en kanaaltjes voor kleine stoffen.',
  ['Porines laten kleine hydrofiele stoffen door en houden grote eiwitten tegen. Daardoor blijven periplasmatische eiwitten binnen.'], { z: 'lps gramnegatief' });
C('lps', 'B2 B25', 'Lipopolysacharide (LPS)', 'lipopolysaccharide', 'Bestanddeel van het gramnegatieve buitenmembraan: lipide A, kernpolysacharide en O-specifiek polysacharide.',
  ['Lipide A verankert het in het membraan en is het giftige deel (endotoxine). Het O-polysacharide steekt het verst naar buiten en verschilt per stam.'], { z: 'endotoxine buitenmembraan' });
C('pseudomureine', 'B2', 'Pseudomureïne', 'pseudomurein', 'Celwandpolysacharide van sommige methanogene Archaea dat op peptidoglycaan lijkt.',
  ['Verschillen: bèta-1,3-bindingen in plaats van bèta-1,4, alleen L-aminozuren en geen NAM. Lysozym en penicilline werken er daarom niet op.'], { z: 'peptidoglycaan slaag archaea' });
C('slaag', 'B2', 'S-laag', 'S-layer', 'Buitenste kristalachtige laag van eiwit of glycoproteïne; bij bijna alle Archaea en veel Bacteria.',
  ['Bij veel Archaea vervangt hij de celwand en beschermt hij tegen barsten. Hij werkt ook als zeef.'], { z: 'pseudomureine archaea' });
C('wandloos', 'B2', 'Cellen zonder celwand', 'cells lacking a cell wall', 'Onder andere mycoplasma’s (Bacteria) en Thermoplasma (Archaea).',
  ['Mycoplasma’s hebben een extra stevig membraan met sterolen. Ze leven in een gastheer, waar de osmotische druk weinig verschilt. Penicilline werkt niet op hen.'], { z: 'peptidoglycaan betalactam' });
D(7, 'Oppervlak en inclusies');
C('kapsel', 'B2 B25', 'Kapsel en slijmlaag', 'capsule and slime layer', 'Plakkerige laag van polysacharide of eiwit buiten de celenvelop; de eerste is strak, de tweede los.',
  ['Functies: hechten, een biofilm vormen, uitdroging voorkomen en afweer ontwijken.', 'Met Oost-Indische inkt wordt een kapsel zichtbaar als lichte hof.'], { m: 'Bij ziekte: het kapsel van Streptococcus pneumoniae voorkomt fagocytose. Zonder kapsel is de bacterie nauwelijks virulent. Bij Bacillus anthracis bestaat het uit D-glutaminezuur.', z: 'biofilm adherentie virulentie' });
C('fimbriae', 'B2 B25', 'Fimbriae en pili', 'fimbriae and pili', 'Dunne eiwitdraden op het celoppervlak, vooral voor hechting.',
  ['Fimbriae zijn kort en talrijk. Pili zijn langer en met minder. Conjugatiepili helpen bij genoverdracht. Type IV-pili zorgen voor twitching.'], { m: 'E. coli met fimbriae veroorzaakt vaker blaasontsteking. Neisseria gonorrhoeae hecht met pili en het eiwit Opa.', z: 'twitching adherentie' });
C('phb', 'B2', 'PHB en andere inclusies', 'poly-β-hydroxybutyrate / inclusions', 'Opslagkorrels in de cel: lipide-achtig polymeer voor koolstof en energie, naast glycogeen, polyfosfaat en zwavel.',
  ['PHA is de verzamelnaam. De cel maakt het bij een overschot aan koolstof. Opslag in vaste vorm geeft minder osmotische stress.', 'Zwavelkorrels van zwavelbacteriën liggen in het periplasma. Polyfosfaat is een voorraad fosfaat.'], { z: 'glycogeen gasblaasjes' });
C('gasblaasjes', 'B2', 'Gasblaasjes', 'gas vesicles', 'Holle, stijve eiwitstructuren die een cel drijfvermogen geven.',
  ['Gas gaat erdoorheen, water niet. Cyanobacteriën drijven er hoger in het water mee, naar het licht.'], { z: 'magnetosoom cyanobacterie' });
C('magnetosoom', 'B2', 'Magnetosoom', 'magnetosome', 'Deeltje magnetiet in een membraan, waarmee een cel zich richt naar het aardmagnetisch veld.',
  ['Veel van deze bacteriën zijn micro-aerofiel. Langs de veldlijnen vinden ze sneller het zuurstofarme sediment.'], { z: 'gasblaasjes taxis' });
C('endospore', 'B2 B4', 'Endospore', 'endospore', 'Zeer resistente rustcel die binnenin sommige grampositieve bacteriën ontstaat; overleeft hitte, straling en uitdroging.',
  ['Alleen Firmicutes zoals Bacillus en Clostridium maken ze. De kern bevat weinig water, veel calcium-dipicolinaat en SASP’s, eiwitten die het DNA beschermen.', 'Van spore naar groeiende cel gaat via activatie, kieming en uitgroei. Dat duurt minuten, sporulatie ongeveer 8 uur.'], { m: 'Endosporen zijn de reden dat steriliseren temperaturen boven 100 °C vraagt, zoals in een autoclaaf.', z: 'dwaarde botulisme tetanus' });
D(7, 'Beweging');
C('flagel', 'B2', 'Bacteriële flagel', 'bacterial flagellum', 'Stijve, draaiende eiwitdraad van flagelline, aangedreven door de protongradiënt.',
  ['Opbouw: filament, haak en basaallichaam met rotor en stator (Mot-eiwitten). Ongeveer 1200 protonen per omwenteling.', 'De draad groeit aan de punt. Flagelline gaat door het holle kanaal naar buiten.', 'Dit is heel anders dan een eukaryote flagel, die buigt met microtubuli en ATP.'], { z: 'flagelplaats archaellum pmf ciliaflagel' });
C('flagelplaats', 'B2', 'Plaatsing van flagellen', 'flagellar arrangement', 'Polair (aan een uiteinde), lofotrich (een bosje) of peritrich (rondom).',
  ['Peritriche bacteriën zwemmen rechtuit als de bundel tegen de klok in draait (run) en tuimelen als hij met de klok mee draait.'], { z: 'flagel chemotaxis' });
C('archaellum', 'B2', 'Archaellum', 'archaellum', 'Draaiende zwemstructuur van Archaea; lijkt op type IV-pili en gebruikt ATP.',
  ['Hij is dunner dan een bacteriële flagel. De bouw is dus onafhankelijk ontstaan.'], { z: 'flagel fimbriae' });
C('twitching', 'B2', 'Twitching en gliding', 'twitching and gliding motility', 'Bewegen over een oppervlak: schokkerig met pili, of vloeiend zonder flagellen.',
  ['Twitching: type IV-pili strekken uit, hechten en trekken zich in, met ATP. Gliding: motoren op een spiraalspoor binnenin bewegen hechteiwitten, met de protongradiënt.', 'Gliding is niet bekend bij Archaea.'], { z: 'fimbriae flagel' });
C('chemotaxis', 'B2', 'Chemotaxis', 'chemotaxis', 'Gerichte beweging naar een lokstof of weg van een afweerstof.',
  ['Een bacterie is te klein om verschil tussen voor en achter te meten. Hij vergelijkt daarom in de tijd: wordt het beter, dan duurt een run langer. Zo ontstaat een gestuurde willekeurige wandeling.', 'Chemoreceptoren in het membraan meten de stoffen.'], { z: 'flagelplaats taxis' });
C('taxis', 'B2', 'Andere vormen van taxis', 'other forms of taxis', 'Gerichte beweging op een prikkel anders dan chemische stoffen, bijvoorbeeld licht of zuurstof.',
  ['Fototaxis: licht. Aerotaxis: zuurstof. Osmotaxis: zoutsterkte. Hydrotaxis: water. Magnetotaxis: magnetisch veld.'], { z: 'chemotaxis magnetosoom' });

L('gramverg', 'gramnegatief', 'Kenmerk en celtype', false, [['Dikke laag peptidoglycaan', 'grampositief'], ['Buitenmembraan met LPS', 'gramnegatief'], ['S-laag als wand', 'veel Archaea'], ['Geen celwand', 'mycoplasma']]);
L('lpsd', 'lps', 'Onderdelen van LPS van buiten naar binnen', true, [['O-specifiek polysacharide', 'verschilt per stam'], ['Kernpolysacharide', 'verbindt'], ['Lipide A', 'anker en giftig deel']]);
L('incl', 'phb', 'Inclusies en hun nut', false, [['PHB', 'koolstof- en energieopslag'], ['Polyfosfaat', 'fosfaatvoorraad'], ['Zwavelkorrels', 'elektronenvoorraad'], ['Gasblaasjes', 'drijven'], ['Magnetosomen', 'richten in een magneetveld']]);
L('spor', 'endospore', 'Van endospore naar groeiende cel', true, [['Activatie', 'bijv. door milde warmte'], ['Kieming', 'spore verliest resistentie'], ['Uitgroei', 'cel zwelt en gaat delen']]);
L('tax', 'taxis', 'Vormen van taxis', false, [['Chemotaxis', 'chemische stoffen'], ['Fototaxis', 'licht'], ['Aerotaxis', 'zuurstof'], ['Osmotaxis', 'zoutsterkte'], ['Hydrotaxis', 'water']]);
L('beweg', 'twitching', 'Beweging en energiebron', false, [['Bacteriële flagel', 'protongradiënt'], ['Archaellum', 'ATP'], ['Twitching', 'ATP, type IV-pili'], ['Gliding', 'protongradiënt, intern spoor']]);

F('peptidoglycaan', 'Welke suikers vormen de ruggengraat van peptidoglycaan?', ['NAG en NAM', 'Glucose en fructose', 'Ribose en deoxyribose', 'NAG en glucose']);
F('peptidoglycaan', 'Wat doet lysozym?', ['Het knipt de suikerketen van peptidoglycaan', 'Het remt transpeptidasen', 'Het splitst DNA', 'Het maakt gaten in het buitenmembraan']);
F('grampositief', 'Hoe dik is een grampositieve celwand ongeveer?', ['20–35 nm', '2–7 nm', '200–350 nm', '8 nm']);
F('gramnegatief', 'Hoe heet de ruimte tussen de twee membranen?', ['Periplasma', 'Cytoplasma', 'Matrix', 'Stroma']);
F('lps', 'Welk deel van LPS is giftig?', ['Lipide A', 'O-polysacharide', 'Kernpolysacharide', 'Porine']);
F('pseudomureine', 'Waarom werkt lysozym niet op pseudomureïne?', ['Het heeft bèta-1,3-bindingen', 'Het is een eiwit', 'Het ligt in het cytoplasma', 'Het bevat LPS']);
F('endospore', 'Welke stof helpt een endospore uit te drogen?', ['Calcium-dipicolinaat', 'PHB', 'LPS', 'Teichoïnezuur']);
F('endospore', 'Welke twee geslachten maken endosporen?', ['Bacillus en Clostridium', 'Escherichia en Salmonella', 'Staphylococcus en Streptococcus', 'Neisseria en Vibrio']);
F('flagel', 'Waarmee wordt de bacteriële flagel aangedreven?', ['Protongradiënt', 'ATP-hydrolyse', 'GTP', 'Licht']);
F('flagel', 'Waar groeit een bacteriële flagel aan?', ['Aan de punt', 'Aan de basis', 'In het midden', 'Hij groeit niet']);
F('chemotaxis', 'Hoe merkt een bacterie dat hij de goede kant op zwemt?', ['Hij vergelijkt concentraties in de tijd', 'Hij meet verschil tussen voor- en achterkant', 'Hij ziet de stof', 'Andere bacteriën geven het door']);
F('gasblaasjes', 'Waaruit bestaat de wand van een gasblaasje?', ['Eiwit', 'Fosfolipiden', 'Peptidoglycaan', 'Polysacharide']);
F('kapsel', 'Wat is het verschil tussen een kapsel en een slijmlaag?', ['Een kapsel is strak georganiseerd, een slijmlaag los', 'Een kapsel bestaat uit DNA', 'Een slijmlaag ligt in de cel', 'Alleen Archaea hebben een kapsel']);

D(8, 'Indeling van metabolisme');
C('chemotroof', 'B3', 'Chemotroof', 'chemotroph', 'Organisme dat energie haalt uit chemische reacties.',
  ['Chemo-organotrofen gebruiken organische stoffen, chemolithotrofen anorganische.'], { z: 'fototroof chemolithotroof chemoorganotroof' });
C('chemoorganotroof', 'B3', 'Chemo-organotroof', 'chemoorganotroph', 'Haalt energie en elektronen uit organische stoffen, zoals glucose.',
  ['Mensen, dieren, schimmels en veel bacteriën horen hierbij. Ze zijn ook heterotroof.'], { z: 'chemolithotroof hetero' });
C('chemolithotroof', 'B3', 'Chemolithotroof', 'chemolithotroph', 'Haalt energie en elektronen uit anorganische stoffen, zoals H₂, H₂S, NH₃ of Fe²⁺.',
  ['Alleen prokaryoten kunnen dit. De meeste zijn autotroof.', 'Ralstonia eutropha gebruikt H₂. Eén hydrogenase voedt de elektronentransportketen, een ander maakt NADH voor CO₂-vastlegging.'], { z: 'chemoorganotroof hetero anaeroob' });
C('fototroof', 'B3', 'Fototroof', 'phototroph', 'Haalt energie uit licht en maakt daarmee een protongradiënt.',
  ['Oxygene fotosynthese (cyanobacteriën, planten, algen) maakt O₂. Anoxygene fotosynthese (o.a. purperbacteriën) doet dat niet en is ouder.'], { z: 'cyanobacterie fotofosfo' });
C('fotofosfo', 'B3', 'Fotofosforylering', 'photophosphorylation', 'ATP maken met een protongradiënt die door licht is opgewekt.',
  ['Net als bij oxidatieve fosforylering doet ATP-synthase het werk. Alleen de bron van energie verschilt.'], { z: 'fototroof oxfos' });
C('hetero', 'B3', 'Heterotroof en autotroof', 'heterotroph and autotroph', 'Onderscheid naar koolstofbron: organische stof tegenover CO₂.',
  ['Autotrofen heten ook primaire producenten: zij maken organische stof uit CO₂.', 'Let op: energiebron (chemo/foto) en koolstofbron (hetero/auto) zijn twee aparte indelingen.'], { z: 'chemotroof fototroof' });

L('troof', 'chemotroof', 'Metabole typen', false, [['Fototroof', 'energie uit licht'], ['Chemo-organotroof', 'energie uit organische stof'], ['Chemolithotroof', 'energie uit anorganische stof'], ['Autotroof', 'koolstof uit CO₂'], ['Heterotroof', 'koolstof uit organische stof']]);
F('chemolithotroof', 'Welke stof kan een elektronendonor zijn voor een chemolithotroof?', ['H₂S', 'Glucose', 'Acetaat', 'Ethanol']);
F('hetero', 'Wat gebruikt een autotroof als koolstofbron?', ['CO₂', 'Glucose', 'Methaan', 'Eiwit']);
F('fototroof', 'Welke fotosynthese is het oudst?', ['Anoxygene', 'Oxygene', 'Ze ontstonden tegelijk', 'Die van planten']);
