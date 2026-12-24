/* Domein 1: macromoleculen (Campbell H5) */
D(1, 'Bouwprincipe');
C('polymeer', 'L1', 'Polymeer', 'polymer', 'Lang molecuul dat bestaat uit veel gelijke of sterk op elkaar lijkende bouwstenen, met covalente bindingen aaneengeregen.',
  ['Koolhydraten (polysachariden), eiwitten en nucleïnezuren zijn echte polymeren. De losse bouwsteen heet een monomeer.', 'Lipiden zijn géén polymeren: ze bestaan niet uit een keten van herhaalde monomeren.'], { z: 'dehydratatie hydrolyse' });
C('dehydratatie', 'L1', 'Dehydratatiereactie', 'dehydration reaction', 'Koppelt twee monomeren covalent aan elkaar, waarbij een watermolecuul vrijkomt.',
  ['De ene bouwsteen levert een OH-groep, de andere een H. Samen vormen die water.', 'Enzymen versnellen dit proces. Zo groeit een polymeer steeds met één monomeer.'], { z: 'hydrolyse polymeer' });
C('hydrolyse', 'L1', 'Hydrolyse', 'hydrolysis', 'Verbreekt de binding tussen twee monomeren door een watermolecuul toe te voegen.',
  ['Dit is het omgekeerde van de dehydratatiereactie. Vertering van voedsel in je darm berust op hydrolyse.'], { z: 'dehydratatie lysosoom' });
D(1, 'Koolhydraten');
C('monosacharide', 'L1', 'Monosacharide', 'monosaccharide', 'Enkelvoudige suiker, meestal met een formule die een veelvoud is van CH₂O.',
  ['Glucose (C₆H₁₂O₆) is de belangrijkste. Suikers hebben een carbonylgroep en meerdere hydroxylgroepen.', 'Ze worden ingedeeld naar de plaats van de carbonylgroep (aldose of ketose) en naar het aantal C-atomen (triose, pentose, hexose). In water sluiten de meeste zich tot een ring.', 'Monosachariden zijn brandstof voor de cel en grondstof voor andere moleculen.'], { z: 'disacharide polysacharide' });
C('disacharide', 'L1', 'Disacharide', 'disaccharide', 'Twee enkelvoudige suikers die met een glycosidische binding aan elkaar vastzitten.',
  ['Maltose = glucose + glucose. Sacharose (tafelsuiker) = glucose + fructose. Lactose (melksuiker) = glucose + galactose.'], { z: 'glycosidisch monosacharide' });
C('glycosidisch', 'L1', 'Glycosidische binding', 'glycosidic linkage', 'Covalente binding tussen twee suikers, ontstaan door een dehydratatiereactie.',
  ['De stand van de OH-groep op C1 bepaalt of de binding alfa of bèta is. In zetmeel en glycogeen zitten alfa-bindingen, in cellulose bèta-bindingen.', 'Dat kleine verschil heeft grote gevolgen: enzymen die alfa-bindingen knippen, kunnen cellulose niet afbreken.'], { z: 'zetmeel cellulose' });
C('polysacharide', 'L1', 'Polysacharide', 'polysaccharide', 'Keten van honderden tot duizenden suikers, gebruikt als opslag of als bouwmateriaal.',
  ['Opslag: zetmeel (planten) en glycogeen (dieren). Bouw: cellulose (plantencelwand) en chitine (exoskelet van geleedpotigen en celwand van schimmels).'], { z: 'zetmeel glycogeen cellulose' });
C('zetmeel', 'L1', 'Zetmeel', 'starch', 'Opslagvorm van glucose in planten, bestaande uit amylose en amylopectine.',
  ['Amylose is onvertakt, met alfa-1,4-bindingen. Amylopectine is vertakt, met alfa-1,6-bindingen op de vertakkingspunten.', 'Planten bewaren zetmeel als korrels in plastiden, zoals de amyloplast.'], { z: 'glycogeen plastide' });
C('glycogeen', 'L1 B2', 'Glycogeen', 'glycogen', 'Sterk vertakte opslagvorm van glucose in dieren, vooral in lever- en spiercellen.',
  ['Het lijkt op amylopectine, maar heeft meer vertakkingen. Daardoor kan glucose snel op veel plaatsen tegelijk worden vrijgemaakt.'], { m: 'Ook bacteriën slaan glycogeen op, als inclusie in het cytoplasma. Het is daar een reserve van koolstof én energie, net als PHB.', z: 'zetmeel phb' });
