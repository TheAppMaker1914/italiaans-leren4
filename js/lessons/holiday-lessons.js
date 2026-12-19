// OCTUNO - VAKANTIERIVIER
// Laad na alle bestaande lessen en river-config.js, maar vóór app.js.
(function () {
    "use strict";

    const river = window.riverConfig?.rivers.find(r => r.id === "holiday");
    if (!river || !Array.isArray(window.lessons)) {
        console.error("Octuno: laad holiday-lessons.js na de lessen en river-config.js.");
        return;
    }

    // De drie bestaande lessen en hun ID's blijven behouden.
    const original = ["it-012", "it-016", "it-019"];
    const newIds = Array.from({ length: 12 }, (_, i) =>
        "it-holiday-" + String(i + 4).padStart(2, "0")
    );
    const allowed = new Set([...original, ...newIds]);
    if (river.lessonIds.some(id => !allowed.has(id)) ||
        !original.every(id => river.lessonIds.includes(id)) ||
        !original.every(id => window.lessons.some(l => l.id === id))) {
        console.warn("Octuno: afwijkende Vakantierivier; bestaande lessen niet gewijzigd.");
        return;
    }

    // Iedere les: 8 woorden, grammatica, 4 uitgewerkte zinnen,
    // 10 meerkeuzevragen en 4 vertaalopdrachten.
    // Uitspraak: praktische Nederlandse benadering, geen IPA.
    const data = [
        {
            title: "Een hotel boeken",
            grammar: "Met vorrei (ik zou graag willen) vraag je beleefd om iets. Per geeft een periode of aantal aan: per due notti = voor twee nachten. Una gebruik je bij veel vrouwelijke woorden; un bij veel mannelijke woorden.",
            words: [
                ["prenotazione","pre-no-ta-tsjo-ne","reservering"],
                ["camera","ka-me-ra","kamer"],
                ["notte","not-te","nacht"],
                ["colazione","ko-la-tsjo-ne","ontbijt"],
                ["chiave","kja-ve","sleutel"],
                ["documento","do-koe-men-to","identiteitsdocument"],
                ["ascensore","a-sjen-so-re","lift"],
                ["reception","re-sep-sjon","receptie"]
            ],
            sentences: [
                ["Vorrei una camera per due notti.","vor-rèj oe-na ka-me-ra per doe-e not-tie","Ik zou graag een kamer voor twee nachten willen."],
                ["Ho una prenotazione.","o oe-na pre-no-ta-tsjo-ne","Ik heb een reservering."],
                ["La colazione è inclusa?","la ko-la-tsjo-ne è in-kloe-za","Is het ontbijt inbegrepen?"],
                ["Dov'è l'ascensore?","do-vè la-sjen-so-re","Waar is de lift?"]
            ]
        },
        {
            title: "Op de camping",
            grammar: "C'è betekent 'er is' bij enkelvoud; ci sono betekent 'er zijn' bij meervoud. Met posso + een werkwoord vraag je of je iets mag of kunt doen.",
            words: [
                ["tenda","ten-da","tent"],
                ["piazzola","pjat-tso-la","kampeerplaats"],
                ["camper","kam-per","camper"],
                ["doccia","dot-tsja","douche"],
                ["bagno","ban-jo","toilet"],
                ["corrente","kor-ren-te","elektriciteit"],
                ["ingresso","in-grès-so","ingang"],
                ["uscita","oe-sjie-ta","uitgang"]
            ],
            sentences: [
                ["C'è una piazzola libera?","tsjè oe-na pjat-tso-la lie-be-ra","Is er een vrije kampeerplaats?"],
                ["Ci sono le docce?","tsjie so-no le dot-tsje","Zijn er douches?"],
                ["Posso montare la tenda qui?","pos-so mon-ta-re la ten-da kwie","Mag ik hier de tent opzetten?"],
                ["Dov'è l'uscita?","do-vè loe-sjie-ta","Waar is de uitgang?"]
            ]
        },
        {
            title: "Naar het strand",
            grammar: "Al mare betekent 'naar zee' of 'aan zee' afhankelijk van de zin. Met fa caldo en fa freddo zeg je dat het warm of koud is. Een bijvoeglijk naamwoord past vaak bij het geslacht en aantal van het zelfstandig naamwoord, zoals spiaggia libera.",
            words: [
                ["spiaggia","spjat-tsja","strand"],
                ["mare","maa-re","zee"],
                ["ombrellone","om-brel-lo-ne","parasol"],
                ["lettino","let-tie-no","ligbed"],
                ["asciugamano","a-sjoe-ga-ma-no","handdoek"],
                ["sole","so-le","zon"],
                ["vento","ven-to","wind"],
                ["costume","kos-toe-me","badkleding"]
            ],
            sentences: [
                ["Andiamo al mare.","an-dja-mo al maa-re","We gaan naar zee."],
                ["Vorrei un ombrellone e due lettini.","vor-rèj oen om-brel-lo-ne e doe-e let-tie-nie","Ik zou graag een parasol en twee ligbedden willen."],
                ["Oggi fa caldo.","od-djie fa kal-do","Vandaag is het warm."],
                ["La spiaggia è libera?","la spjat-tsja è lie-be-ra","Is het strand vrij toegankelijk?"]
            ]
        },
        {
            title: "De weg vragen",
            grammar: "Scusi is de beleefde vorm van 'pardon'. Dov'è = waar is; come arrivo a ...? = hoe kom ik bij ...? De formele gebiedende wijs giri en vada gebruik je bij een onbekende.",
            words: [
                ["incrocio","in-kro-tsjo","kruising"],
                ["semaforo","se-ma-fo-ro","verkeerslicht"],
                ["ponte","pon-te","brug"],
                ["piazza","pjat-tsa","plein"],
                ["destra","des-tra","rechts"],
                ["sinistra","sie-nies-tra","links"],
                ["centro","tsjen-tro","centrum"],
                ["dritto","drit-to","rechtdoor"]
            ],
            sentences: [
                ["Scusi, dov'è la piazza?","skoe-zie do-vè la pjat-tsa","Pardon, waar is het plein?"],
                ["Vada sempre dritto.","va-da sem-pre drit-to","Ga steeds rechtdoor."],
                ["Giri a destra al semaforo.","djie-rie a des-tra al se-ma-fo-ro","Sla rechtsaf bij het verkeerslicht."],
                ["Come arrivo al centro?","ko-me ar-rie-vo al tsjen-tro","Hoe kom ik bij het centrum?"]
            ]
        },
        {
            title: "Met de trein en bus",
            grammar: "Da geeft een vertrekpunt aan, a een bestemming: da Roma a Firenze. Met per vraag je vaak naar de bestemming van een trein. A che ora ...? betekent 'Hoe laat ...?'.",
            words: [
                ["binario","bie-na-rjo","spoor"],
                ["stazione","sta-tsjo-ne","station"],
                ["orario","o-ra-rjo","dienstregeling"],
                ["ritardo","rie-tar-do","vertraging"],
                ["abbonamento","ab-bo-na-men-to","abonnement"],
                ["cambio","kam-bjo","overstap"],
                ["destinazione","des-tie-na-tsjo-ne","bestemming"],
                ["convalida","kon-va-lie-da","validatie"]
            ],
            sentences: [
                ["A che ora parte il treno?","a ke o-ra par-te il tre-no","Hoe laat vertrekt de trein?"],
                ["Da quale binario parte?","da kwa-le bie-na-rjo par-te","Van welk spoor vertrekt hij?"],
                ["Il treno è in ritardo.","il tre-no è in rie-tar-do","De trein heeft vertraging."],
                ["Devo cambiare a Firenze?","de-vo kam-bja-re a fie-ren-tse","Moet ik in Florence overstappen?"]
            ]
        },
        {
            title: "Een auto huren",
            grammar: "Met devo + infinitief zeg je dat je iets moet doen; met posso + infinitief vraag je of iets mogelijk is. Bij vol/totaal zie je vaak pieno/piena: il serbatoio pieno.",
            words: [
                ["noleggio","no-led-djo","verhuur"],
                ["patente","pa-ten-te","rijbewijs"],
                ["assicurazione","as-sie-koe-ra-tsjo-ne","verzekering"],
                ["benzina","ben-dzie-na","benzine"],
                ["gasolio","ga-zo-ljo","diesel"],
                ["serbatoio","ser-ba-to-jo","brandstoftank"],
                ["parcheggio","par-ked-djo","parkeerplaats"],
                ["pedaggio","pe-dad-djo","tol"]
            ],
            sentences: [
                ["Vorrei noleggiare una macchina.","vor-rèj no-led-dja-re oe-na mak-kie-na","Ik zou graag een auto willen huren."],
                ["L'assicurazione è inclusa?","las-sie-koe-ra-tsjo-ne è in-kloe-za","Is de verzekering inbegrepen?"],
                ["Devo fare il pieno?","de-vo fa-re il pje-no","Moet ik voltanken?"],
                ["Dov'è il parcheggio?","do-vè il par-ked-djo","Waar is de parkeerplaats?"]
            ]
        },
        {
            title: "Op de Italiaanse markt",
            grammar: "Vorrei ... di ... gebruik je bij hoeveelheden: un chilo di pomodori = een kilo tomaten. Quanto costa? gebruik je bij enkelvoud; quanto costano? bij meervoud.",
            words: [
                ["mercato","mer-ka-to","markt"],
                ["bancarella","ban-ka-rel-la","marktkraam"],
                ["pomodoro","po-mo-do-ro","tomaat"],
                ["limone","lie-mo-ne","citroen"],
                ["oliva","o-lie-va","olijf"],
                ["miele","mje-le","honing"],
                ["chilo","kie-lo","kilo"],
                ["sacchetto","sak-ket-to","zakje"]
            ],
            sentences: [
                ["Vorrei un chilo di pomodori.","vor-rèj oen kie-lo die po-mo-do-rie","Ik zou graag een kilo tomaten willen."],
                ["Quanto costano le olive?","kwan-to kos-ta-no le o-lie-ve","Hoeveel kosten de olijven?"],
                ["Ha del miele?","a del mje-le","Heeft u honing?"],
                ["Un sacchetto, per favore.","oen sak-ket-to per fa-vo-re","Een zakje, alstublieft."]
            ]
        },
        {
            title: "Een ijsje en een aperitief",
            grammar: "Con betekent 'met' en senza betekent 'zonder'. Un po' betekent 'een beetje'. De vorm vorrei maakt een bestelling beleefd; posso provare? betekent 'mag ik proeven?'.",
            words: [
                ["gelato","dje-la-to","ijs"],
                ["gusto","goes-to","smaak"],
                ["cono","ko-no","hoorntje"],
                ["coppetta","kop-pet-ta","ijsbakje"],
                ["fragola","fra-go-la","aardbei"],
                ["pistacchio","pies-tak-kjo","pistache"],
                ["aperitivo","a-pe-rie-tie-vo","aperitief"],
                ["bibita","bie-bie-ta","frisdrank"]
            ],
            sentences: [
                ["Vorrei un gelato al pistacchio.","vor-rèj oen dje-la-to al pies-tak-kjo","Ik zou graag een pistache-ijsje willen."],
                ["In coppetta, per favore.","in kop-pet-ta per fa-vo-re","In een bakje, alstublieft."],
                ["Posso provare questo gusto?","pos-so pro-va-re kwes-to goes-to","Mag ik deze smaak proeven?"],
                ["Vorrei una bibita senza ghiaccio.","vor-rèj oe-na bie-bie-ta sen-tsa gjat-tsjo","Ik zou graag een frisdrank zonder ijsblokjes willen."]
            ]
        },
        {
            title: "Dieetwensen en allergieën",
            grammar: "Sono allergico (mannelijk) of sono allergica (vrouwelijk) betekent 'ik ben allergisch'. Met contiene ...? vraag je of iets een bepaald ingrediënt bevat. Senza + zelfstandig naamwoord betekent 'zonder'.",
            words: [
                ["allergia","al-ler-djie-a","allergie"],
                ["ingrediente","in-gre-djen-te","ingrediënt"],
                ["glutine","gloe-tie-ne","gluten"],
                ["latte","lat-te","melk"],
                ["uovo","wo-vo","ei"],
                ["arachide","a-ra-kie-de","pinda"],
                ["vegetariano","ve-dje-ta-rja-no","vegetarisch"],
                ["vegetale","ve-dje-ta-le","plantaardig"]
            ],
            sentences: [
                ["Sono allergico alle arachidi.","so-no al-ler-djie-ko al-le a-ra-kie-die","Ik ben allergisch voor pinda's."],
                ["Questo piatto contiene latte?","kwes-to pjat-to kon-tje-ne lat-te","Bevat dit gerecht melk?"],
                ["Avete piatti vegetariani?","a-ve-te pjat-tie ve-dje-ta-rja-nie","Hebben jullie vegetarische gerechten?"],
                ["Vorrei un piatto senza glutine.","vor-rèj oen pjat-to sen-tsa gloe-tie-ne","Ik zou graag een gerecht zonder gluten willen."]
            ]
        },
        {
            title: "Een dagje sightseeing",
            grammar: "Possiamo betekent 'wij kunnen' of 'mogen wij'. Aperto en chiuso betekenen open en gesloten. Bij musei (musea) worden ze aperti en chiusi.",
            words: [
                ["museo","moe-ze-o","museum"],
                ["castello","kas-tel-lo","kasteel"],
                ["chiesa","kje-za","kerk"],
                ["mostra","mos-tra","tentoonstelling"],
                ["guida","gwie-da","gids"],
                ["biglietteria","bie-ljet-te-rie-a","kaartverkoop"],
                ["visita","vie-zie-ta","bezoek"],
                ["sconto","skon-to","korting"]
            ],
            sentences: [
                ["Il museo è aperto oggi?","il moe-ze-o è a-per-to od-djie","Is het museum vandaag open?"],
                ["Possiamo visitare il castello?","pos-sja-mo vie-zie-ta-re il kas-tel-lo","Kunnen we het kasteel bezoeken?"],
                ["Dov'è la biglietteria?","do-vè la bie-ljet-te-rie-a","Waar is de kaartverkoop?"],
                ["C'è uno sconto?","tsjè oe-no skon-to","Is er korting?"]
            ]
        },
        {
            title: "Als er iets misgaat",
            grammar: "Ho perso betekent 'ik ben kwijtgeraakt'; ho dimenticato betekent 'ik ben vergeten'. Ho bisogno di ... betekent 'ik heb ... nodig'. Mi può aiutare? is een beleefde hulpvraag.",
            words: [
                ["portafoglio","por-ta-fo-ljo","portemonnee"],
                ["passaporto","pas-sa-por-to","paspoort"],
                ["telefono","te-le-fo-no","telefoon"],
                ["polizia","po-lie-tsie-a","politie"],
                ["farmacia","far-ma-tsjie-a","apotheek"],
                ["aiuto","a-joe-to","hulp"],
                ["problema","pro-ble-ma","probleem"],
                ["indirizzo","in-die-rit-tso","adres"]
            ],
            sentences: [
                ["Ho perso il portafoglio.","o per-so il por-ta-fo-ljo","Ik ben mijn portemonnee kwijtgeraakt."],
                ["Ho dimenticato il telefono.","o die-men-tie-ka-to il te-le-fo-no","Ik ben mijn telefoon vergeten."],
                ["Mi può aiutare?","mie pwo a-joe-ta-re","Kunt u mij helpen?"],
                ["Ho bisogno di aiuto.","o bie-zon-jo die a-joe-to","Ik heb hulp nodig."]
            ]
        },
        {
            title: "Uitchecken en naar huis",
            grammar: "Dobbiamo betekent 'wij moeten'. Met posso + infinitief vraag je toestemming. Più tardi betekent 'later'; prima betekent 'eerder' of 'ervoor'.",
            words: [
                ["bagaglio","ba-ga-ljo","bagage"],
                ["valigia","va-lie-dja","koffer"],
                ["partenza","par-ten-tsa","vertrek"],
                ["aeroporto","a-e-ro-por-to","luchthaven"],
                ["ricevuta","rie-tsje-voe-ta","bon"],
                ["fattura","fat-toe-ra","factuur"],
                ["deposito","de-po-zie-to","opslagruimte"],
                ["ritorno","rie-tor-no","terugreis"]
            ],
            sentences: [
                ["Dobbiamo partire domani.","dob-bja-mo par-tie-re do-ma-nie","We moeten morgen vertrekken."],
                ["Posso lasciare qui la valigia?","pos-so la-sja-re kwie la va-lie-dja","Mag ik de koffer hier achterlaten?"],
                ["Vorrei la ricevuta, per favore.","vor-rèj la rie-tsje-voe-ta per fa-vo-re","Ik zou graag de bon willen, alstublieft."],
                ["Come arrivo all'aeroporto?","ko-me ar-rie-vo al-la-e-ro-por-to","Hoe kom ik bij de luchthaven?"]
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

    const created = data.map((item, index) => {
        const { words, sentences, title, grammar } = item;
        const questions = words.map((word, i) => {
            const direction = i % 2;
            const source = direction ? 2 : 0;
            const target = direction ? 0 : 2;
            return question(
                direction ? "Hoe zeg je '" + word[source] + "'?" : "Wat betekent " + word[source] + "?",
                word[target],
                [1, 3, 5].map(offset => words[(i + offset) % words.length][target]),
                index + i
            );
        });
        // Twee vragen over zinnen die in de les exact zijn uitgelegd.
        questions.push(question("Wat betekent '" + sentences[0][0] + "'?", sentences[0][2], sentences.slice(1).map(s => s[2]), index + 8));
        questions.push(question("Hoe zeg je '" + sentences[1][2] + "'?", sentences[1][0], [sentences[0][0], sentences[2][0], sentences[3][0]], index + 9));

        const content = [
            "<h3>" + esc(title) + " – woordenschat</h3>",
            "<p>Lees en spreek ieder woord hardop uit. De uitspraak is een Nederlandse benadering.</p>",
            ...words.map(([it, pronunciation, nl]) =>
                '<div class="word"><strong class="italian">' + esc(it) + '</strong><div class="ipa">' + esc(pronunciation) + '</div><div class="translation">' + esc(nl) + '</div></div>'),
            "<h3>Grammatica en zinsbouw</h3><p>" + esc(grammar) + "</p>",
            "<h3>Handige zinnen</h3>",
            ...sentences.map(([it, pronunciation, nl]) =>
                '<div class="word"><strong>' + esc(it) + '</strong><div class="ipa">' + esc(pronunciation) + '</div><div class="translation">' + esc(nl) + '</div></div>'),
            "<p>Oefen nu met tien meerkeuzevragen en vier vertaalzinnen.</p>"
        ].join("\n");
        const translations = sentences.map(([it, , nl], i) => ({
            direction: i % 2 ? "Italiaans → Nederlands" : "Nederlands → Italiaans",
            prompt: "Vertaal: " + (i % 2 ? it : nl),
            answer: i % 2 ? nl : it
        }));
        return { id: newIds[index], title, topic: title, content, questions, translations };
    });

    created.forEach(lesson => {
        if (!window.lessons.some(l => l.id === lesson.id)) window.lessons.push(lesson);
    });
    river.lessonIds = [...original, ...newIds];
    river.targetLessons = 15;
})();
