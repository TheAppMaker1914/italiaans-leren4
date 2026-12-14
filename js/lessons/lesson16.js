// Les 16
window.lessons.push(
{
id: "it-016",
category: "holiday",
order: 2,
title: "Winkelen",
topic: "Prijzen, kleding en betalen",
content: `
<h3>In de winkel</h3>
<div class="word">il negozio – il ne-got-tsjo – de winkel</div>
<div class="word">il prezzo – il pret-tso – de prijs</div>
<div class="word">i soldi – ie sol-die – het geld</div>
<div class="word">la carta – la kar-ta – de kaart</div>
<div class="word">i contanti – ie kon-tan-tie – contant geld</div>
<div class="word">comprare – kom-praa-re – kopen</div>
<div class="word">pagare – pa-gaa-re – betalen</div>
<div class="word">costare – kos-taa-re – kosten</div>

<h3>Kleding</h3>
<div class="word">la maglietta – la mal-jet-ta – het T-shirt</div>
<div class="word">i pantaloni – ie pan-ta-lo-nie – de broek</div>
<div class="word">le scarpe – le skar-pe – de schoenen</div>
<div class="word">la giacca – la djak-ka – de jas</div>
<div class="word">la taglia – la tal-ja – de maat</div>

<h3>Handige zinnen</h3>
<div class="word">
<b>Quanto costa?</b>
<div class="ipa">kwan-to kos-ta</div>
<div class="translation">Hoeveel kost het?</div>
</div>
<div class="word">
<b>Posso pagare con la carta?</b>
<div class="ipa">pos-so pa-gaa-re kon la kar-ta</div>
<div class="translation">Kan ik met de kaart betalen?</div>
</div>
<div class="word">
<b>Avete una taglia più grande?</b>
<div class="ipa">a-vè-te oe-na tal-ja pjoe gran-de</div>
<div class="translation">Heeft u een grotere maat?</div>
</div>
<div class="word">
<b>Vorrei comprare questa maglietta.</b>
<div class="ipa">vor-rèj kom-praa-re kwes-ta mal-jet-ta</div>
<div class="translation">Ik zou dit T-shirt willen kopen.</div>
</div>
`,
questions: [
["Wat betekent il negozio?",["De prijs","De winkel","Het geld","De jas"],1,"Il negozio betekent de winkel."],
["Hoe zeg je kopen?",["Pagare","Costare","Comprare","Vendere"],2,"Comprare betekent kopen."],
["Wat betekent il prezzo?",["De prijs","De maat","De kaart","De broek"],0,"Il prezzo betekent de prijs."],
["Wat betekent le scarpe?",["De schoenen","De jas","Het T-shirt","De broek"],0,"Le scarpe betekent de schoenen."],
["Hoe vraag je 'Hoeveel kost het?'",["Quanto costa?","Dove vai?","Che ora è?","Come stai?"],0,"Quanto costa betekent hoeveel kost het?"],
["Wat betekent pagare?",["Kopen","Betalen","Passen","Verkopen"],1,"Pagare betekent betalen."],
["Wat betekent la taglia?",["De kleur","De maat","De prijs","De winkel"],1,"La taglia betekent de maat."],
["Hoe zeg je 'de jas'?",["La giacca","La carta","La maglietta","La scarpa"],0,"La giacca betekent de jas."],
["Wat betekent i contanti?",["De bankpas","Contant geld","De schoenen","De korting"],1,"I contanti betekent contant geld."],
["Wat betekent posso pagare con la carta?",["Kan ik met de kaart betalen?","Hoeveel kost de kaart?","Ik wil een kaart kopen.","Waar is de winkel?"],0,"Posso pagare con la carta betekent kan ik met de kaart betalen?"]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoeveel kost het?",answer:"Quanto costa?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Posso pagare con la carta?",answer:"Kan ik met de kaart betalen?"},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik wil dit T-shirt kopen.",answer:"Vorrei comprare questa maglietta."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Avete una taglia più grande?",answer:"Heeft u een grotere maat?"}
]
}
);
