// Les 07
window.lessons.push(
{
id: "it-007",
category: "basic",
order: 7,
title: "Bijvoeglijke naamwoorden en kleuren",
topic: "Beschrijven",
content: `
<h3>Eigenschappen beschrijven</h3>
<div class="word">grande – gran-de – groot</div>
<div class="word">piccolo – pik-ko-lo – klein</div>
<div class="word">bello – bel-lo – mooi</div>
<div class="word">nuovo – nwo-vo – nieuw</div>
<div class="word">vecchio – vek-kjo – oud</div>
<div class="word">buono – bwo-no – goed of lekker</div>

<h3>Kleuren</h3>
<div class="word">rosso – ros-so – rood</div>
<div class="word">blu – bloe – blauw</div>
<div class="word">verde – ver-de – groen</div>
<div class="word">giallo – djal-lo – geel</div>
<div class="word">nero – nee-ro – zwart</div>
<div class="word">bianco – bjan-ko – wit</div>

<h3>Bijvoeglijke naamwoorden aanpassen</h3>
<p>Bijvoeglijke naamwoorden passen zich vaak aan het geslacht en aantal van het zelfstandig naamwoord aan.</p>
<ul>
<li>un libro rosso – een rood boek</li>
<li>una casa rossa – een rood huis</li>
<li>libri rossi – rode boeken</li>
<li>case rosse – rode huizen</li>
</ul>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>La macchina è rossa.</b>
<div class="ipa">la mak-kie-na è ros-sa</div>
<div class="translation">De auto is rood.</div>
</div>
<div class="word">
<b>Il cane è piccolo.</b>
<div class="ipa">il kaa-ne è pik-ko-lo</div>
<div class="translation">De hond is klein.</div>
</div>
`,
questions: [
["Wat betekent rosso?",["Blauw","Rood","Groen","Geel"],1,"Rosso betekent rood."],
["Wat betekent grande?",["Klein","Groot","Nieuw","Oud"],1,"Grande betekent groot."],
["Wat betekent verde?",["Groen","Wit","Zwart","Rood"],0,"Verde betekent groen."],
["Wat betekent piccolo?",["Mooi","Klein","Groot","Lekker"],1,"Piccolo betekent klein."],
["Wat betekent giallo?",["Geel","Blauw","Zwart","Wit"],0,"Giallo betekent geel."],
["Wat betekent bello?",["Oud","Mooi","Nieuw","Klein"],1,"Bello betekent mooi."],
["Wat betekent bianco?",["Zwart","Wit","Groen","Rood"],1,"Bianco betekent wit."],
["Wat betekent nuovo?",["Nieuw","Oud","Groot","Klein"],0,"Nuovo betekent nieuw."],
["Wat betekent nero?",["Geel","Blauw","Zwart","Wit"],2,"Nero betekent zwart."],
["Wat betekent buono?",["Slecht","Goed of lekker","Oud","Groot"],1,"Buono betekent goed of lekker."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: De auto is rood.",answer:"La macchina è rossa."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Il cane è piccolo.",answer:"De hond is klein."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Het huis is groot.",answer:"La casa è grande."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Il libro è nuovo.",answer:"Het boek is nieuw."}
]
}
);
