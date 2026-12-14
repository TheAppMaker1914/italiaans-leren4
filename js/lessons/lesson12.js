// Les 12
window.lessons.push(
{
id: "it-012",
category: "holiday",
order: 1,
title: "Eten, drinken en bestellen",
topic: "In een restaurant",
content: `
<h3>Eten en drinken</h3>
<div class="word">il pane – il paa-ne – het brood</div>
<div class="word">la pasta – la pas-ta – de pasta</div>
<div class="word">la pizza – la piet-sa – de pizza</div>
<div class="word">il formaggio – il for-mad-djo – de kaas</div>
<div class="word">la carne – la kar-ne – het vlees</div>
<div class="word">il pesce – il pesj-sje – de vis</div>
<div class="word">l'acqua – lak-kwa – het water</div>
<div class="word">il caffè – il kaf-fè – de koffie</div>
<div class="word">il vino – il vie-no – de wijn</div>
<div class="word">il latte – il lat-te – de melk</div>

<h3>Bestellen</h3>
<div class="word">Vorrei... – vor-rèj – Ik zou graag ... willen</div>
<div class="word">Per favore – per fa-vo-re – Alstublieft</div>
<div class="word">Il conto – il kon-to – De rekening</div>
<div class="word">Il menù – il me-noe – De menukaart</div>
<div class="word">Quanto costa? – kwan-to kos-ta – Hoeveel kost het?</div>
<div class="word">Un tavolo per due – oen taa-vo-lo per doe-e – Een tafel voor twee</div>

<h3>Voorbeeldgesprek</h3>
<div class="word">
<b>Vorrei una pizza, per favore.</b>
<div class="ipa">vor-rèj oe-na piet-sa per fa-vo-re</div>
<div class="translation">Ik zou graag een pizza willen, alstublieft.</div>
</div>
<div class="word">
<b>Vorrei anche dell'acqua.</b>
<div class="ipa">vor-rèj an-ke del-lak-kwa</div>
<div class="translation">Ik zou ook graag water willen.</div>
</div>
<div class="word">
<b>Il conto, per favore.</b>
<div class="ipa">il kon-to per fa-vo-re</div>
<div class="translation">De rekening, alstublieft.</div>
</div>
`,
questions: [
["Wat betekent il pane?",["De kaas","Het brood","De vis","Het vlees"],1,"Il pane betekent het brood."],
["Hoe zeg je water?",["Il vino","Il latte","L'acqua","Il caffè"],2,"L'acqua betekent water."],
["Wat betekent vorrei?",["Ik wil niet","Ik zou graag willen","Ik heb","Ik ga"],1,"Vorrei is een beleefde manier om iets te bestellen."],
["Hoe vraag je om de rekening?",["Il menù","Il conto","Quanto costa?","Per favore"],1,"Il conto betekent de rekening."],
["Wat betekent quanto costa?",["Wat is dit?","Hoeveel kost het?","Waar is het?","Wat wil je?"],1,"Quanto costa betekent hoeveel kost het?"],
["Wat betekent il pesce?",["Het vlees","De kaas","De vis","Het brood"],2,"Il pesce betekent de vis."],
["Hoe zeg je koffie?",["Il caffè","Il vino","Il latte","L'acqua"],0,"Il caffè betekent koffie."],
["Wat betekent un tavolo per due?",["Een tafel voor twee","Een pizza voor twee","De rekening","Een tafel voor vier"],0,"Un tavolo per due betekent een tafel voor twee."],
["Wat betekent per favore?",["Dank je","Goedemorgen","Alstublieft","Tot ziens"],2,"Per favore betekent alstublieft."],
["Hoe zeg je 'Ik zou graag een pizza willen'?",["Vorrei una pizza","Ho una pizza","Sono una pizza","Vado una pizza"],0,"Vorrei una pizza betekent ik zou graag een pizza willen."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik zou graag een pizza willen.",answer:"Vorrei una pizza."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Il conto, per favore.",answer:"De rekening, alstublieft."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoeveel kost het?",answer:"Quanto costa?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Vorrei anche dell'acqua.",answer:"Ik zou ook graag water willen."}
]
}
);
