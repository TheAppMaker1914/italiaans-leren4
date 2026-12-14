// Les 25
window.lessons.push(
{
id: "it-025",
category: "basic",
order: 20,
title: "Zelfstandig een gesprek voeren",
topic: "Alles combineren in een gesprek",
content: `
<h3>Een gesprek beginnen</h3>
<p>Je hebt inmiddels veel woorden en grammatica geleerd. In deze les gaan we verschillende onderwerpen combineren.</p>

<div class="word">Mi chiamo... – mie kjaa-mo – Ik heet...</div>
<div class="word">Sono olandese – so-no o-lan-dè-ze – Ik ben Nederlands</div>
<div class="word">Abito a... – aa-bie-to aa – Ik woon in...</div>
<div class="word">Lavoro come... – la-vo-ro ko-me – Ik werk als...</div>
<div class="word">Mi piace... – mie pjaa-tsje – Ik vind ... leuk</div>
<div class="word">Nel tempo libero – nel tem-po lie-be-ro – In mijn vrije tijd</div>
<div class="word">Mi interessa... – mie in-te-res-sa – Ik ben geïnteresseerd in...</div>
<div class="word">Vorrei imparare... – vor-rèj im-pa-raa-re – Ik zou graag ... willen leren</div>

<h3>Een gesprek voeren</h3>
<div class="word">
<b>Mi chiamo Anna e sono olandese.</b>
<div class="translation">Ik heet Anna en ik ben Nederlands.</div>
</div>
<div class="word">
<b>Abito nei Paesi Bassi e lavoro in un ufficio.</b>
<div class="translation">Ik woon in Nederland en werk op een kantoor.</div>
</div>
<div class="word">
<b>Nel tempo libero mi piace viaggiare.</b>
<div class="translation">In mijn vrije tijd reis ik graag.</div>
</div>
<div class="word">
<b>Vorrei parlare italiano meglio.</b>
<div class="translation">Ik zou beter Italiaans willen spreken.</div>
</div>

<h3>Een gesprek gaande houden</h3>
<div class="word">Puoi ripetere? – pwoj rie-pè-te-re – Kun je dat herhalen?</div>
<div class="word">Più lentamente, per favore – pjoe len-ta-men-te per fa-vo-re – Langzamer, alstublieft</div>
<div class="word">Come si dice in italiano? – ko-me sie die-tsje in ie-ta-ljaa-no – Hoe zeg je dat in het Italiaans?</div>
<div class="word">Non capisco – non ka-pies-ko – Ik begrijp het niet</div>
<div class="word">Ho capito – oo ka-pie-to – Ik heb het begrepen</div>

<h3>Jouw eigen verhaal</h3>
<p>Probeer zelf een kort verhaal te maken waarin je vertelt wie je bent, waar je woont, wat je doet en wat je hobby's zijn. Gebruik de woorden uit deze les en de eerdere lessen.</p>
`,
questions: [
["Wat betekent mi chiamo?",["Ik woon","Ik heet","Ik werk","Ik wil"],1,"Mi chiamo betekent ik heet."],
["Hoe zeg je 'Ik ben Nederlands'?",["Sono italiano","Sono olandese","Abito in Italia","Mi chiamo"],1,"Sono olandese betekent ik ben Nederlands."],
["Wat betekent mi piace?",["Ik wil","Ik heb","Ik vind leuk","Ik woon"],2,"Mi piace betekent ik vind leuk."],
["Hoe vraag je 'Kun je dat herhalen?'",["Non capisco","Puoi ripetere?","Ho capito","Come stai?"],1,"Puoi ripetere betekent kun je dat herhalen?"],
["Wat betekent nel tempo libero?",["Volgende week","In mijn vrije tijd","Gisteren","Op mijn werk"],1,"Nel tempo libero betekent in mijn vrije tijd."],
["Wat betekent non capisco?",["Ik begrijp het niet","Ik heb het begrepen","Ik wil het leren","Ik weet het niet"],0,"Non capisco betekent ik begrijp het niet."],
["Hoe zeg je 'Ik woon in Nederland'?",["Sono olandese","Abito nei Paesi Bassi","Lavoro in Italia","Mi piace l'Olanda"],1,"Abito nei Paesi Bassi betekent ik woon in Nederland."],
["Wat betekent vorrei imparare?",["Ik heb geleerd","Ik zou graag willen leren","Ik kan leren","Ik moet leren"],1,"Vorrei imparare betekent ik zou graag willen leren."],
["Hoe vraag je 'Hoe zeg je dat in het Italiaans?'",["Come stai?","Quanto costa?","Come si dice in italiano?","Dove abiti?"],2,"Come si dice in italiano betekent hoe zeg je dat in het Italiaans?"],
["Wat betekent ho capito?",["Ik begrijp het niet","Ik heb het begrepen","Ik wil het herhalen","Ik ben het vergeten"],1,"Ho capito betekent ik heb het begrepen."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heet Anna en ik ben Nederlands.",answer:"Mi chiamo Anna e sono olandese."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Nel tempo libero mi piace viaggiare.",answer:"In mijn vrije tijd reis ik graag."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Kun je dat herhalen?",answer:"Puoi ripetere?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Vorrei parlare italiano meglio.",answer:"Ik zou beter Italiaans willen spreken."}
]
}
);
