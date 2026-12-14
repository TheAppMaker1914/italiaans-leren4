// Les 15
window.lessons.push(
{
id: "it-015",
category: "basic",
order: 13,
title: "Voorzetsels",
topic: "Plaats en richting aangeven",
content: `
<h3>Veelgebruikte voorzetsels</h3>
<div class="word">a – aa – naar, in, op</div>
<div class="word">in – in – in, naar</div>
<div class="word">di – die – van</div>
<div class="word">da – daa – van, bij</div>
<div class="word">con – kon – met</div>
<div class="word">per – per – voor, om</div>
<div class="word">su – soe – op</div>
<div class="word">sotto – sot-to – onder</div>
<div class="word">davanti a – da-van-tie aa – voor</div>
<div class="word">dietro – dje-tro – achter</div>
<div class="word">vicino a – vie-tsjie-no aa – dichtbij</div>
<div class="word">lontano da – lon-taa-no daa – ver van</div>

<h3>Voorbeelden</h3>
<div class="word">
<b>Il libro è sul tavolo.</b>
<div class="ipa">il lie-bro è soel taa-vo-lo</div>
<div class="translation">Het boek ligt op de tafel.</div>
</div>
<div class="word">
<b>La macchina è davanti alla casa.</b>
<div class="ipa">la mak-kie-na è da-van-tie al-la kaa-za</div>
<div class="translation">De auto staat voor het huis.</div>
</div>
<div class="word">
<b>Vado in Italia.</b>
<div class="ipa">vaa-do in ie-taa-lja</div>
<div class="translation">Ik ga naar Italië.</div>
</div>

<h3>Let op</h3>
<p>In het Italiaans veranderen sommige voorzetsels wanneer ze gecombineerd worden met een lidwoord. Bijvoorbeeld: a + il wordt al en di + il wordt del.</p>
`,
questions: [
["Wat betekent con?",["Zonder","Met","Onder","Achter"],1,"Con betekent met."],
["Wat betekent sotto?",["Boven","Naast","Onder","Voor"],2,"Sotto betekent onder."],
["Hoe zeg je 'dichtbij'?",["Lontano","Dietro","Vicino","Davanti"],2,"Vicino betekent dichtbij."],
["Wat betekent di?",["Van","Naar","Met","Voor"],0,"Di betekent van."],
["Wat betekent davanti a?",["Achter","Voor","Onder","Ver van"],1,"Davanti a betekent voor."],
["Hoe zeg je 'achter'?",["Davanti","Sotto","Dietro","Vicino"],2,"Dietro betekent achter."],
["Wat betekent per?",["Met","Voor of om","Van","Onder"],1,"Per kan voor of om betekenen."],
["Wat betekent vado in Italia?",["Ik woon in Italië","Ik ga naar Italië","Ik kom uit Italië","Ik werk in Italië"],1,"Vado in Italia betekent ik ga naar Italië."],
["Wat betekent sul tavolo?",["Onder de tafel","Op de tafel","Naast de tafel","Achter de tafel"],1,"Sul tavolo betekent op de tafel."],
["Wat wordt a + il?",["del","al","nel","sul"],1,"A + il wordt al."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ga naar Italië.",answer:"Vado in Italia."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Il libro è sul tavolo.",answer:"Het boek ligt op de tafel."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Met mijn familie.",answer:"Con la mia famiglia."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: La macchina è davanti alla casa.",answer:"De auto staat voor het huis."}
]
}
);