C('cellulose', 'L1', 'Cellulose', 'cellulose', 'Onvertakt bouwpolysacharide van glucose met bèta-1,4-bindingen; hoofdbestanddeel van de plantencelwand.',
  ['Door de bèta-binding zijn de ketens recht. Naast elkaar liggende ketens vormen waterstofbruggen en bundelen zich tot sterke microfibrillen.', 'De meeste dieren kunnen cellulose niet verteren. Voor de mens is het vezel. Sommige microben, bijvoorbeeld in de pens van een koe, kunnen het wel afbreken.'], { z: 'glycosidisch celwandplant' });
D(1, 'Lipiden');
C('lipiden', 'L3', 'Lipiden', 'lipids', 'Diverse groep hydrofobe moleculen die slecht met water mengen.',
  ['De drie belangrijkste soorten zijn vetten, fosfolipiden en steroïden. Ze zijn hydrofoob doordat ze vooral uit koolwaterstofketens bestaan.', 'Het zijn geen polymeren en ze zijn kleiner dan de echte macromoleculen.'], { z: 'triglyceride fosfolipide steroide' });
C('triglyceride', 'L3', 'Triglyceride', 'triacylglycerol / fat', 'Vetmolecuul van één glycerol met drie vetzuren, verbonden door esterbindingen.',
  ['Bij de vorming ontstaan drie esterbindingen en komen drie watermoleculen vrij.', 'Vet is compacte energieopslag: per gram ruim twee keer zoveel energie als zetmeel. Het isoleert ook en beschermt organen.'], { z: 'verzadigd dehydratatie' });
C('verzadigd', 'L3', 'Verzadigd en onverzadigd vetzuur', 'saturated / unsaturated fatty acid', 'Onderscheid op basis van dubbele bindingen: zonder dubbele binding is de keten recht, met een cis-dubbele binding zit er een knik in.',
  ['Rechte ketens pakken dicht op elkaar, dus vet met verzadigde vetzuren is vast bij kamertemperatuur (boter). Knikken houden de ketens uit elkaar, dus olie blijft vloeibaar.', 'In een membraan werkt het hetzelfde: meer onverzadigde vetzuren geeft een vloeibaarder membraan.'], { z: 'triglyceride vloeibaarheid' });
C('fosfolipide', 'L3 B2', 'Fosfolipide', 'phospholipid', 'Molecuul met een hydrofiele kop (met fosfaat) en twee hydrofobe vetzuurstaarten; hoofdbestanddeel van celmembranen.',
  ['Glycerol draagt hier twee vetzuren en één fosfaatgroep. Het molecuul is amfipathisch: het heeft een hydrofiel én een hydrofoob deel.', 'In water vormen fosfolipiden vanzelf een dubbellaag met de staarten naar binnen.'], { m: 'Bij Archaea zijn de staarten geen vetzuren maar isoprenoïden, met etherbindingen aan glycerol in plaats van esterbindingen. Zie de kaart Archaeaal membraan.', z: 'dubbellaag archaeamembraan' });
C('steroide', 'L3', 'Steroïde', 'steroid', 'Lipide met een skelet van vier aan elkaar gekoppelde koolstofringen.',
  ['Cholesterol is het bekendste voorbeeld. Het zit in dierlijke membranen en is de grondstof voor onder andere de geslachtshormonen.'], { z: 'cholesterol' });
D(1, 'Eiwitten');
C('aminozuur', 'L1', 'Aminozuur', 'amino acid', 'Bouwsteen van eiwitten: een centraal C-atoom met een aminogroep, een carboxylgroep, een H-atoom en een variabele zijketen (R-groep).',
  ['Er zijn 20 soorten. De R-groep bepaalt de eigenschappen: 9 zijn apolair (hydrofoob), 6 polair en 5 elektrisch geladen (2 zuur, 3 basisch).'], { z: 'peptidebinding tertiair' });
C('peptidebinding', 'L1', 'Peptidebinding', 'peptide bond', 'Covalente binding tussen de carboxylgroep van het ene aminozuur en de aminogroep van het volgende.',
  ['Hij ontstaat door een dehydratatiereactie. De keten heet een polypeptide en heeft een N-terminus (aminokant) en een C-terminus (carboxylkant).'], { z: 'aminozuur primair' });
