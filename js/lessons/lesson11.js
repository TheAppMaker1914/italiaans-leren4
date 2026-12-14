// Les 11
window.lessons.push(
{
id: "it-011",
category: "basic",
order: 12,
title: "Bezittelijke voornaamwoorden",
topic: "Mijn, jouw, zijn en haar",
content: `
<h3>Bezittelijke woorden</h3>
<p>Met bezittelijke voornaamwoorden geef je aan van wie iets is.</p>

<div class="word">mio – mie-o – mijn (mannelijk enkelvoud)</div>
<div class="word">mia – mie-a – mijn (vrouwelijk enkelvoud)</div>
<div class="word">tuo – toe-o – jouw (mannelijk enkelvoud)</div>
<div class="word">tua – toe-a – jouw (vrouwelijk enkelvoud)</div>
<div class="word">suo – soe-o – zijn of haar (mannelijk enkelvoud)</div>
<div class="word">sua – soe-a – zijn of haar (vrouwelijk enkelvoud)</div>
<div class="word">nostro – nos-tro – ons (mannelijk enkelvoud)</div>
<div class="word">nostra – nos-tra – ons (vrouwelijk enkelvoud)</div>
<div class="word">vostro – vos-tro – jullie (mannelijk enkelvoud)</div>
<div class="word">vostra – vos-tra – jullie (vrouwelijk enkelvoud)</div>

<h3>Voorbeelden</h3>
<div class="word">
<b>Il mio libro.</b>
<div class="ipa">il mie-o lie-bro</div>
<div class="translation">Mijn boek.</div>
</div>
<div class="word">
<b>La tua casa.</b>
<div class="ipa">la toe-a kaa-za</div>
<div class="translation">Jouw huis.</div>
</div>
<div class="word">
<b>La sua macchina.</b>
<div class="ipa">la soe-a mak-kie-na</div>
<div class="translation">Zijn of haar auto.</div>
</div>

<p>Let op: het bezittelijke woord past zich aan het zelfstandig naamwoord aan, niet aan de persoon die bezit.</p>
<p>Bij familieleden in het enkelvoud wordt het lidwoord vaak weggelaten: mia madre (mijn moeder).</p>
`,
questions: [
["Wat betekent mio?",["Jouw","Mijn","Zijn","Ons"],1,"Mio betekent mijn bij een mannelijk enkelvoud."],
["Wat betekent mia?",["Mijn","Jouw","Haar","Jullie"],0,"Mia betekent mijn bij een vrouwelijk enkelvoud."],
["Hoe zeg je 'jouw huis'?",["il mio libro","la tua casa","la sua macchina","nostro libro"],1,"La tua casa betekent jouw huis."],
["Wat betekent nostro?",["Mijn","Jouw","Ons","Jullie"],2,"Nostro betekent ons bij een mannelijk enkelvoud."],
["Wat betekent suo?",["Zijn of haar","Mijn","Jouw","Hun"],0,"Suo betekent zijn of haar."],
["Hoe zeg je 'mijn boek'?",["la mia casa","il mio libro","il tuo libro","la sua casa"],1,"Il mio libro betekent mijn boek."],
["Wat betekent vostra?",["Ons","Mijn","Jullie","Zijn"],2,"Vostra betekent jullie bij een vrouwelijk enkelvoud."],
["Wat betekent la sua macchina?",["Mijn auto","Jouw auto","Zijn of haar auto","Onze auto"],2,"La sua macchina betekent zijn of haar auto."],
["Wat betekent tua?",["Jouw","Mijn","Ons","Hun"],0,"Tua betekent jouw bij een vrouwelijk enkelvoud."],
["Wat betekent la mia madre?",["Mijn moeder","Jouw moeder","Zijn moeder","Onze moeder"],0,"Mia madre betekent mijn moeder. Het lidwoord wordt normaal weggelaten."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Mijn boek.",answer:"Il mio libro."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: La tua casa.",answer:"Jouw huis."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Mijn moeder.",answer:"Mia madre."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: La sua macchina.",answer:"Zijn of haar auto."}
]
}
);
