/* Domein 5: celbouw (Campbell H7) */
D(5, 'Cellen onderzoeken');
C('microscopie', 'L9', 'Licht- en elektronenmicroscopie', 'light and electron microscopy', 'Technieken om cellen te bekijken met zichtbaar licht of met een elektronenbundel.',
  ['Drie begrippen: vergroting, resolutie (scheidend vermogen) en contrast. Lichtmicroscopen halen ongeveer 0,2 µm, elektronenmicroscopen veel minder.', 'SEM toont het oppervlak in 3D, TEM toont een dunne doorsnede. Voordeel van licht: je kunt levende cellen zien.'], { z: 'fractionering' });
C('fractionering', 'L9', 'Celfractionering', 'cell fractionation', 'Cellen openbreken en de onderdelen scheiden door steeds sneller te centrifugeren.',
  ['Bij lage snelheid zakken grote onderdelen uit (kernen), bij hoge snelheid kleine (ribosomen). Zo kun je de functie van organellen onderzoeken.'], { z: 'microscopie' });
C('prokeuk', 'L9 B1', 'Prokaryote en eukaryote cel', 'prokaryotic and eukaryotic cells', 'De eerste heeft geen kern en geen organellen met membraan, de tweede wel.',
  ['Gemeenschappelijk: celmembraan, cytosol, chromosomen en ribosomen. DNA ligt bij prokaryoten in het nucleoïd, bij eukaryoten in de kern.', 'Prokaryoten zijn meestal 1–5 µm, eukaryoten 10–100 µm.'], { m: 'Prokaryote celbouw komt voor bij twee domeinen: Bacteria en Archaea. Ze lijken op elkaar, maar zijn evolutionair heel verschillend.', z: 'nucleus domeinen oppervlak' });
C('oppervlak', 'L9 B1', 'Oppervlakte-volumeverhouding', 'surface-to-volume ratio', 'Hoeveel membraan een cel heeft per eenheid inhoud; daalt als de cel groter wordt.',
  ['Het oppervlak groeit met het kwadraat, het volume met de derde macht. Een kleine cel kan daardoor sneller stoffen uitwisselen.', 'Cellen vergroten hun oppervlak met uitsteeksels, zoals microvilli in de darm.'], { m: 'Voor een bol is de verhouding 3/r. Kleine bacteriën groeien daarom relatief snel. E. coli zit op 4,5, de reus Epulopiscium op 0,05.', z: 'prokeuk grootte' });
C('compartiment', 'L9', 'Compartimentering', 'compartmentalization', 'Verdeling van de eukaryote cel in ruimtes met membranen, zodat onverenigbare processen naast elkaar kunnen lopen.',
  ['Elk membraan heeft eigen lipiden en eiwitten, passend bij zijn taak.'], { z: 'endomembraan prokeuk' });
D(5, 'Kern en ribosomen');
C('nucleus', 'L9', 'Celkern', 'nucleus', 'Organel met het meeste DNA van de cel, omgeven door een dubbel membraan met poriën.',
  ['Porie-complexen regelen wat erin en eruit gaat: mRNA en ribosoomdelen naar buiten, eiwitten naar binnen. De lamina, een net van intermediaire filamenten, houdt de vorm in stand.', 'DNA met eiwitten heet chromatine. Een mens heeft 46 chromosomen in lichaamscellen.'], { z: 'nucleolus ribosoom intermediair' });
C('nucleolus', 'L9', 'Nucleolus', 'nucleolus', 'Gebied in de kern waar rRNA wordt gemaakt en ribosoomdelen in elkaar worden gezet.',
  ['Cellen die veel eiwit maken, hebben een grote nucleolus.'], { z: 'nucleus ribosoom' });
C('ribosoom', 'L9 B1 B8', 'Ribosoom', 'ribosome', 'Complex van rRNA en eiwit dat eiwitten maakt.',
  ['Vrije ribosomen maken vooral eiwitten voor het cytosol. Gebonden ribosomen, op het ruw ER of de kernenvelop, maken eiwitten voor membranen, lysosomen of export.', 'Ze hebben geen membraan en zijn dus geen organel.'], { m: 'Bacteriën hebben 70S-ribosomen (30S + 50S), eukaryoten 80S in het cytoplasma. Veel antibiotica benutten dit verschil. Mitochondriën hebben ook 70S.', z: 'ruwer nucleolus translatieremmers' });