C('primair', 'L1', 'Primaire structuur', 'primary structure', 'De volgorde van de aminozuren in een polypeptide.',
  ['De volgorde ligt vast in het DNA en bepaalt uiteindelijk alle hogere structuren. Bij sikkelcelziekte is één aminozuur in hemoglobine anders (valine in plaats van glutaminezuur).'], { z: 'secundair peptidebinding' });
C('secundair', 'L1', 'Secundaire structuur', 'secondary structure', 'Regelmatige oprolling of vouwing (alfa-helix of bèta-plaat) door waterstofbruggen tussen delen van de ruggengraat.',
  ['Let op: de R-groepen doen hier niet aan mee, alleen de polypeptide-ruggengraat.'], { z: 'primair tertiair' });
C('tertiair', 'L1', 'Tertiaire structuur', 'tertiary structure', 'De totale driedimensionale vorm van één polypeptide door interacties tussen de zijketens.',
  ['Meespelende krachten zijn hydrofobe interacties, vanderwaalskrachten, waterstofbruggen, ionbindingen en disulfidebruggen.', 'De disulfidebrug tussen twee cysteïnes is covalent en dus het sterkst.'], { z: 'secundair quaternair' });
C('quaternair', 'L1', 'Quaternaire structuur', 'quaternary structure', 'Ontstaat als twee of meer polypeptiden samen één werkend eiwit vormen.',
  ['Voorbeelden zijn hemoglobine (vier subunits) en collageen (drie om elkaar gewonden ketens). Niet elk eiwit heeft dit niveau.'], { z: 'tertiair' });
C('denaturatie', 'L1 B4', 'Denaturatie', 'denaturation', 'Verlies van de natuurlijke vorm van een eiwit, waardoor het niet meer werkt.',
  ['Oorzaken zijn een verkeerde pH, te hoge temperatuur, te veel zout of een organisch oplosmiddel. De zwakke bindingen verbreken, de primaire structuur blijft intact.', 'Soms vouwt een eiwit weer terug als de omstandigheden normaal worden.'], { m: 'Denaturatie van een essentieel eiwit bepaalt de maximumtemperatuur waarbij een microbe kan groeien.', z: 'tertiair kardinaal' });
D(1, 'Nucleïnezuren');
C('nucleotide', 'L1', 'Nucleotide', 'nucleotide', 'Bouwsteen van DNA en RNA: een stikstofbase, een pentose en één of meer fosfaatgroepen.',
  ['Zonder fosfaat heet het een nucleoside. Pyrimidinen (C, T, U) hebben één ring, purinen (A, G) hebben er twee.', 'De suiker is ribose in RNA en deoxyribose in DNA.'], { z: 'fosfodiester dna atp' });
C('fosfodiester', 'L1', 'Fosfodiesterbinding', 'phosphodiester linkage', 'Verbindt nucleotiden via een fosfaatgroep tussen de suikers, van 3′ naar 5′.',
  ['Zo ontstaat een suiker-fosfaat-ruggengraat met een 5′- en een 3′-uiteinde.'], { z: 'nucleotide' });
C('dna', 'L1', 'DNA en RNA', 'DNA and RNA', 'Dragers van erfelijke informatie: de ene is meestal een dubbele helix met T, de andere meestal enkelstrengs met U.',
  ['In DNA lopen de twee strengen antiparallel en paren A met T en G met C via waterstofbruggen. In RNA komt uracil op de plaats van thymine.', 'De informatie stroomt van DNA naar RNA naar eiwit.'], { z: 'nucleotide ribosoom' });

