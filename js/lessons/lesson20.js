// Les 20
window.lessons.push(
{
id: "it-020",
category: "leisure",
order: 2,
title: "Het weer en de seizoenen",
topic: "Over het weer praten",
content: `
<h3>Het weer</h3>
<div class="word">il tempo – il tem-po – het weer</div>
<div class="word">il sole – il so-le – de zon</div>
<div class="word">la pioggia – la pjo-dja – de regen</div>
<div class="word">la neve – la nè-ve – de sneeuw</div>
<div class="word">il vento – il ven-to – de wind</div>
<div class="word">la nuvola – la noe-vo-la – de wolk</div>
<div class="word">caldo – kal-do – warm</div>
<div class="word">freddo – fred-do – koud</div>
<div class="word">bello – bel-lo – mooi</div>
<div class="word">brutto – broet-to – slecht</div>
<div class="word">piove – pjo-ve – het regent</div>
<div class="word">nevica – nè-vie-ka – het sneeuwt</div>

<h3>De seizoenen</h3>
<div class="word">la primavera – la prie-ma-vè-ra – de lente</div>
<div class="word">l'estate – les-taa-te – de zomer</div>
<div class="word">l'autunno – lau-toen-no – de herfst</div>
<div class="word">l'inverno – lien-ver-no – de winter</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Che tempo fa oggi?</b>
<div class="ipa">kee tem-po fa od-djie</div>
<div class="translation">Wat voor weer is het vandaag?</div>
</div>
<div class="word">
<b>Oggi fa caldo e c'è il sole.</b>
<div class="ipa">od-djie fa kal-do è tsjè il so-le</div>
<div class="translation">Vandaag is het warm en schijnt de zon.</div>
</div>
<div class="word">
<b>In inverno fa freddo.</b>
<div class="ipa">in in-ver-no fa fred-do</div>
<div class="translation">In de winter is het koud.</div>
</div>
`,
questions: [
["Wat betekent il sole?",["De regen","De zon","De sneeuw","De wind"],1,"Il sole betekent de zon."],
["Hoe zeg je 'de winter'?",["L'estate","La primavera","L'inverno","L'autunno"],2,"L'inverno betekent de winter."],
["Wat betekent piove?",["Het sneeuwt","Het waait","Het regent","Het is warm"],2,"Piove betekent het regent."],
["Wat betekent caldo?",["Koud","Warm","Mooi","Slecht"],1,"Caldo betekent warm."],
["Hoe zeg je 'de lente'?",["La primavera","L'estate","L'autunno","L'inverno"],0,"La primavera betekent de lente."],
["Wat betekent la neve?",["De wolk","De regen","De sneeuw","De zon"],2,"La neve betekent de sneeuw."],
["Wat betekent freddo?",["Warm","Koud","Zonnig","Winderig"],1,"Freddo betekent koud."],
["Hoe vraag je 'Wat voor weer is het vandaag?'",["Che tempo fa oggi?","Che ora è?","Dove vai oggi?","Quanto costa?"],0,"Che tempo fa oggi betekent wat voor weer is het vandaag?"],
["Wat betekent l'estate?",["De winter","De zomer","De herfst","De lente"],1,"L'estate betekent de zomer."],
["Wat betekent nevica?",["Het regent","Het sneeuwt","De zon schijnt","Het waait"],1,"Nevica betekent het sneeuwt."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Vandaag is het warm.",answer:"Oggi fa caldo."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: In inverno fa freddo.",answer:"In de winter is het koud."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Het regent.",answer:"Piove."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: C'è il sole.",answer:"De zon schijnt."}
]
}
);
