// Les 18
window.lessons.push(
{
id: "it-018",
category: "basic",
order: 15,
title: "De weg vragen en aanwijzingen geven",
topic: "De weg vinden in Italië",
content: `
<h3>Belangrijke plaatsen</h3>
<div class="word">la strada – la straat-da – de straat</div>
<div class="word">la piazza – la pjat-tsa – het plein</div>
<div class="word">la stazione – la sta-tsjo-ne – het station</div>
<div class="word">l'aeroporto – la-e-ro-por-to – het vliegveld</div>
<div class="word">la farmacia – la far-maa-tsjie-a – de apotheek</div>
<div class="word">l'ospedale – los-pe-daa-le – het ziekenhuis</div>
<div class="word">il centro – il tsjen-tro – het centrum</div>
<div class="word">il supermercato – il soe-per-mer-kaa-to – de supermarkt</div>

<h3>Richtingen</h3>
<div class="word">a destra – aa des-tra – naar rechts</div>
<div class="word">a sinistra – aa sie-nies-tra – naar links</div>
<div class="word">dritto – driet-to – rechtdoor</div>
<div class="word">vicino – vie-tsjie-no – dichtbij</div>
<div class="word">lontano – lon-taa-no – ver weg</div>
<div class="word">qui – kwie – hier</div>
<div class="word">lì – lie – daar</div>

<h3>Handige vragen en antwoorden</h3>
<div class="word">
<b>Dov'è la stazione?</b>
<div class="ipa">do-vè la sta-tsjo-ne</div>
<div class="translation">Waar is het station?</div>
</div>
<div class="word">
<b>Vai sempre dritto.</b>
<div class="ipa">vaai sem-pre driet-to</div>
<div class="translation">Ga steeds rechtdoor.</div>
</div>
<div class="word">
<b>Gira a destra.</b>
<div class="ipa">djie-ra aa des-tra</div>
<div class="translation">Sla rechtsaf.</div>
</div>
<div class="word">
<b>È vicino al centro.</b>
<div class="ipa">è vie-tsjie-no al tsjen-tro</div>
<div class="translation">Het is dichtbij het centrum.</div>
</div>
`,
questions: [
["Wat betekent a destra?",["Naar links","Naar rechts","Rechtdoor","Achteruit"],1,"A destra betekent naar rechts."],
["Hoe zeg je 'het station'?",["La piazza","La strada","La stazione","Il centro"],2,"La stazione betekent het station."],
["Wat betekent dritto?",["Links","Rechts","Rechtdoor","Dichtbij"],2,"Dritto betekent rechtdoor."],
["Hoe vraag je 'Waar is het station?'",["Dov'è la stazione?","Quanto costa?","Che ora è?","Come ti chiami?"],0,"Dov'è la stazione betekent waar is het station?"],
["Wat betekent a sinistra?",["Naar rechts","Naar links","Rechtdoor","Ver weg"],1,"A sinistra betekent naar links."],
["Wat betekent vicino?",["Ver weg","Dichtbij","Daar","Hier"],1,"Vicino betekent dichtbij."],
["Hoe zeg je 'het ziekenhuis'?",["L'ospedale","La farmacia","L'aeroporto","Il supermercato"],0,"L'ospedale betekent het ziekenhuis."],
["Wat betekent gira a destra?",["Sla linksaf","Ga rechtdoor","Sla rechtsaf","Stop hier"],2,"Gira a destra betekent sla rechtsaf."],
["Wat betekent il centro?",["Het station","Het centrum","Het plein","De straat"],1,"Il centro betekent het centrum."],
["Wat betekent qui?",["Daar","Hier","Ver weg","Dichtbij"],1,"Qui betekent hier."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Waar is het station?",answer:"Dov'è la stazione?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Gira a destra.",answer:"Sla rechtsaf."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ga rechtdoor.",answer:"Vai dritto."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: È vicino al centro.",answer:"Het is dichtbij het centrum."}
]
}
);
