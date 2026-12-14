// Les 09
window.lessons.push(
{
id: "it-009",
category: "basic",
order: 9,
title: "Getallen, dagen en maanden",
topic: "Tijd en kalender",
content: `
<h3>Dagen van de week</h3>
<div class="word">lunedì – loe-ne-die – maandag</div>
<div class="word">martedì – mar-te-die – dinsdag</div>
<div class="word">mercoledì – mer-ko-le-die – woensdag</div>
<div class="word">giovedì – djo-ve-die – donderdag</div>
<div class="word">venerdì – ve-ner-die – vrijdag</div>
<div class="word">sabato – saa-ba-to – zaterdag</div>
<div class="word">domenica – do-me-nie-ka – zondag</div>

<h3>Maanden</h3>
<div class="word">gennaio – djen-na-jo – januari</div>
<div class="word">febbraio – feb-bra-jo – februari</div>
<div class="word">marzo – mar-tso – maart</div>
<div class="word">aprile – a-prie-le – april</div>
<div class="word">maggio – mad-djo – mei</div>
<div class="word">giugno – djoen-jo – juni</div>
<div class="word">luglio – loel-jo – juli</div>
<div class="word">agosto – a-gos-to – augustus</div>
<div class="word">settembre – set-tem-bre – september</div>
<div class="word">ottobre – ot-to-bre – oktober</div>
<div class="word">novembre – no-vem-bre – november</div>
<div class="word">dicembre – die-tsjem-bre – december</div>

<h3>Handige tijdswoorden</h3>
<div class="word">oggi – od-djie – vandaag</div>
<div class="word">domani – do-maa-nie – morgen</div>
<div class="word">ieri – je-rie – gisteren</div>
<div class="word">settimana – set-tie-maa-na – week</div>
<div class="word">mese – mee-ze – maand</div>
<div class="word">anno – an-no – jaar</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Oggi è lunedì.</b>
<div class="ipa">od-djie è loe-ne-die</div>
<div class="translation">Vandaag is het maandag.</div>
</div>
<div class="word">
<b>Il mio compleanno è a maggio.</b>
<div class="ipa">il mie-o kom-ple-an-no è aa mad-djo</div>
<div class="translation">Mijn verjaardag is in mei.</div>
</div>
`,
questions: [
["Wat betekent lunedì?",["Maandag","Dinsdag","Woensdag","Zondag"],0,"Lunedì betekent maandag."],
["Wat betekent venerdì?",["Donderdag","Vrijdag","Zaterdag","Zondag"],1,"Venerdì betekent vrijdag."],
["Welke maand is agosto?",["April","Juni","Augustus","Oktober"],2,"Agosto betekent augustus."],
["Wat betekent domani?",["Vandaag","Gisteren","Morgen","Week"],2,"Domani betekent morgen."],
["Wat betekent ieri?",["Vandaag","Gisteren","Morgen","Jaar"],1,"Ieri betekent gisteren."],
["Welke dag is sabato?",["Vrijdag","Zaterdag","Zondag","Maandag"],1,"Sabato betekent zaterdag."],
["Wat betekent dicembre?",["November","December","Januari","Februari"],1,"Dicembre betekent december."],
["Wat betekent settimana?",["Maand","Jaar","Week","Dag"],2,"Settimana betekent week."],
["Welke maand is maggio?",["Maart","Mei","Juni","Juli"],1,"Maggio betekent mei."],
["Wat betekent oggi?",["Morgen","Gisteren","Vandaag","Volgende week"],2,"Oggi betekent vandaag."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Vandaag is het maandag.",answer:"Oggi è lunedì."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Domani è martedì.",answer:"Morgen is het dinsdag."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: December.",answer:"Dicembre."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Il mio compleanno è a maggio.",answer:"Mijn verjaardag is in mei."}
]
}
);
