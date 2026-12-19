// OCTUNO - VRIJETIJDSRIVIER
// Laad na river-config.js en de bestaande lesbestanden, vóór app.js.
(function () {
    "use strict";
    const river = window.riverConfig?.rivers.find(r => r.id === "leisure");
    if (!river || !Array.isArray(window.lessons)) {
        console.error("Octuno: laad leisure-lessons.js vóór app.js.");
        return;
    }
    const ids = Array.from({length: 13}, (_, i) =>
        "it-leisure-" + String(i + 3).padStart(2, "0")
    );
    const original = ["it-013", "it-020"];
    if (!original.every(id => window.lessons.some(l => l.id === id))) {
        console.error("Octuno: bestaande vrijetijdslessen ontbreken.");
        return;
    }
    // Bestaande, eventueel inmiddels handmatig aangemaakte lessen nooit overschrijven.
    if (river.lessonIds.some(id => !original.includes(id) && !ids.includes(id))) {
        console.warn("Octuno: afwijkende Vrijetijdsrivier; bestaande route behouden.");
        return;
    }

    // [Italiaans, Nederlandse uitspraak, Nederlands]
    const data = [
    {
        "title": "Hobby's en interesses",
        "grammar": "Mi piace + enkelvoud of infinitief: Mi piace leggere. Mi piacciono + meervoud: Mi piacciono i libri. Ti piace...? vraagt wat iemand leuk vindt.",
        "words": [
            [
                "hobby",
                "ob-bie",
                "hobby"
            ],
            [
                "leggere",
                "lèd-dje-re",
                "lezen"
            ],
            [
                "disegnare",
                "die-ze-nja-re",
                "tekenen"
            ],
            [
                "cucinare",
                "koe-tsjie-na-re",
                "koken"
            ],
            [
                "fotografia",
                "fo-to-gra-fie-a",
                "fotografie"
            ],
            [
                "giardinaggio",
                "djar-die-nad-djo",
                "tuinieren"
            ],
            [
                "collezionare",
                "kol-let-tsjo-na-re",
                "verzamelen"
            ],
            [
                "libri",
                "lie-brie",
                "boeken"
            ]
        ],
        "sentences": [
            [
                "Mi piace leggere.",
                "mie pja-tsje lèd-dje-re",
                "Ik lees graag."
            ],
            [
                "Ti piace cucinare?",
                "tie pja-tsje koe-tsjie-na-re",
                "Kook je graag?"
            ],
            [
                "Mi piacciono i libri.",
                "mie pjat-tsjo-no ie lie-brie",
                "Ik vind boeken leuk."
            ],
            [
                "Il mio hobby è il giardinaggio.",
                "il mie-o ob-bie è il djar-die-nad-djo",
                "Mijn hobby is tuinieren."
            ]
        ]
    },
    {
        "title": "Vrienden en afspreken",
        "grammar": "Ci vediamo betekent 'we zien elkaar'. Con + persoon betekent 'met'. Gebruik alle bij een tijdstip, behalve all'una.",
        "words": [
            [
                "amico",
                "a-mie-ko",
                "vriend"
            ],
            [
                "amica",
                "a-mie-ka",
                "vriendin"
            ],
            [
                "incontro",
                "in-kon-tro",
                "ontmoeting"
            ],
            [
                "piazza",
                "pjat-tsa",
                "plein"
            ],
            [
                "insieme",
                "in-sjè-me",
                "samen"
            ],
            [
                "stasera",
                "sta-se-ra",
                "vanavond"
            ],
            [
                "domani",
                "do-ma-nie",
                "morgen"
            ],
            [
                "libero",
                "lie-be-ro",
                "vrij"
            ]
        ],
        "sentences": [
            [
                "Ci vediamo in piazza.",
                "tsjie ve-dja-mo in pjat-tsa",
                "We zien elkaar op het plein."
            ],
            [
                "Sei libero stasera?",
                "sej lie-be-ro sta-se-ra",
                "Ben je vanavond vrij?"
            ],
            [
                "Esco con un amico.",
                "es-ko kon oen a-mie-ko",
                "Ik ga uit met een vriend."
            ],
            [
                "Domani mangiamo insieme.",
                "do-ma-nie man-dja-mo in-sjè-me",
                "Morgen eten we samen."
            ]
        ]
    },
    {
        "title": "Sport en voetbal",
        "grammar": "Giocare a + sport: gioco a calcio. Fare + sportnaam: faccio sport. Wij spelen = giochiamo (met h om de k-klank te behouden).",
        "words": [
            [
                "calcio",
                "kal-tsjo",
                "voetbal"
            ],
            [
                "tennis",
                "ten-nis",
                "tennis"
            ],
            [
                "pallavolo",
                "pal-la-vo-lo",
                "volleybal"
            ],
            [
                "squadra",
                "skwa-dra",
                "team"
            ],
            [
                "partita",
                "par-tie-ta",
                "wedstrijd"
            ],
            [
                "palla",
                "pal-la",
                "bal"
            ],
            [
                "campo",
                "kam-po",
                "sportveld"
            ],
            [
                "allenamento",
                "al-le-na-men-to",
                "training"
            ]
        ],
        "sentences": [
            [
                "Gioco a calcio.",
                "djo-ko a kal-tsjo",
                "Ik voetbal."
            ],
            [
                "Giochiamo a tennis?",
                "djo-kja-mo a ten-nis",
                "Zullen we tennissen?"
            ],
            [
                "La partita inizia alle tre.",
                "la par-tie-ta ie-nie-tsja al-le tre",
                "De wedstrijd begint om drie uur."
            ],
            [
                "Ho un allenamento domani.",
                "o oen al-le-na-men-to do-ma-nie",
                "Ik heb morgen een training."
            ]
        ]
    },
    {
        "title": "Wandelen en bewegen",
        "grammar": "Andare a + infinitief kan een activiteit aangeven: vado a camminare. Ogni giorno betekent elke dag, due volte a settimana twee keer per week.",
        "words": [
            [
                "camminare",
                "kam-mie-na-re",
                "wandelen"
            ],
            [
                "correre",
                "kor-re-re",
                "hardlopen"
            ],
            [
                "palestra",
                "pa-lès-tra",
                "sportschool"
            ],
            [
                "sentiero",
                "sen-tjè-ro",
                "wandelpad"
            ],
            [
                "montagna",
                "mon-ta-nja",
                "berg"
            ],
            [
                "esercizio",
                "e-zer-tsjie-tsjo",
                "oefening"
            ],
            [
                "bosco",
                "bos-ko",
                "bos"
            ],
            [
                "riposo",
                "rie-po-zo",
                "rust"
            ]
        ],
        "sentences": [
            [
                "Vado a camminare nel bosco.",
                "va-do a kam-mie-na-re nel bos-ko",
                "Ik ga wandelen in het bos."
            ],
            [
                "Corro ogni giorno.",
                "kor-ro on-njie djor-no",
                "Ik loop elke dag hard."
            ],
            [
                "Vado in palestra.",
                "va-do in pa-lès-tra",
                "Ik ga naar de sportschool."
            ],
            [
                "Il sentiero è lungo.",
                "il sen-tjè-ro è loen-go",
                "Het wandelpad is lang."
            ]
        ]
    },
    {
        "title": "Fietsen",
        "grammar": "In bicicletta betekent per fiets. Vorrei + infinitief is een beleefde wens. Posso + infinitief is 'kan of mag ik'.",
        "words": [
            [
                "bicicletta",
                "bie-tsjie-klèt-ta",
                "fiets"
            ],
            [
                "casco",
                "kas-ko",
                "helm"
            ],
            [
                "pedale",
                "pe-da-le",
                "pedaal"
            ],
            [
                "ruota",
                "rwo-ta",
                "wiel"
            ],
            [
                "pista ciclabile",
                "pies-ta tsjie-kla-bie-le",
                "fietspad"
            ],
            [
                "noleggio",
                "no-lèd-djo",
                "verhuur"
            ],
            [
                "freno",
                "fre-no",
                "rem"
            ],
            [
                "salita",
                "sa-lie-ta",
                "helling omhoog"
            ]
        ],
        "sentences": [
            [
                "Vado in bicicletta.",
                "va-do in bie-tsjie-klèt-ta",
                "Ik ga met de fiets."
            ],
            [
                "Vorrei noleggiare una bicicletta.",
                "vor-rèj no-led-dja-re oe-na bie-tsjie-klèt-ta",
                "Ik zou graag een fiets huren."
            ],
            [
                "Dov'è la pista ciclabile?",
                "do-vè la pies-ta tsjie-kla-bie-le",
                "Waar is het fietspad?"
            ],
            [
                "Il casco è obbligatorio.",
                "il kas-ko è ob-blie-ga-to-rjo",
                "De helm is verplicht."
            ]
        ]
    },
    {
        "title": "Zwemmen en watersport",
        "grammar": "So + infinitief betekent 'ik kan' in de betekenis van een aangeleerde vaardigheid. Non so nuotare = ik kan niet zwemmen. In piscina = in het zwembad.",
        "words": [
            [
                "nuotare",
                "nwo-ta-re",
                "zwemmen"
            ],
            [
                "piscina",
                "pie-sjie-na",
                "zwembad"
            ],
            [
                "costume",
                "kos-toe-me",
                "badkleding"
            ],
            [
                "asciugamano",
                "a-sjoe-ga-ma-no",
                "handdoek"
            ],
            [
                "barca",
                "bar-ka",
                "boot"
            ],
            [
                "canoa",
                "ka-no-a",
                "kano"
            ],
            [
                "acqua",
                "ak-kwa",
                "water"
            ],
            [
                "vela",
                "ve-la",
                "zeil"
            ]
        ],
        "sentences": [
            [
                "So nuotare.",
                "so nwo-ta-re",
                "Ik kan zwemmen."
            ],
            [
                "Andiamo in piscina.",
                "an-dja-mo in pie-sjie-na",
                "We gaan naar het zwembad."
            ],
            [
                "Mi piace andare in canoa.",
                "mie pja-tsje an-da-re in ka-no-a",
                "Ik ga graag kanoën."
            ],
            [
                "Ho un asciugamano.",
                "o oen a-sjoe-ga-ma-no",
                "Ik heb een handdoek."
            ]
        ]
    },
    {
        "title": "Muziek en instrumenten",
        "grammar": "Suonare + instrument met lidwoord: suono la chitarra. Ascoltare betekent luisteren naar, zonder extra voorzetsel in het Italiaans.",
        "words": [
            [
                "musica",
                "moe-zie-ka",
                "muziek"
            ],
            [
                "chitarra",
                "kie-tar-ra",
                "gitaar"
            ],
            [
                "pianoforte",
                "pja-no-for-te",
                "piano"
            ],
            [
                "violino",
                "vjo-lie-no",
                "viool"
            ],
            [
                "canzone",
                "kan-tso-ne",
                "liedje"
            ],
            [
                "concerto",
                "kon-tsjer-to",
                "concert"
            ],
            [
                "cantare",
                "kan-ta-re",
                "zingen"
            ],
            [
                "ballare",
                "bal-la-re",
                "dansen"
            ]
        ],
        "sentences": [
            [
                "Suono la chitarra.",
                "swo-no la kie-tar-ra",
                "Ik speel gitaar."
            ],
            [
                "Ascolto la musica.",
                "as-kol-to la moe-zie-ka",
                "Ik luister naar muziek."
            ],
            [
                "Ti piace ballare?",
                "tie pja-tsje bal-la-re",
                "Dans je graag?"
            ],
            [
                "Andiamo a un concerto.",
                "an-dja-mo a oen kon-tsjer-to",
                "We gaan naar een concert."
            ]
        ]
    },
    {
        "title": "Film en bioscoop",
        "grammar": "Guardare betekent kijken naar. Il film blijft hetzelfde in het meervoud: i film. Preferisco betekent 'ik geef de voorkeur aan'.",
        "words": [
            [
                "cinema",
                "tsjie-ne-ma",
                "bioscoop"
            ],
            [
                "film",
                "film",
                "film"
            ],
            [
                "attore",
                "at-to-re",
                "acteur"
            ],
            [
                "attrice",
                "at-trie-tsje",
                "actrice"
            ],
            [
                "commedia",
                "kom-mè-dja",
                "komedie"
            ],
            [
                "schermo",
                "skèr-mo",
                "scherm"
            ],
            [
                "biglietto",
                "bie-ljet-to",
                "kaartje"
            ],
            [
                "spettacolo",
                "spet-ta-ko-lo",
                "voorstelling"
            ]
        ],
        "sentences": [
            [
                "Andiamo al cinema?",
                "an-dja-mo al tsjie-ne-ma",
                "Gaan we naar de bioscoop?"
            ],
            [
                "Guardo un film.",
                "gwar-do oen film",
                "Ik kijk een film."
            ],
            [
                "Preferisco le commedie.",
                "pre-fe-ries-ko le kom-mè-dje",
                "Ik geef de voorkeur aan komedies."
            ],
            [
                "Vorrei due biglietti.",
                "vor-rèj doe-e bie-ljet-tie",
                "Ik zou graag twee kaartjes willen."
            ]
        ]
    },
    {
        "title": "Spelletjes en thuis",
        "grammar": "Giocare a + spel, giocare con + persoon. De ontkenning non staat vóór het vervoegde werkwoord. Vinciamo = wij winnen.",
        "words": [
            [
                "gioco",
                "djo-ko",
                "spel"
            ],
            [
                "carte",
                "kar-te",
                "kaarten"
            ],
            [
                "scacchi",
                "skak-kie",
                "schaken"
            ],
            [
                "videogioco",
                "vie-de-o-djo-ko",
                "videospel"
            ],
            [
                "vincere",
                "vien-tsje-re",
                "winnen"
            ],
            [
                "perdere",
                "pèr-de-re",
                "verliezen"
            ],
            [
                "regola",
                "rè-go-la",
                "regel"
            ],
            [
                "rilassarsi",
                "rie-las-sar-sie",
                "ontspannen"
            ]
        ],
        "sentences": [
            [
                "Giochiamo a carte.",
                "djo-kja-mo a kar-te",
                "We kaarten."
            ],
            [
                "Non so giocare a scacchi.",
                "non so djo-ka-re a skak-kie",
                "Ik kan niet schaken."
            ],
            [
                "Voglio vincere.",
                "vo-ljo vien-tsje-re",
                "Ik wil winnen."
            ],
            [
                "Mi rilasso a casa.",
                "mie rie-las-so a ka-za",
                "Ik ontspan thuis."
            ]
        ]
    },
    {
        "title": "Op het terras",
        "grammar": "Per me betekent 'voor mij'. Prendo is 'ik neem'. Un po' di betekent 'een beetje'. Gebruik vorrei voor een beleefde bestelling.",
        "words": [
            [
                "terrazza",
                "ter-rat-tsa",
                "terras"
            ],
            [
                "aperitivo",
                "a-pe-rie-tie-vo",
                "aperitief"
            ],
            [
                "succo",
                "soek-ko",
                "sap"
            ],
            [
                "limonata",
                "lie-mo-na-ta",
                "limonade"
            ],
            [
                "olive",
                "o-lie-ve",
                "olijven"
            ],
            [
                "patatine",
                "pa-ta-tie-ne",
                "chips"
            ],
            [
                "bicchiere",
                "biek-kjè-re",
                "glas"
            ],
            [
                "conto",
                "kon-to",
                "rekening"
            ]
        ],
        "sentences": [
            [
                "Per me una limonata.",
                "per me oe-na lie-mo-na-ta",
                "Voor mij een limonade."
            ],
            [
                "Prendo un aperitivo.",
                "pren-do oen a-pe-rie-tie-vo",
                "Ik neem een aperitief."
            ],
            [
                "Vorrei un po' di olive.",
                "vor-rèj oen po die o-lie-ve",
                "Ik zou graag wat olijven willen."
            ],
            [
                "Il conto, per favore.",
                "il kon-to per fa-vo-re",
                "De rekening, alstublieft."
            ]
        ]
    },
    {
        "title": "Picknicken en het park",
        "grammar": "C'è = er is, ci sono = er zijn. Nel betekent in het (in + il). Portiamo is 'we nemen mee' in deze context.",
        "words": [
            [
                "parco",
                "par-ko",
                "park"
            ],
            [
                "prato",
                "pra-to",
                "grasveld"
            ],
            [
                "panchina",
                "pan-kie-na",
                "bankje"
            ],
            [
                "fontana",
                "fon-ta-na",
                "fontein"
            ],
            [
                "cestino",
                "tsjes-tie-no",
                "mandje"
            ],
            [
                "coperta",
                "ko-per-ta",
                "deken"
            ],
            [
                "panino",
                "pa-nie-no",
                "belegd broodje"
            ],
            [
                "ombra",
                "om-bra",
                "schaduw"
            ]
        ],
        "sentences": [
            [
                "Facciamo un picnic nel parco.",
                "fat-tsja-mo oen piek-niek nel par-ko",
                "We gaan picknicken in het park."
            ],
            [
                "C'è una fontana.",
                "tsjè oe-na fon-ta-na",
                "Er is een fontein."
            ],
            [
                "Ci sono due panchine.",
                "tsjie so-no doe-e pan-kie-ne",
                "Er zijn twee bankjes."
            ],
            [
                "Portiamo una coperta.",
                "por-tja-mo oe-na ko-per-ta",
                "We nemen een deken mee."
            ]
        ]
    },
    {
        "title": "Evenementen en kaartjes",
        "grammar": "A che ora...? betekent 'hoe laat?'. Quanto costa? gebruikt enkelvoud; quanto costano? meervoud. È gratis = het is gratis.",
        "words": [
            [
                "festival",
                "fes-tie-val",
                "festival"
            ],
            [
                "mostra",
                "mos-tra",
                "tentoonstelling"
            ],
            [
                "mercatino",
                "mer-ka-tie-no",
                "marktje"
            ],
            [
                "ingresso",
                "in-grès-so",
                "toegang"
            ],
            [
                "prenotazione",
                "pre-no-ta-tsjo-ne",
                "reservering"
            ],
            [
                "posto",
                "pos-to",
                "plaats"
            ],
            [
                "gratuito",
                "gra-toe-ie-to",
                "gratis"
            ],
            [
                "programma",
                "pro-gram-ma",
                "programma"
            ]
        ],
        "sentences": [
            [
                "A che ora inizia il festival?",
                "a ke o-ra ie-nie-tsja il fes-tie-val",
                "Hoe laat begint het festival?"
            ],
            [
                "L'ingresso è gratuito.",
                "lin-grès-so è gra-toe-ie-to",
                "De toegang is gratis."
            ],
            [
                "Quanto costano i biglietti?",
                "kwan-to kos-ta-no ie bie-ljet-tie",
                "Hoeveel kosten de kaartjes?"
            ],
            [
                "Ho una prenotazione.",
                "o oe-na pre-no-ta-tsjo-ne",
                "Ik heb een reservering."
            ]
        ]
    },
    {
        "title": "Weekendplannen en uitnodigen",
        "grammar": "Ti va di + infinitief is een informele uitnodiging. Possiamo + infinitief betekent 'we kunnen'. Mi dispiace, non posso is een vriendelijke afwijzing.",
        "words": [
            [
                "fine settimana",
                "fie-ne set-tie-ma-na",
                "weekend"
            ],
            [
                "invito",
                "in-vie-to",
                "uitnodiging"
            ],
            [
                "programma",
                "pro-gram-ma",
                "programma"
            ],
            [
                "gita",
                "djie-ta",
                "uitstapje"
            ],
            [
                "festa",
                "fes-ta",
                "feest"
            ],
            [
                "volentieri",
                "vo-len-tjè-rie",
                "graag"
            ],
            [
                "forse",
                "for-se",
                "misschien"
            ],
            [
                "purtroppo",
                "poer-trop-po",
                "helaas"
            ]
        ],
        "sentences": [
            [
                "Ti va di fare una gita?",
                "tie va die fa-re oe-na djie-ta",
                "Heb je zin in een uitstapje?"
            ],
            [
                "Sì, volentieri!",
                "sie vo-len-tjè-rie",
                "Ja, graag!"
            ],
            [
                "Possiamo andare alla festa.",
                "pos-sja-mo an-da-re al-la fes-ta",
                "We kunnen naar het feest gaan."
            ],
            [
                "Purtroppo non posso.",
                "poer-trop-po non pos-so",
                "Helaas kan ik niet."
            ]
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
    river.lessonIds = [...original, ...ids];
    river.targetLessons = 15;
})();