D(5, 'Endomembraansysteem');
C('endomembraan', 'L9', 'Endomembraansysteem', 'endomembrane system', 'Samenhangend geheel van kernenvelop, ER, golgi-apparaat, lysosomen, vacuolen, blaasjes en celmembraan.',
  ['De onderdelen zijn direct verbonden of wisselen stukken membraan uit via blaasjes. Mitochondriën en chloroplasten horen er niet bij.'], { z: 'gladder ruwer golgi lysosoom vacuole' });
C('gladder', 'L9', 'Glad endoplasmatisch reticulum', 'smooth ER', 'Membraannetwerk zonder ribosomen dat lipiden maakt, stoffen ontgift en Ca²⁺ opslaat.',
  ['Ook de afbraak van koolhydraten loopt er deels. Levercellen ontgiften er medicijnen en alcohol. Bij veel gebruik groeit het ER, waardoor tolerantie ontstaat.'], { z: 'ruwer endomembraan' });
C('ruwer', 'L9', 'Ruw endoplasmatisch reticulum', 'rough ER', 'Membraannetwerk met ribosomen dat secretie-eiwitten en membraan maakt.',
  ['De meeste secretie-eiwitten zijn glycoproteïnen. Ze vertrekken in transportblaasjes naar het golgi-apparaat.'], { z: 'gladder golgi ribosoom' });
C('golgi', 'L9', 'Golgi-apparaat', 'Golgi apparatus', 'Stapel afgeplatte zakjes die producten van het ER bewerkt, sorteert en verstuurt.',
  ['De cis-kant ontvangt, de trans-kant verstuurt. Suikerketens worden er aangepast. Ook maakt het zelf polysachariden, zoals pectine.', 'Volgens het cisternale rijpingsmodel schuiven de zakjes zelf van cis naar trans.'], { z: 'ruwer lysosoom exocytose' });
C('lysosoom', 'L9', 'Lysosoom', 'lysosome', 'Blaasje met hydrolytische enzymen dat macromoleculen verteert, vooral in dierlijke cellen.',
  ['Binnenin is het zuur (rond pH 5). Lekken er wat enzymen uit, dan werken die slecht in het neutrale cytosol.', 'Het verteert opgenomen deeltjes (fagocytose) en versleten celonderdelen (autofagie). Bij de ziekte van Tay-Sachs ontbreekt een enzym voor lipideafbraak.'], { z: 'golgi hydrolyse endocytose' });
C('vacuole', 'L9', 'Vacuole', 'vacuole', 'Groot blaasje met uiteenlopende taken, zoals opslag en waterhuishouding.',
  ['Voedselvacuolen ontstaan bij fagocytose. Contractiele vacuolen pompen water uit zoetwaterprotisten.', 'De centrale vacuole van een plantencel slaat ionen op en laat de cel groeien door water op te nemen.'], { z: 'turgor endomembraan' });
D(5, 'Energie-organellen');
C('endosymbiose', 'L10 B1', 'Endosymbiontentheorie', 'endosymbiont theory', 'Mitochondriën en chloroplasten stammen af van prokaryoten die door een andere cel zijn opgenomen.',
  ['Bewijs: twee membranen, eigen ribosomen, eigen circulair DNA, en ze groeien en delen zelfstandig.', 'Eerst werd een zuurstofgebruikende prokaryoot opgenomen, later bij sommige cellen een fotosynthetische.'], { m: 'Daarom lijkt de elektronentransportketen van bacteriën zoals Paracoccus zo sterk op die van mitochondriën.', z: 'mitochondrion chloroplast tijdlijn' });
