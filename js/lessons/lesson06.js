// Les 06
window.lessons.push(
{
id: "it-006",
category: "basic",
order: 6,
title: "Meervoud",
topic: "Enkelvoud en meervoud",
content: `
<h3>Woorden veranderen</h3>
<p>In het Italiaans veranderen veel zelfstandige naamwoorden in het meervoud.</p>

<div class="word">libro → libri – lie-bro → lie-brie – boek → boeken</div>
<div class="word">casa → case – kaa-za → kaa-ze – huis → huizen</div>
<div class="word">ragazzo → ragazzi – ra-gat-tso → ra-gat-tsie – jongen → jongens</div>
<div class="word">ragazza → ragazze – ra-gat-tsa → ra-gat-tse – meisje → meisjes</div>

<h3>Belangrijke regels</h3>
<ul>
<li>Veel mannelijke woorden op -o veranderen naar -i.</li>
<li>Veel vrouwelijke woorden op -a veranderen naar -e.</li>
<li>Woorden op -e veranderen vaak naar -i.</li>
</ul>

<div class="word">fiore → fiori – fjo-re → fjo-rie – bloem → bloemen</div>
<div class="word">notte → notti – not-te → not-tie – nacht → nachten</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Ho due libri.</b>
<div class="ipa">oo doe-ee lie-brie</div>
<div class="translation">Ik heb twee boeken.</div>
</div>
<div class="word">
<b>Le case sono grandi.</b>
<div class="ipa">le kaa-ze so-no gran-die</div>
<div class="translation">De huizen zijn groot.</div>
</div>
`,
questions: [
["Wat is het meervoud van libro?",["libri","libre","libros","libra"],0,"Libro verandert in libri."],
["Wat is het meervoud van casa?",["casi","case","caso","casas"],1,"Casa verandert in case."],
["Wat betekent ragazzi?",["Meisjes","Jongens","Boeken","Huizen"],1,"Ragazzi betekent jongens."],
["Wat wordt het meervoud van fiore?",["fiora","fiori","fiore","fiores"],1,"Fiore wordt fiori."],
["Welke uitgang krijgt een mannelijk woord op -o vaak?",["-a","-e","-i","-u"],2,"De uitgang wordt vaak -i."],
["Wat betekent due libri?",["Twee huizen","Twee boeken","Twee bloemen","Twee nachten"],1,"Due libri betekent twee boeken."],
["Wat is het meervoud van ragazza?",["ragazzi","ragazze","ragazzo","ragazzu"],1,"Ragazza wordt ragazze."],
["Wat wordt notte in het meervoud?",["notte","notti","notta","nottas"],1,"Notte wordt notti."],
["Wat betekent case?",["Boeken","Bloemen","Huizen","Jongens"],2,"Case betekent huizen."],
["Wat betekent libri?",["Boeken","Huis","Bloem","Nacht"],0,"Libri betekent boeken."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Twee boeken.",answer:"Due libri."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Le case.",answer:"De huizen."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: De jongens.",answer:"I ragazzi."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Le ragazze.",answer:"De meisjes."}
]
}
);
