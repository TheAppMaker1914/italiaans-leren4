// Les 10
window.lessons.push(
{
id: "it-010",
category: "basic",
order: 11,
title: "Onregelmatige werkwoorden",
topic: "Essere, avere, andare en fare",
content: `
<h3>Essere – zijn</h3>
<div class="word">io sono – ie-o so-no – ik ben</div>
<div class="word">tu sei – toe sèj – jij bent</div>
<div class="word">lui/lei è – loe-ie/lèj è – hij/zij is</div>
<div class="word">noi siamo – noj sjaa-mo – wij zijn</div>
<div class="word">voi siete – voj sjè-te – jullie zijn</div>
<div class="word">loro sono – lo-ro so-no – zij zijn</div>

<h3>Avere – hebben</h3>
<div class="word">io ho – ie-o oo – ik heb</div>
<div class="word">tu hai – toe ai – jij hebt</div>
<div class="word">lui/lei ha – loe-ie/lèj aa – hij/zij heeft</div>
<div class="word">noi abbiamo – noj ab-bjaa-mo – wij hebben</div>

<h3>Andare – gaan</h3>
<div class="word">io vado – va-do – ik ga</div>
<div class="word">tu vai – vaai – jij gaat</div>
<div class="word">lui/lei va – va – hij/zij gaat</div>
<div class="word">noi andiamo – an-djaa-mo – wij gaan</div>

<h3>Fare – doen of maken</h3>
<div class="word">io faccio – fat-tsjo – ik doe</div>
<div class="word">tu fai – fai – jij doet</div>
<div class="word">lui/lei fa – fa – hij/zij doet</div>
<div class="word">noi facciamo – fat-tsjaa-mo – wij doen</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Vado a casa.</b>
<div class="ipa">vaa-do aa kaa-za</div>
<div class="translation">Ik ga naar huis.</div>
</div>
<div class="word">
<b>Faccio colazione.</b>
<div class="ipa">fat-tsjo ko-la-tsjo-ne</div>
<div class="translation">Ik ontbijt.</div>
</div>
<div class="word">
<b>Siamo italiani.</b>
<div class="ipa">sjaa-mo ie-ta-ljaa-nie</div>
<div class="translation">Wij zijn Italianen.</div>
</div>
`,
questions: [
["Wat betekent andare?",["Zijn","Hebben","Gaan","Doen"],2,"Andare betekent gaan."],
["Hoe zeg je 'ik ga'?",["vado","vai","va","andiamo"],0,"Vado betekent ik ga."],
["Wat betekent fare?",["Maken of doen","Slapen","Eten","Wonen"],0,"Fare betekent maken of doen."],
["Wat betekent faccio?",["Ik ga","Ik ben","Ik doe","Ik heb"],2,"Faccio betekent ik doe of maak."],
["Hoe zeg je 'wij gaan'?",["voi andate","noi andiamo","loro vanno","io vado"],1,"Noi andiamo betekent wij gaan."],
["Wat betekent siamo?",["Wij hebben","Wij zijn","Wij gaan","Wij doen"],1,"Siamo betekent wij zijn."],
["Hoe zeg je 'jij gaat'?",["tu vai","tu vado","tu va","tu sono"],0,"Tu vai betekent jij gaat."],
["Wat betekent facciamo?",["Jullie doen","Wij doen","Ik doe","Zij gaan"],1,"Facciamo betekent wij doen."],
["Wat betekent vado a casa?",["Ik ben thuis","Ik ga naar huis","Ik heb een huis","Ik maak het huis"],1,"Vado a casa betekent ik ga naar huis."],
["Wat betekent colazione?",["Avondeten","Lunch","Ontbijt","Drinken"],2,"Colazione betekent ontbijt."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ga naar huis.",answer:"Vado a casa."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Faccio colazione.",answer:"Ik ontbijt."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Wij gaan.",answer:"Noi andiamo."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Siamo italiani.",answer:"Wij zijn Italianen."}
]
}
);