C('mitochondrion', 'L10', 'Mitochondrion', 'mitochondrion', 'Organel waar celademhaling plaatsvindt; heeft een glad buitenmembraan en een geplooid binnenmembraan.',
  ['De plooien heten cristae en vergroten het oppervlak. Er zijn twee ruimtes: de intermembraanruimte en de matrix, met eigen DNA en ribosomen.', 'Ook plantencellen hebben mitochondriën.'], { z: 'endosymbiose etk' });
C('chloroplast', 'L10', 'Chloroplast', 'chloroplast', 'Organel in planten en algen dat met lichtenergie suikers maakt.',
  ['Drie ruimtes: intermembraanruimte, stroma en thylakoïdruimte. Een stapel thylakoïden heet een granum.'], { z: 'plastide endosymbiose' });
C('plastide', 'L10', 'Plastiden', 'plastids', 'Familie van plantenorganellen waartoe chloroplasten, amyloplasten en chromoplasten behoren.',
  ['Amyloplasten slaan zetmeel op, chromoplasten bevatten gele en oranje pigmenten.'], { z: 'chloroplast zetmeel' });
C('peroxisoom', 'L10', 'Peroxisoom', 'peroxisome', 'Organel met één membraan dat waterstof op O₂ overdraagt, waarbij H₂O₂ ontstaat en weer wordt afgebroken.',
  ['Het breekt vetzuren af en ontgift alcohol in de lever. H₂O₂ is giftig, maar een enzym in hetzelfde organel zet het om in water.', 'Het hoort niet bij het endomembraansysteem.'], { z: 'mitochondrion zuurstofgif' });
D(5, 'Cytoskelet');
C('cytoskelet', 'L11', 'Cytoskelet', 'cytoskeleton', 'Netwerk van eiwitvezels dat vorm geeft, organellen verankert en beweging mogelijk maakt.',
  ['Drie soorten: microtubuli (dikst), intermediaire filamenten en microfilamenten (dunst). Motoreiwitten lopen er met ATP overheen.'], { z: 'microtubuli microfilament intermediair motoreiwit' });
C('microtubuli', 'L11', 'Microtubuli', 'microtubules', 'Holle buizen van tubuline, ongeveer 25 nm dik; rails voor transport en verdeling van chromosomen.',
  ['De bouwsteen is een dimeer van alfa- en bèta-tubuline. Het plus-uiteinde groeit en krimpt het snelst. Ze zijn bestand tegen samendrukken.', 'In dierlijke cellen ontstaan ze uit het centrosoom.'], { z: 'centrosoom ciliaflagel motoreiwit' });
C('centrosoom', 'L11', 'Centrosoom', 'centrosome', 'Gebied bij de kern van een dierlijke cel waar microtubuli ontstaan, met daarin twee centriolen.',
  ['Een centriool bestaat uit negen tripletten microtubuli in een ring. Planten hebben geen centriolen.'], { z: 'microtubuli' });
C('ciliaflagel', 'L11', 'Eukaryote cilia en flagellen', 'cilia and flagella', 'Celuitsteeksels met microtubuli die bewegen doordat dyneïne paren langs elkaar laat buigen.',
  ['Opbouw 9 + 2: negen dubbele buisjes in een ring en twee enkele in het midden. Het basaallichaam lijkt op een centriool.', 'Cilia zijn kort en talrijk en slaan als roeiriemen. Flagellen zijn lang en golven. Een primair cilium is onbeweeglijk en vangt signalen op.'], { z: 'microtubuli flagel motoreiwit' });
C('microfilament', 'L11', 'Microfilamenten (actine)', 'microfilaments (actin)', 'Dunne dubbele ketens van actine, ongeveer 7 nm; bestand tegen trekkracht.',
  ['Ze vormen de cortex vlak onder het celmembraan en zitten in microvilli. Met myosine zorgen ze voor spiercontractie, amoeboïde beweging en cytoplasmastroming in planten.'], { z: 'motoreiwit intermediair' });
C('intermediair', 'L11', 'Intermediaire filamenten', 'intermediate filaments', 'Stevige, blijvende vezels van 8–12 nm, bijvoorbeeld van keratine.',
  ['Ze komen alleen voor bij sommige dieren, waaronder gewervelden. Ze geven vorm, houden de kern op zijn plek en vormen de lamina.'], { z: 'nucleus celverbinding' });
