/* Skema og spørgsmål. Typer:
   mc: o = svarmuligheder, a = nummeret på det rigtige (0 = første).
   farve: mix = de to farver der blandes, hex = facit, navn = farvens navn. Eleverne finder farven på et farvekort
   num: a = tal, u = enhed. Tættest på får flest point
   tegn: form = figuren, eleverne skal tegne (se FORM i index.html). Vurderes automatisk, og værten kan ændre det
   order: o i rigtig rækkefølge (blandes for klassen)
   komma: w = sætningen uden komma, a = numrene på de ord, der skal have komma efter sig (0 = første ord)
   ord: w = sætningen, a = nummeret på det rigtige ord
   kort: by, land, lat, lon. I geografi gives pointene samlet til sidst, i andre fag med det samme
   Pynt på tavlen: big = stor tekst, fig = tegning, img = billede. s = sekunder. f = forklaring ved svaret. */
self.PLAN=['mat','dan','F','bil','geo','F','nat','kem','F','his','rel'];
self.TID=['8.00','8.45','9.30','9.50','10.35','11.20','12.00','12.45','13.30','13.45','14.30','15.15'];
self.FAG={
mat:{t:'Matematik',d:'Lommeregneren må blive i tasken. Her er ingen regnestykker, men du skal kunne tegne.',q:[
 {id:'m1',k:'tegn',s:45,q:'Hvordan ser et trapez ud?',form:'trapez',f:'Et trapez har to parallelle sider, som ikke er lige lange.'},
 {id:'m2',k:'mc',s:25,q:'Hvordan begynder pi?',big:'π',o:['3,1514','3,1451','3,4115','3,1415'],a:3,f:'3,14159 og så videre. Decimalerne stopper aldrig og gentager sig ikke.'},
 {id:'m6',k:'tegn',s:45,q:'Hvordan ser en deltoide ud?',form:'deltoide',f:'En deltoide kaldes også en dragefirkant. Den har to par lige lange nabosider, ligesom en papirdrage.'},
 {id:'m4',k:'mc',s:25,q:'Hvad hedder den længste side i en retvinklet trekant?',fig:'trekant',o:['Katete','Median','Hypotenuse','Diagonal'],a:2,f:'Hypotenusen ligger over for den rette vinkel. De to andre sider er kateter.'},
 {id:'m5',k:'mc',s:30,q:'Hvilket af tallene er et primtal?',o:['21','27','29','33'],a:2,f:'29 kan kun deles med 1 og sig selv. De tre andre kan deles med 3.'}]},
dan:{t:'Dansk',d:'Sæt kommaer, og find ordene. I trykker direkte i sætningen på telefonen.',q:[
 {id:'d1',k:'komma',s:45,q:'Sæt kommaet',w:'Når klokken ringer løber alle ud i skolegården.',a:[2],f:'Ledsætningen “Når klokken ringer” står først, så kommaet sættes, hvor den slutter.'},
 {id:'d2',k:'ord',s:30,q:'Find stedordet',w:'I går glemte han madpakken derhjemme.',a:3,f:'“Han” er et personligt stedord, også kaldet pronomen.'},
 {id:'d3',k:'ord',s:30,q:'Find biordet',w:'Hunden spiser altid min madpakke.',a:2,f:'“Altid” er et biord, også kaldet adverbium. “Min” er et stedord.'},
 {id:'d4',k:'komma',s:50,q:'Sæt alle kommaer',w:'I madpakken lå rugbrød leverpostej gulerødder og en småkage.',a:[3,4],f:'Der er komma mellem leddene i en opremsning, men ikke før “og”.'},
 {id:'d5',k:'mc',s:25,q:'Hvilken sætning er rigtig?',o:['Jeg køre i bus','Jeg vil gerne kører','Hun kører i skole','Kan du kører mig?'],a:2,f:'Nutid ender på -r: hun kører. Efter “vil” og “kan” er det navnemåde: at køre.'}]},
bil:{t:'Billedkunst',d:'Hvem har malet billedet, og hvad sker der, når farverne blandes? Farven finder I selv på et farvekort.',q:[
 {id:'b1',k:'mc',s:25,q:'Hvem har malet det?',img:'billeder/maleri1.jpg',o:['Claude Monet','Paul Cézanne','Vincent van Gogh','Paul Gauguin'],a:2,f:'Stjernenat, malet i 1889.'},
 {id:'b2',k:'mc',s:25,q:'Hvem har malet det?',img:'billeder/maleri4.jpg',o:['P.S. Krøyer','Michael Ancher','Vilhelm Hammershøi','L.A. Ring'],a:0,f:'Hip hip hurra fra Skagen, færdig i 1888. Skål!'},
 {id:'b3',k:'farve',s:40,q:'Du blander rød og grøn maling. Hvad får du?',mix:['#d6322c','#2f9a45'],hex:'#7a4a2b',navn:'Brun',f:'Rød og grøn er komplementærfarver. I maling dæmper de hinanden og bliver brune.'},
 {id:'b4',k:'mc',s:25,q:'Hvem har malet det?',img:'billeder/maleri2.jpg',o:['Gustav Klimt','Egon Schiele','Paul Klee','Edvard Munch'],a:3,f:'Skriget fra 1893. Munch lavede flere udgaver af det.'},
 {id:'b5',k:'farve',s:40,q:'Nu blander du rødt og grønt lys. Hvad får du?',mix:['#ff0000','#00ff00'],hex:'#ffff00',navn:'Gul',f:'Lys lægges sammen. Det er sådan, en skærm laver gul.'},
 {id:'b6',k:'mc',s:25,q:'Hvem har malet det?',img:'billeder/maleri3.jpg',o:['Rembrandt','Johannes Vermeer','Leonardo da Vinci','Frans Hals'],a:1,f:'Pige med perleørering fra omkring 1665.'}]},
geo:{t:'Geografi',d:'I får et verdenskort på telefonen. Sæt en nål, hvor byen ligger. Knib for at zoome. Pointene gives først efter den femte by: den, der samlet er længst væk, får 0, næste får 1 og så videre op.',q:[
 {id:'g1',k:'kort',s:45,by:'Kairo',land:'Egypten',lat:30.04,lon:31.24},
 {id:'g2',k:'kort',s:45,by:'Sydney',land:'Australien',lat:-33.87,lon:151.21},
 {id:'g3',k:'kort',s:45,by:'Buenos Aires',land:'Argentina',lat:-34.60,lon:-58.38},
 {id:'g4',k:'kort',s:45,by:'Bangkok',land:'Thailand',lat:13.76,lon:100.50},
 {id:'g5',k:'kort',s:45,by:'Ulan Bator',land:'Mongoliet',lat:47.89,lon:106.91}]},
nat:{t:'Natur og teknik',d:'Planter, dyr og kroppen.',q:[
 {id:'n1',k:'mc',s:25,q:'Hvad optager planter fra luften, når de laver fotosyntese?',o:['Ilt','Brint','Kvælstof','Kuldioxid'],a:3,f:'Planten bruger kuldioxid, vand og sollys til at lave sukker og ilt.'},
 {id:'n2',k:'mc',s:25,q:'Hvad hedder det grønne stof i blade?',o:['Klorofyl','Keratin','Karoten','Kollagen'],a:0,f:'Klorofyl, også kaldet bladgrønt, fanger lyset fra solen.'},
 {id:'n3',k:'mc',s:25,q:'Hvor mange hjerter har en blæksprutte?',o:['1','2','3','8'],a:2,f:'To hjerter pumper blod til gællerne og ét til resten af kroppen.'},
 {id:'n4',k:'mc',s:25,q:'Hvilket pattedyr lægger æg?',o:['Bæver','Næbdyr','Flagermus','Odder'],a:1,f:'Kun næbdyret og myrepindsvinene er pattedyr, der lægger æg.'},
 {id:'n5',k:'mc',s:25,q:'Hvad er kroppens største organ?',o:['Leveren','Lungerne','Tarmene','Huden'],a:3,f:'Hos en voksen er huden halvanden til to kvadratmeter.'}]},
kem:{t:'Kemi',d:'Formler og det periodiske system. Husk kittel og briller.',q:[
 {id:'k1',k:'mc',s:25,q:'Hvad er det til daglig?',big:'NaCl',o:['Køkkensalt','Natron','Eddike','Sukker'],a:0,f:'Natriumklorid er helt almindeligt salt.'},
 {id:'k2',k:'mc',s:25,q:'Hvilket grundstof er det?',fig:'au',o:['Sølv','Aluminium','Guld','Argon'],a:2,f:'Au kommer af det latinske ord aurum.'},
 {id:'k3',k:'mc',s:25,q:'Hvilket grundstof er nummer 1 i det periodiske system?',o:['Helium','Brint','Ilt','Kulstof'],a:1,f:'Brint, også kaldet hydrogen, har kun én proton.'},
 {id:'k4',k:'mc',s:30,q:'Hvad er formlen for alkoholen i dit glas?',o:['CH₄','H₂O₂','NH₃','C₂H₅OH'],a:3,f:'Ethanol. De andre er metan, brintoverilte og ammoniak, så hold dig fra dem.'},
 {id:'k5',k:'mc',s:25,q:'Hvad er pH-værdien i rent vand?',o:['0','7','10','14'],a:1,f:'7 er neutralt. Lavere er surt, højere er basisk.'}]},
his:{t:'Historie',d:'Fra pyramiderne til Berlinmuren.',q:[
 {id:'h1',k:'mc',s:25,q:'Hvilken by blev begravet, da Vesuv gik i udbrud i år 79?',o:['Troja','Kartago','Sparta','Pompeji'],a:3,f:'Aske og sten dækkede byen, som blev gravet frem igen fra 1700-tallet.'},
 {id:'h2',k:'num',s:35,q:'Hvilket år faldt Berlinmuren?',a:1989,u:'år',f:'Den 9. november 1989, efter 28 år.'},
 {id:'h3',k:'order',s:50,q:'Sæt i rækkefølge. Det ældste først.',o:['Keopspyramiden bygges','Julius Cæsar myrdes','Columbus når Amerika','Den franske revolution'],f:'Cirka 2560 f.Kr., 44 f.Kr., 1492 og 1789.'},
 {id:'h4',k:'mc',s:25,q:'Hvilket land gav USA Frihedsgudinden?',o:['Storbritannien','Frankrig','Italien','Spanien'],a:1,f:'Hun blev indviet i New York i 1886.'},
 {id:'h5',k:'mc',s:25,q:'Hvilken krig varede fra 1337 til 1453?',o:['Hundredårskrigen','Trediveårskrigen','Syvårskrigen','Rosekrigene'],a:0,f:'Hundredårskrigen mellem England og Frankrig varede altså 116 år.'}]},
rel:{t:'Religion',d:'Seks spørgsmål om seks religioner.',q:[
 {id:'r1',k:'mc',s:25,q:'Hvad hedder Thors hammer?',o:['Gungner','Draupner','Mjølner','Skidbladner'],a:2,f:'Gungner er Odins spyd, Draupner hans ring, og Skidbladner er Frejs skib.'},
 {id:'r7',k:'kort',s:45,by:'Mekka',land:'Saudi-Arabien',lat:21.42,lon:39.83,f:'Muslimer verden over beder i retning af Kabaen i Mekka.'},
 {id:'r3',k:'mc',s:25,q:'Hvad hedder jødernes ugentlige hviledag?',o:['Hanukka','Sabbat','Pesach','Purim'],a:1,f:'Sabbatten varer fra fredag aften til lørdag aften.'},
 {id:'r4',k:'mc',s:25,q:'Hvilken religion er lysfesten diwali først og fremmest kendt fra?',o:['Buddhisme','Shinto','Islam','Hinduisme'],a:3,f:'Diwali fejres også af jainister, sikher og nogle buddhister.'},
 {id:'r5',k:'mc',s:25,q:'Hvad hedder buddhismens mål, hvor lidelsen hører op?',o:['Karma','Nirvana','Samsara','Dharma'],a:1,f:'Nirvana er friheden fra samsara, kredsløbet af genfødsler.'},
 {id:'r6',k:'mc',s:25,q:'Hvad fejrer kristne i pinsen?',o:['Jesus bliver født','Jesus står op af graven','Helligånden kommer','Jesus rider ind i Jerusalem'],a:2,f:'Pinsen ligger 50 dage efter påske og kaldes kirkens fødselsdag.'}]}
};
self.FRI=[{t:'Frikvarter',d:'Skål med dem, der sidder ved siden af dig.'},{t:'Spisefrikvarter',d:'Fyld glassene op, og find noget at spise. Skål på tværs af bordet.'},{t:'Sidste frikvarter',d:'Skål for klassens nuværende nummer sidst.'}];
