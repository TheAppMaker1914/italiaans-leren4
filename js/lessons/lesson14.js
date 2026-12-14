// Les 14
window.lessons.push(
{
id: "it-014",
category: "basic",
order: 10,
title: "De klok en dagelijkse routines",
topic: "Tijd aangeven en dagelijkse activiteiten",
content: `
<h3>De tijd vragen</h3>
<div class="word">Che ora è? – kee o-ra è – Hoe laat is het?</div>
<div class="word">È l'una – è loe-na – Het is één uur</div>
<div class="word">Sono le due – so-no le doe-e – Het is twee uur</div>
<div class="word">Sono le tre – so-no le tre – Het is drie uur</div>
<div class="word">Sono le quattro – so-no le kwat-tro – Het is vier uur</div>
<div class="word">È mezzogiorno – è med-dzo-djor-no – Het is twaalf uur 's middags</div>
<div class="word">È mezzanotte – è med-dza-not-te – Het is middernacht</div>

<h3>Dagelijkse activiteiten</h3>
<div class="word">svegliarsi – zve-ljaar-sie – wakker worden</div>
<div class="word">alzarsi – al-tsaar-sie – opstaan</div>
<div class="word">fare colazione – faa-re ko-la-tsjo-ne – ontbijten</div>
<div class="word">lavorare – la-vo-raa-re – werken</div>
<div class="word">pranzare – pran-tsaa-re – lunchen</div>
<div class="word">tornare a casa – tor-na-re aa kaa-za – naar huis teruggaan</div>
<div class="word">cenare – tsje-naa-re – avondeten</div>
<div class="word">dormire – dor-mie-re – slapen</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Mi sveglio alle sette.</b>
<div class="ipa">mie zve-ljo al-le set-te</div>
<div class="translation">Ik word om zeven uur wakker.</div>
</div>
<div class="word">
<b>Faccio colazione alle otto.</b>
<div class="ipa">fat-tsjo ko-la-tsjo-ne al-le ot-to</div>
<div class="translation">Ik ontbijt om acht uur.</div>
</div>
<div class="word">
<b>Vado a dormire alle undici.</b>
<div class="ipa">vaa-do aa dor-mie-re al-le oen-die-tsjie</div>
<div class="translation">Ik ga om elf uur slapen.</div>
</div>
`,
questions: [
["Hoe vraag je 'Hoe laat is het?'",["Dove sei?","Che ora è?","Quanto costa?","Come stai?"],1,"Che ora è betekent hoe laat is het?"],
["Wat betekent sono le due?",["Het is één uur","Het is twee uur","Het is drie uur","Het is vier uur"],1,"Sono le due betekent het is twee uur."],
["Wat betekent mezzanotte?",["Middag","Middernacht","Ochtend","Avond"],1,"Mezzanotte betekent middernacht."],
["Wat betekent svegliarsi?",["Slapen","Werken","Wakker worden","Lunchen"],2,"Svegliarsi betekent wakker worden."],
["Hoe zeg je ontbijten?",["Cenare","Dormire","Fare colazione","Pranzare"],2,"Fare colazione betekent ontbijten."],
["Wat betekent lavorare?",["Werken","Slapen","Eten","Opstaan"],0,"Lavorare betekent werken."],
["Wat betekent cenare?",["Ontbijten","Lunchen","Avondeten","Wakker worden"],2,"Cenare betekent avondeten."],
["Hoe zeg je 'Het is één uur'?",["Sono le due","È l'una","È mezzanotte","Sono le tre"],1,"È l'una betekent het is één uur."],
["Wat betekent dormire?",["Wakker worden","Slapen","Werken","Teruggaan"],1,"Dormire betekent slapen."],
["Wat betekent mi sveglio alle sette?",["Ik slaap om zeven uur","Ik word om zeven uur wakker","Ik werk om zeven uur","Ik ontbijt om zeven uur"],1,"Mi sveglio alle sette betekent ik word om zeven uur wakker."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoe laat is het?",answer:"Che ora è?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Sono le due.",answer:"Het is twee uur."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ontbijt om acht uur.",answer:"Faccio colazione alle otto."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Vado a dormire alle undici.",answer:"Ik ga om elf uur slapen."}
]
}
);