C('motoreiwit', 'L11', 'Motoreiwitten', 'motor proteins', 'Eiwitten die met energie uit ATP langs het cytoskelet bewegen.',
  ['Kinesine loopt meestal naar het plus-uiteinde van microtubuli (naar buiten), dyneïne naar het min-uiteinde. Myosine loopt over actine.'], { z: 'microtubuli microfilament' });
D(5, 'Buiten de cel');
C('celwandplant', 'L10', 'Plantencelwand', 'plant cell wall', 'Stevige laag van cellulosevezels in een matrix van andere polysachariden en eiwit, buiten het celmembraan.',
  ['Een jonge cel maakt een dunne primaire wand. De middenlamel met pectine plakt buurcellen aan elkaar. Sommige cellen maken nog een secundaire wand tussen membraan en primaire wand.'], { z: 'cellulose turgor plasmodesmata' });
C('ecm', 'L10', 'Extracellulaire matrix', 'extracellular matrix (ECM)', 'Netwerk van glycoproteïnen zoals collageen buiten dierlijke cellen.',
  ['Collageen is met ongeveer 40% het meest voorkomende eiwit in je lichaam. Proteoglycanen vormen een net eromheen. Fibronectine koppelt de matrix aan integrines in het membraan.', 'Integrines zitten binnenin vast aan microfilamenten. Zo kan de matrix het gedrag van de cel sturen.'], { z: 'microfilament celverbinding' });
C('plasmodesmata', 'L10', 'Plasmodesmata', 'plasmodesmata', 'Kanaaltjes door de plantencelwand die het cytoplasma van buurcellen verbinden.',
  ['Water, kleine stoffen en soms eiwitten en RNA kunnen erdoorheen.'], { z: 'celwandplant celverbinding' });
C('celverbinding', 'L10', 'Verbindingen tussen dierlijke cellen', 'tight junctions, desmosomes, gap junctions', 'Drie typen: waterdicht, verankerend en communicerend.',
  ['Tight junctions persen membranen tegen elkaar en voorkomen lekken. Desmosomen werken als klinknagels en zitten vast aan keratine. Gap junctions zijn kanaaltjes, vergelijkbaar met plasmodesmata.'], { z: 'plasmodesmata intermediair' });

L('gemeen', 'prokeuk', 'Wat hebben alle cellen gemeen?', false, [['Celmembraan', 'selectieve barrière'], ['Cytosol', 'halfvloeibare binnenkant'], ['Chromosomen', 'dragen DNA'], ['Ribosomen', 'maken eiwit']]);
L('secr', 'endomembraan', 'Route van een secretie-eiwit', true, [['Ribosoom op het ruw ER', ''], ['Lumen van het ER', 'vouwen, suikers erop'], ['Transportblaasje', ''], ['Cis-kant van het golgi', 'ontvangst'], ['Trans-kant van het golgi', 'verzending'], ['Celmembraan', 'exocytose']]);
L('org', 'compartiment', 'Organellen en hun taak', false, [['Glad ER', 'lipiden maken en ontgiften'], ['Ruw ER', 'secretie-eiwitten maken'], ['Golgi-apparaat', 'bewerken en sorteren'], ['Lysosoom', 'verteren'], ['Mitochondrion', 'celademhaling'], ['Chloroplast', 'fotosynthese'], ['Peroxisoom', 'H₂O₂ maken en afbreken']], 'L9 L10');
L('plantdier', 'compartiment', 'Wel in een plantencel, niet in een dierlijke cel', false, [['Celwand', 'stevigheid'], ['Chloroplasten', 'fotosynthese'], ['Centrale vacuole', 'opslag en groei'], ['Plasmodesmata', 'verbinding tussen cellen']], 'L9 L10');
L('cyto', 'cytoskelet', 'Drie soorten vezels van het cytoskelet', false, [['Microtubuli', 'tubuline, 25 nm, hol'], ['Intermediaire filamenten', 'o.a. keratine, 8–12 nm, blijvend'], ['Microfilamenten', 'actine, 7 nm, trekkracht']]);
L('junct', 'celverbinding', 'Verbindingen tussen dierlijke cellen', false, [['Tight junction', 'voorkomt lekken'], ['Desmosoom', 'verankert als klinknagel'], ['Gap junction', 'laat kleine stoffen door']]);
L('endobew', 'endosymbiose', 'Bewijs voor de endosymbiontentheorie', false, [['Dubbel membraan', ''], ['Eigen ribosomen', ''], ['Eigen circulair DNA', ''], ['Zelfstandige groei en deling', '']]);