L('mac', 'polymeer', 'Vier klassen grote biomoleculen en hun bouwstenen', false, [['Koolhydraten', 'monosachariden'], ['Eiwitten', 'aminozuren'], ['Nucleïnezuren', 'nucleotiden'], ['Lipiden', 'geen polymeer; vaak glycerol en vetzuren']]);
L('bind', 'dehydratatie', 'Welke binding hoort bij welk molecuul?', false, [['Glycosidische binding', 'tussen suikers'], ['Peptidebinding', 'tussen aminozuren'], ['Fosfodiesterbinding', 'tussen nucleotiden'], ['Esterbinding', 'tussen glycerol en vetzuur']]);
L('disa', 'disacharide', 'Disachariden', false, [['Maltose', 'glucose + glucose'], ['Sacharose', 'glucose + fructose'], ['Lactose', 'glucose + galactose']]);
L('polys', 'polysacharide', 'Polysachariden', false, [['Zetmeel', 'opslag in planten, alfa-bindingen'], ['Glycogeen', 'opslag in dieren, sterk vertakt'], ['Cellulose', 'plantencelwand, bèta-bindingen'], ['Chitine', 'exoskelet en schimmelcelwand']]);
L('eiwniv', 'primair', 'Structuurniveaus van een eiwit', true, [['Primair', 'volgorde van aminozuren'], ['Secundair', 'helix of plaat door H-bruggen in de ruggengraat'], ['Tertiair', '3D-vorm door interacties tussen R-groepen'], ['Quaternair', 'meerdere polypeptiden samen']]);
L('eiwf', 'aminozuur', 'Functies van eiwitten', false, [['Enzymatisch', 'reacties versnellen'], ['Afweer', 'antilichamen'], ['Opslag', 'bijv. caseïne in melk'], ['Transport', 'bijv. hemoglobine'], ['Hormonaal', 'bijv. insuline'], ['Receptor', 'signalen opvangen'], ['Beweging', 'bijv. actine en myosine'], ['Structuur', 'bijv. keratine en collageen']]);

F('polymeer', 'Welke groep grote biomoleculen bestaat NIET uit polymeren?', ['Lipiden', 'Eiwitten', 'Koolhydraten', 'Nucleïnezuren']);
F('dehydratatie', 'Hoeveel watermoleculen komen vrij als je een keten van 10 monomeren maakt?', ['9', '10', '11', '5']);
F('monosacharide', 'Wat is de molecuulformule van glucose?', ['C₆H₁₂O₆', 'C₆H₁₀O₅', 'C₁₂H₂₂O₁₁', 'C₅H₁₀O₅']);
F('glycosidisch', 'Waarom kan de mens zetmeel wel en cellulose niet verteren?', ['Onze enzymen knippen alfa-bindingen, geen bèta-bindingen', 'Cellulose bestaat niet uit glucose', 'Cellulose is te sterk vertakt', 'Zetmeel is oplosbaar in vet']);
F('zetmeel', 'Wat is het verschil tussen amylose en amylopectine?', ['Amylose is onvertakt, amylopectine vertakt', 'Amylose is dierlijk, amylopectine plantaardig', 'Amylose heeft bèta-bindingen', 'Amylopectine bestaat uit fructose']);
F('triglyceride', 'Hoeveel esterbindingen heeft een triglyceride?', ['3', '1', '2', '4']);
F('verzadigd', 'Waarom is olijfolie vloeibaar bij kamertemperatuur?', ['Cis-dubbele bindingen geven knikken, dus de ketens pakken slecht', 'De vetzuren zijn verzadigd', 'Olie bevat geen glycerol', 'De ketens zijn vertakt']);
F('aminozuur', 'Hoe zijn de 20 aminozuren verdeeld?', ['9 apolair, 6 polair, 5 geladen', '6 apolair, 9 polair, 5 geladen', '10 apolair, 10 polair', '5 apolair, 6 polair, 9 geladen']);
F('secundair', 'Welke bindingen houden een alfa-helix bij elkaar?', ['Waterstofbruggen in de ruggengraat', 'Disulfidebruggen', 'Ionbindingen tussen R-groepen', 'Peptidebindingen']);
F('tertiair', 'Welke binding in de tertiaire structuur is covalent?', ['Disulfidebrug', 'Waterstofbrug', 'Hydrofobe interactie', 'Ionbinding']);
F('denaturatie', 'Welk structuurniveau blijft intact bij denaturatie?', ['Primair', 'Secundair', 'Tertiair', 'Quaternair']);
F('nucleotide', 'Welke basen zijn purinen?', ['Adenine en guanine', 'Cytosine en thymine', 'Adenine en thymine', 'Cytosine en guanine']);
F('dna', 'Wat onderscheidt RNA van DNA?', ['Ribose en uracil', 'Deoxyribose en uracil', 'Ribose en thymine', 'Deoxyribose en thymine']);
