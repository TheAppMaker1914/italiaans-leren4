// Les 23
window.lessons.push(
{
id: "it-023",
category: "basic",
order: 18,
title: "Plannen maken en de toekomst",
topic: "Vertellen wat je gaat doen",
content: `
<h3>De toekomst uitdrukken</h3>
<p>In het Italiaans kun je de toekomst op twee manieren uitdrukken. In dagelijkse gesprekken gebruik je vaak het tegenwoordige tijd met een tijdsaanduiding. Je kunt ook de echte toekomende tijd gebruiken.</p>

<h3>Handige tijdswoorden</h3>
<div class="word">domani – do-maa-nie – morgen</div>
<div class="word">la prossima settimana – la pros-sie-ma set-tie-maa-na – volgende week</div>
<div class="word">il prossimo mese – il pros-sie-mo mè-ze – volgende maand</div>
<div class="word">l'anno prossimo – lan-no pros-sie-mo – volgend jaar</div>
<div class="word">stasera – sta-sè-ra – vanavond</div>
<div class="word">presto – pres-to – binnenkort</div>

<h3>De toekomende tijd</h3>
<div class="word">parlerò – par-le-ro – ik zal spreken</div>
<div class="word">mangerò – man-dje-ro – ik zal eten</div>
<div class="word">dormirò – dor-mie-ro – ik zal slapen</div>
<div class="word">andrò – an-dro – ik zal gaan</div>
<div class="word">farò – fa-ro – ik zal doen/maken</div>
<div class="word">sarò – sa-ro – ik zal zijn</div>
<div class="word">avrò – a-vro – ik zal hebben</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Domani vado al lavoro.</b>
<div class="ipa">do-maa-nie vaa-do al la-vo-ro</div>
<div class="translation">Morgen ga ik naar mijn werk.</div>
</div>
<div class="word">
<b>La prossima settimana visiterò Roma.</b>
<div class="ipa">la pros-sie-ma set-tie-maa-na vie-zie-te-ro ro-ma</div>
<div class="translation">Volgende week zal ik Rome bezoeken.</div>
</div>
<div class="word">
<b>Stasera mangerò una pizza.</b>
<div class="ipa">sta-sè-ra man-dje-ro oe-na piet-sa</div>
<div class="translation">Vanavond zal ik een pizza eten.</div>
</div>
`,
questions: [
["Wat betekent domani?",["Gisteren","Morgen","Vandaag","Volgend jaar"],1,"Domani betekent morgen."],
["Wat betekent parlerò?",["Ik spreek","Ik heb gesproken","Ik zal spreken","Ik wil spreken"],2,"Parlerò betekent ik zal spreken."],
["Hoe zeg je 'volgende week'?",["La prossima settimana","Il prossimo mese","L'anno prossimo","Stasera"],0,"La prossima settimana betekent volgende week."],
["Wat betekent andrò?",["Ik ben gegaan","Ik zal gaan","Ik ga nu","Ik wil gaan"],1,"Andrò betekent ik zal gaan."],
["Wat betekent stasera?",["Vanavond","Morgen","Volgende week","Gisteren"],0,"Stasera betekent vanavond."],
["Hoe zeg je 'ik zal eten'?",["Mangerò","Parlerò","Dormirò","Sarò"],0,"Mangerò betekent ik zal eten."],
["Wat betekent l'anno prossimo?",["Dit jaar","Volgend jaar","Volgende maand","Volgende week"],1,"L'anno prossimo betekent volgend jaar."],
["Wat betekent sarò?",["Ik heb","Ik ben","Ik zal zijn","Ik zal gaan"],2,"Sarò betekent ik zal zijn."],
["Wat betekent visiterò Roma?",["Ik heb Rome bezocht","Ik bezoek Rome nu","Ik zal Rome bezoeken","Ik woon in Rome"],2,"Visiterò Roma betekent ik zal Rome bezoeken."],
["Wat betekent avrò?",["Ik zal hebben","Ik zal zijn","Ik zal eten","Ik zal spreken"],0,"Avrò betekent ik zal hebben."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Morgen ga ik naar mijn werk.",answer:"Domani vado al lavoro."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Stasera mangerò una pizza.",answer:"Vanavond zal ik een pizza eten."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik zal Rome bezoeken.",answer:"Visiterò Roma."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: L'anno prossimo avrò una macchina.",answer:"Volgend jaar zal ik een auto hebben."}
]
}
);
