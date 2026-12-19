// OCTUNO - WERKRIVIER
// Laad na river-config.js en de bestaande lesbestanden, vóór app.js.
(function () {
    "use strict";
    const river = window.riverConfig?.rivers.find(r => r.id === "work");
    if (!river || !Array.isArray(window.lessons)) {
        console.error("Octuno: laad work-lessons.js vóór app.js.");
        return;
    }
    const ids = Array.from({length: 15}, (_, i) =>
        "it-work-" + String(i + 1).padStart(2, "0")
    );
    // Bestaande, eventueel inmiddels handmatig aangemaakte lessen nooit overschrijven.
    if (river.lessonIds.some(id => !ids.includes(id))) {
        console.warn("Octuno: afwijkende Werkrivier; bestaande route behouden.");
        return;
    }

    // [Italiaans, Nederlandse uitspraak, Nederlands]
    const data = [
        {
            title: "Werk en beroepen",
            grammar: "Faccio il/la ... betekent 'ik werk als ...'. Lavoro come ... kan ook. In + plaats: lavoro in officina; a + stad: lavoro a Roma. Sono + beroep wordt vaak zonder lidwoord gebruikt.",
            words: [
                ["lavoro","la-vo-ro","werk"],
                ["mestiere","mes-tjè-re","beroep"],
                ["meccanico","mek-ka-nie-ko","monteur"],
                ["impiegato","im-pje-ga-to","kantoormedewerker"],
                ["operaio","o-pe-ra-jo","arbeider"],
                ["autista","au-ties-ta","chauffeur"],
                ["commesso","kom-mès-so","winkelmedewerker"],
                ["cuoco","kwo-ko","kok"]
            ],
            sentences: [
                ["Faccio il meccanico.","fat-tsjo il mek-ka-nie-ko","Ik werk als monteur."],
                ["Lavoro in officina.","la-vo-ro in of-fie-tsjie-na","Ik werk in een werkplaats."],
                ["Che lavoro fai?","ke la-vo-ro faj","Wat voor werk doe je?"],
                ["Sono autista.","so-no au-ties-ta","Ik ben chauffeur."]
            ]
        },
        {
            title: "Op de werkvloer",
            grammar: "Questo/questa betekent 'deze' of 'dit'; quello/quella betekent 'die' of 'dat'. Het bijvoeglijk naamwoord en aanwijzend woord passen bij het geslacht van het zelfstandig naamwoord.",
            words: [
                ["collega","kol-lè-ga","collega"],
                ["responsabile","res-pon-sa-bie-le","leidinggevende"],
                ["squadra","skwa-dra","team"],
                ["ufficio","oef-fie-tsjo","kantoor"],
                ["officina","of-fie-tsjie-na","werkplaats"],
                ["reparto","re-par-to","afdeling"],
                ["magazzino","ma-gad-dzie-no","magazijn"],
                ["azienda","a-dzjèn-da","bedrijf"]
            ],
            sentences: [
                ["Questa è la mia collega.","kwes-ta è la mie-a kol-lè-ga","Dit is mijn collega."],
                ["Il responsabile è in ufficio.","il res-pon-sa-bie-le è in oef-fie-tsjo","De leidinggevende is op kantoor."],
                ["Dov'è il magazzino?","do-vè il ma-gad-dzie-no","Waar is het magazijn?"],
                ["Lavoriamo nella stessa squadra.","la-vo-rja-mo nel-la stès-sa skwa-dra","We werken in hetzelfde team."]
            ]
        },
        {
            title: "Werktijden en roosters",
            grammar: "Alle + tijd geeft een tijdstip aan, bijvoorbeeld alle otto. Dalle ... alle ... betekent 'van ... tot ...'. Bij una (één uur) gebruik je all'una. Inizio en finisco zijn ik-vormen.",
            words: [
                ["turno","toer-no","dienst"],
                ["orario","o-ra-rjo","rooster"],
                ["pausa","pau-za","pauze"],
                ["mattina","mat-tie-na","ochtend"],
                ["pomeriggio","po-me-ried-djo","middag"],
                ["straordinario","stra-or-die-na-rjo","overwerk"],
                ["ferie","fè-rje","vakantieverlof"],
                ["appuntamento","ap-poen-ta-men-to","afspraak"]
            ],
            sentences: [
                ["Inizio alle otto.","ie-nie-tsjo al-le ot-to","Ik begin om acht uur."],
                ["Lavoro dalle nove alle cinque.","la-vo-ro dal-le no-ve al-le tsjien-kwe","Ik werk van negen tot vijf."],
                ["Quando facciamo la pausa?","kwan-do fat-tsja-mo la pau-za","Wanneer nemen we pauze?"],
                ["Domani ho il turno di mattina.","do-ma-nie o il toer-no die mat-tie-na","Morgen heb ik de ochtenddienst."]
            ]
        },
        {
            title: "Instructies en taken",
            grammar: "Devo + infinitief betekent 'ik moet'; puoi + infinitief vraagt informeel of iemand iets kan. Prima betekent 'eerst'; poi 'daarna'. Een beleefde opdracht kun je als vraag formuleren.",
            words: [
                ["compito","kom-pie-to","taak"],
                ["controllare","kon-trol-la-re","controleren"],
                ["preparare","pre-pa-ra-re","voorbereiden"],
                ["pulire","poe-lie-re","schoonmaken"],
                ["ordinare","or-die-na-re","ordenen"],
                ["finire","fie-nie-re","afronden"],
                ["iniziare","ie-nie-tsja-re","beginnen"],
                ["consegnare","kon-se-nja-re","afleveren"]
            ],
            sentences: [
                ["Devo controllare il lavoro.","de-vo kon-trol-la-re il la-vo-ro","Ik moet het werk controleren."],
                ["Puoi preparare il materiale?","pwoj pre-pa-ra-re il ma-te-rja-le","Kun je het materiaal voorbereiden?"],
                ["Prima controllo, poi pulisco.","prie-ma kon-trol-lo poj poe-lies-ko","Eerst controleer ik, daarna maak ik schoon."],
                ["Quando possiamo iniziare?","kwan-do pos-sja-mo ie-nie-tsja-re","Wanneer kunnen we beginnen?"]
            ]
        },
        {
            title: "Gereedschap en reparatie",
            grammar: "Mi serve + enkelvoud betekent 'ik heb ... nodig'; mi servono + meervoud. Bij een vraag met dov'è verwijs je naar één ding.",
            words: [
                ["attrezzo","at-tret-tso","gereedschap"],
                ["cacciavite","kat-tsja-vie-te","schroevendraaier"],
                ["martello","mar-tel-lo","hamer"],
                ["pinza","pien-tsa","tang"],
                ["chiave","kja-ve","sleutel"],
                ["bullone","boel-lo-ne","bout"],
                ["ricambio","rie-kam-bjo","reserveonderdeel"],
                ["guasto","gwas-to","storing"]
            ],
            sentences: [
                ["Mi serve un cacciavite.","mie ser-ve oen kat-tsja-vie-te","Ik heb een schroevendraaier nodig."],
                ["Mi servono due bulloni.","mie ser-vo-no doe-e boel-lo-nie","Ik heb twee bouten nodig."],
                ["Dov'è il martello?","do-vè il mar-tel-lo","Waar is de hamer?"],
                ["C'è un guasto.","tsjè oen gwas-to","Er is een storing."]
            ]
        },
        {
            title: "Magazijn en voorraad",
            grammar: "C'è betekent 'er is', ci sono 'er zijn'. Quanti/quante gebruik je bij aantallen; quanti pezzi = hoeveel stuks. Il plurale van pezzo is pezzi.",
            words: [
                ["scaffale","skaf-fa-le","stelling"],
                ["scatola","ska-to-la","doos"],
                ["imballaggio","im-bal-lad-djo","verpakking"],
                ["pallet","pal-let","pallet"],
                ["scorta","skor-ta","voorraad"],
                ["inventario","in-ven-ta-rjo","inventaris"],
                ["pezzo","pet-tso","stuk"],
                ["codice","ko-die-tsje","code"]
            ],
            sentences: [
                ["Quanti pezzi ci sono?","kwan-tie pet-tsie tsjie so-no","Hoeveel stuks zijn er?"],
                ["Ci sono tre scatole.","tsjie so-no tre ska-to-le","Er zijn drie dozen."],
                ["Il codice è sulla scatola.","il ko-die-tsje è soel-la ska-to-la","De code staat op de doos."],
                ["Dobbiamo fare l'inventario.","dob-bja-mo fa-re lin-ven-ta-rjo","We moeten de inventaris opmaken."]
            ]
        },
        {
            title: "Transport en bezorging",
            grammar: "Da ... a ... geeft een route aan. Con betekent 'met'. De vraag a che ora ...? gaat over de tijd waarop iets gebeurt.",
            words: [
                ["camion","ka-mjon","vrachtwagen"],
                ["furgone","foer-go-ne","bestelwagen"],
                ["consegna","kon-se-nja","levering"],
                ["indirizzo","in-die-rit-tso","adres"],
                ["carico","ka-rie-ko","lading"],
                ["scarico","ska-rie-ko","lossing"],
                ["percorso","per-kor-so","route"],
                ["destinazione","des-tie-na-tsjo-ne","bestemming"]
            ],
            sentences: [
                ["La consegna è per domani.","la kon-se-nja è per do-ma-nie","De levering is voor morgen."],
                ["Qual è l'indirizzo?","kwal è lin-die-rit-tso","Wat is het adres?"],
                ["Andiamo con il furgone.","an-dja-mo kon il foer-go-ne","We gaan met de bestelwagen."],
                ["A che ora arriva il camion?","a ke o-ra ar-rie-va il ka-mjon","Hoe laat komt de vrachtwagen aan?"]
            ]
        },
        {
            title: "Klanten helpen",
            grammar: "Posso aiutarla? is beleefd en formeel. Desidera ...? is een beleefde vraag wat iemand wenst. Informeel zeg je puoi of vuoi; formeel può of vuole.",
            words: [
                ["cliente","klie-èn-te","klant"],
                ["servizio","ser-vie-tsjo","service"],
                ["richiesta","rie-kjès-ta","verzoek"],
                ["assistenza","as-sies-ten-tsa","assistentie"],
                ["reclamo","re-kla-mo","klacht"],
                ["soluzione","so-loe-tsjo-ne","oplossing"],
                ["garanzia","ga-ran-tsie-a","garantie"],
                ["preventivo","pre-ven-tie-vo","offerte"]
            ],
            sentences: [
                ["Buongiorno, posso aiutarla?","bwon-djor-no pos-so a-joe-tar-la","Goedendag, kan ik u helpen?"],
                ["Ha bisogno di assistenza?","a bie-zon-jo die as-sies-ten-tsa","Heeft u hulp nodig?"],
                ["Le preparo un preventivo.","le pre-pa-ro oen pre-ven-tie-vo","Ik maak een offerte voor u."],
                ["Cerchiamo una soluzione.","tsjer-kja-mo oe-na so-loe-tsjo-ne","We zoeken een oplossing."]
            ]
        },
        {
            title: "Bellen en afspraken maken",
            grammar: "Pronto? wordt in Italië gebruikt bij het opnemen van de telefoon. Vorrei + infinitief is een beleefde wens. Potrebbe ...? betekent 'zou u kunnen ...?'.",
            words: [
                ["telefonata","te-le-fo-na-ta","telefoongesprek"],
                ["numero","noe-me-ro","nummer"],
                ["messaggio","mes-sad-djo","bericht"],
                ["appuntamento","ap-poen-ta-men-to","afspraak"],
                ["disponibile","dies-po-nie-bie-le","beschikbaar"],
                ["richiamare","rie-kja-ma-re","terugbellen"],
                ["confermare","kon-fer-ma-re","bevestigen"],
                ["annullare","an-noel-la-re","annuleren"]
            ],
            sentences: [
                ["Pronto, buongiorno.","pron-to bwon-djor-no","Hallo, goedendag."],
                ["Vorrei fissare un appuntamento.","vor-rèj fies-sa-re oen ap-poen-ta-men-to","Ik zou graag een afspraak maken."],
                ["È disponibile domani?","è dies-po-nie-bie-le do-ma-nie","Bent u morgen beschikbaar?"],
                ["Potrebbe richiamare più tardi?","po-treb-be rie-kja-ma-re pjoe tar-die","Zou u later kunnen terugbellen?"]
            ]
        },
        {
            title: "Veiligheid op het werk",
            grammar: "È obbligatorio betekent 'het is verplicht'; è vietato betekent 'het is verboden'. Non + werkwoord maakt een ontkenning. Deze les oefent Italiaanse bewoordingen, niet de veiligheidsregels van een specifieke werkplek.",
            words: [
                ["sicurezza","sie-koe-ret-tsa","veiligheid"],
                ["casco","kas-ko","helm"],
                ["guanti","gwan-tie","handschoenen"],
                ["occhiali","ok-kja-lie","bril"],
                ["pericolo","pe-rie-ko-lo","gevaar"],
                ["segnale","se-nja-le","signaal"],
                ["emergenza","e-mer-djen-tsa","noodgeval"],
                ["uscita","oe-sjie-ta","uitgang"]
            ],
            sentences: [
                ["È obbligatorio indossare il casco.","è ob-blie-ga-to-rjo in-dos-sa-re il kas-ko","Het is verplicht de helm te dragen."],
                ["Attenzione, pericolo!","at-ten-tsjo-ne pe-rie-ko-lo","Let op, gevaar!"],
                ["Dov'è l'uscita di emergenza?","do-vè loe-sjie-ta die e-mer-djen-tsa","Waar is de nooduitgang?"],
                ["Non entrare.","non en-tra-re","Niet naar binnen gaan."]
            ]
        },
        {
            title: "Op kantoor en e-mailen",
            grammar: "Met le scrivo ... zeg je 'ik schrijf u ...'. In allegato = als bijlage. Cordiali saluti is een formele afsluiting van een bericht.",
            words: [
                ["posta","pos-ta","post"],
                ["allegato","al-le-ga-to","bijlage"],
                ["oggetto","od-djet-to","onderwerp"],
                ["documento","do-koe-men-to","document"],
                ["stampante","stam-pan-te","printer"],
                ["cartella","kar-tel-la","map"],
                ["riunione","rie-oe-njo-ne","vergadering"],
                ["risposta","ries-pos-ta","antwoord"]
            ],
            sentences: [
                ["Le scrivo per confermare la riunione.","le skrie-vo per kon-fer-ma-re la rie-oe-njo-ne","Ik schrijf u om de vergadering te bevestigen."],
                ["Il documento è in allegato.","il do-koe-men-to è in al-le-ga-to","Het document zit in de bijlage."],
                ["La stampante non funziona.","la stam-pan-te non foen-tsjo-na","De printer werkt niet."],
                ["Grazie per la risposta.","gra-tsje per la ries-pos-ta","Bedankt voor het antwoord."]
            ]
        },
        {
            title: "Bestellingen en facturen",
            grammar: "Quanto costa? vraagt naar de prijs van één ding; quanto costano? bij meerdere. Abbiamo ricevuto is passato prossimo van ricevere: wij hebben ontvangen.",
            words: [
                ["ordine","or-die-ne","bestelling"],
                ["fattura","fat-toe-ra","factuur"],
                ["pagamento","pa-ga-men-to","betaling"],
                ["prezzo","pret-tso","prijs"],
                ["sconto","skon-to","korting"],
                ["fornitore","for-nie-to-re","leverancier"],
                ["scadenza","ska-den-tsa","uiterste datum"],
                ["quantità","kwan-tie-ta","hoeveelheid"]
            ],
            sentences: [
                ["Abbiamo ricevuto l'ordine.","ab-bja-mo rie-tsje-voe-to lor-die-ne","We hebben de bestelling ontvangen."],
                ["Può mandarmi la fattura?","pwo man-dar-mie la fat-toe-ra","Kunt u mij de factuur sturen?"],
                ["Qual è la scadenza?","kwal è la ska-den-tsa","Wat is de uiterste datum?"],
                ["Il prezzo include lo sconto.","il pret-tso in-kloe-de lo skon-to","De prijs is inclusief de korting."]
            ]
        },
        {
            title: "Overleggen en samenwerken",
            grammar: "Secondo me betekent 'volgens mij'; sono d'accordo betekent 'ik ben het ermee eens'. Dobbiamo + infinitief = wij moeten. Het meervoud van proposta is proposte.",
            words: [
                ["riunione","rie-oe-njo-ne","vergadering"],
                ["proposta","pro-pos-ta","voorstel"],
                ["obiettivo","o-bjet-tie-vo","doel"],
                ["accordo","ak-kor-do","overeenstemming"],
                ["piano","pja-no","plan"],
                ["decisione","de-tsjie-zjo-ne","besluit"],
                ["risultato","rie-zoel-ta-to","resultaat"],
                ["priorità","prie-o-rie-ta","prioriteit"]
            ],
            sentences: [
                ["Sono d'accordo.","so-no dak-kor-do","Ik ben het ermee eens."],
                ["Secondo me è una buona proposta.","se-kon-do me è oe-na bwo-na pro-pos-ta","Volgens mij is het een goed voorstel."],
                ["Qual è la priorità?","kwal è la prie-o-rie-ta","Wat heeft prioriteit?"],
                ["Dobbiamo fare un piano.","dob-bja-mo fa-re oen pja-no","We moeten een plan maken."]
            ]
        },
        {
            title: "Solliciteren en ervaring",
            grammar: "Ho lavorato ... is de passato prossimo van lavorare. Da + tijdsduur bij de tegenwoordige tijd zegt hoelang iets al duurt: lavoro qui da due anni.",
            words: [
                ["colloquio","kol-lo-kwjo","sollicitatiegesprek"],
                ["curriculum","koer-rie-koe-loem","cv"],
                ["esperienza","es-pe-rjèn-tsa","ervaring"],
                ["competenza","kom-pe-ten-tsa","vaardigheid"],
                ["formazione","for-ma-tsjo-ne","opleiding"],
                ["contratto","kon-trat-to","contract"],
                ["stipendio","stie-pen-djo","salaris"],
                ["candidato","kan-die-da-to","kandidaat"]
            ],
            sentences: [
                ["Ho esperienza come meccanico.","o es-pe-rjèn-tsa ko-me mek-ka-nie-ko","Ik heb ervaring als monteur."],
                ["Lavoro qui da due anni.","la-vo-ro kwie da doe-e an-nie","Ik werk hier al twee jaar."],
                ["Ho lavorato in un magazzino.","o la-vo-ra-to in oen ma-gad-dzie-no","Ik heb in een magazijn gewerkt."],
                ["Vorrei sapere di più sul contratto.","vor-rèj sa-pe-re die pjoe soel kon-trat-to","Ik zou graag meer over het contract willen weten."]
            ]
        },
        {
            title: "Problemen melden en overdragen",
            grammar: "Non funziona betekent 'het werkt niet'. Ho finito betekent 'ik ben klaar' of 'ik heb afgerond'. Rimane ... betekent 'er is nog ... over'. Domani + werkwoord in de tegenwoordige tijd kan een geplande toekomst uitdrukken.",
            words: [
                ["problema","pro-ble-ma","probleem"],
                ["ritardo","rie-tar-do","vertraging"],
                ["errore","er-ro-re","fout"],
                ["riparazione","rie-pa-ra-tsjo-ne","reparatie"],
                ["rapporto","rap-por-to","verslag"],
                ["intervento","in-ter-ven-to","interventie"],
                ["materiale","ma-te-rja-le","materiaal"],
                ["verifica","ve-rie-fie-ka","controle"]
            ],
            sentences: [
                ["C'è un problema con il materiale.","tsjè oen pro-ble-ma kon il ma-te-rja-le","Er is een probleem met het materiaal."],
                ["Ho finito il rapporto.","o fie-nie-to il rap-por-to","Ik heb het verslag afgerond."],
                ["Rimane una verifica da fare.","rie-ma-ne oe-na ve-rie-fie-ka da fa-re","Er moet nog één controle worden gedaan."],
                ["Domani continuiamo il lavoro.","do-ma-nie kon-tie-noe-ja-mo il la-vo-ro","Morgen gaan we verder met het werk."]
            ]
        }
    ];

    function esc(s) {
        return s.replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;"
        })[c]);
    }

    function question(prompt, correct, distractors, seed) {
        const choices = [correct, ...distractors];
        const shift = seed % 4;
        const answers = choices.slice(shift).concat(choices.slice(0, shift));
        return [prompt, answers, answers.indexOf(correct), "Het juiste antwoord is: " + correct + "."];
    }

    data.forEach((item, index) => {
        if (window.lessons.some(l => l.id === ids[index])) return;
        const {words, sentences, title, grammar} = item;
        const questions = words.map((word, i) => {
            const direction = i % 2;
            const source = direction ? 2 : 0;
            const target = direction ? 0 : 2;
            return question(
                direction ? "Hoe zeg je '" + word[source] + "'?" : "Wat betekent " + word[source] + "?",
                word[target], [1,3,5].map(offset => words[(i+offset)%words.length][target]), index+i
            );
        });
        questions.push(question("Wat betekent '" + sentences[0][0] + "'?", sentences[0][2], sentences.slice(1).map(s=>s[2]), index+8));
        questions.push(question("Hoe zeg je '" + sentences[1][2] + "'?", sentences[1][0], [sentences[0][0], sentences[2][0], sentences[3][0]], index+9));
        const content = [
            "<h3>" + esc(title) + " – woordenschat</h3>",
            "<p>Lees en spreek ieder woord hardop uit. De uitspraak is een Nederlandse benadering.</p>",
            ...words.map(([it,p,nl]) => '<div class="word"><strong class="italian">'+esc(it)+'</strong><div class="ipa">'+esc(p)+'</div><div class="translation">'+esc(nl)+'</div></div>'),
            "<h3>Grammatica en zinsbouw</h3><p>"+esc(grammar)+"</p>",
            "<h3>Handige zinnen</h3>",
            ...sentences.map(([it,p,nl]) => '<div class="word"><strong>'+esc(it)+'</strong><div class="ipa">'+esc(p)+'</div><div class="translation">'+esc(nl)+'</div></div>'),
            "<p>Oefen nu met tien meerkeuzevragen en vier vertaalzinnen.</p>"
        ].join("\n");
        const translations = sentences.map(([it,,nl],i)=>({
            direction:i%2?"Italiaans → Nederlands":"Nederlands → Italiaans",
            prompt:"Vertaal: "+(i%2?it:nl),
            answer:i%2?nl:it
        }));
        window.lessons.push({id:ids[index],title,topic:title,content,questions,translations});
    });
    river.lessonIds = ids;
    river.targetLessons = 15;
})();