F('microscopie', 'Welke microscoop gebruik je voor het oppervlak van een cel in 3D?', ['SEM', 'TEM', 'Gewone lichtmicroscoop', 'Fluorescentiemicroscoop']);
F('fractionering', 'Welk onderdeel zakt het eerst uit bij differentiële centrifugatie?', ['Kernen', 'Ribosomen', 'Mitochondriën', 'Losse eiwitten']);
F('oppervlak', 'Een kubus wordt 2 keer zo lang per zijde. Wat gebeurt er met de oppervlakte-volumeverhouding?', ['Die halveert', 'Die verdubbelt', 'Die blijft gelijk', 'Die wordt 4 keer zo klein']);
F('oppervlak', 'Wat is de oppervlakte-volumeverhouding van een bolvormige cel met straal r?', ['3/r', 'r/3', '4πr²', '3r'], 'B1');
F('nucleolus', 'Wat wordt er in de nucleolus gemaakt?', ['rRNA en ribosoomdelen', 'mRNA voor export', 'Lipiden', 'ATP']);
F('ribosoom', 'Waar worden eiwitten voor uitscheiding gemaakt?', ['Op gebonden ribosomen', 'Op vrije ribosomen', 'In de kern', 'In het glad ER']);
F('ribosoom', 'Welk type ribosoom hebben bacteriën?', ['70S', '80S', '60S', '40S'], 'B8 B1');
F('gladder', 'Welke cellen hebben veel glad ER?', ['Levercellen die ontgiften', 'Cellen die veel eiwit uitscheiden', 'Rode bloedcellen', 'Bacteriën']);
F('golgi', 'Welke kant van het golgi-apparaat ontvangt blaasjes van het ER?', ['Cis', 'Trans', 'Beide', 'Geen van beide']);
F('lysosoom', 'Hoe heet het verteren van eigen celonderdelen?', ['Autofagie', 'Fagocytose', 'Exocytose', 'Apoptose']);
F('endomembraan', 'Welk organel hoort NIET bij het endomembraansysteem?', ['Mitochondrion', 'Golgi-apparaat', 'Lysosoom', 'Ruw ER']);
F('mitochondrion', 'Hoe heten de plooien van het mitochondriale binnenmembraan?', ['Cristae', 'Grana', 'Cisternae', 'Thylakoïden']);
F('ciliaflagel', 'Welke opbouw hebben beweeglijke eukaryote cilia?', ['9 + 2', '9 tripletten', '9 + 0', '7 + 2']);
F('ciliaflagel', 'Welk motoreiwit laat cilia buigen?', ['Dyneïne', 'Kinesine', 'Myosine', 'Actine']);
F('motoreiwit', 'Welk motoreiwit brengt een blaasje van het centrum naar de rand van de cel?', ['Kinesine', 'Dyneïne', 'Myosine', 'Tubuline']);
F('intermediair', 'Welke vezels blijven bestaan nadat een huidcel is gestorven?', ['Intermediaire filamenten', 'Microtubuli', 'Microfilamenten', 'Geen']);
F('ecm', 'Welk eiwit verbindt de extracellulaire matrix met het cytoskelet?', ['Integrine', 'Collageen', 'Keratine', 'Tubuline']);
F('celverbinding', 'Welke verbinding lijkt qua functie het meest op plasmodesmata?', ['Gap junction', 'Tight junction', 'Desmosoom', 'Integrine']);
