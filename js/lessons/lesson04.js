// Les 04
window.lessons.push(
{
id: "it-004",
category: "basic",
order: 4,
title: "Regelmatige werkwoorden",
topic: "Werkwoorden op -are, -ere en -ire",
content: `
<h3>Werkwoorden vervoegen</h3>
<p>Italiaanse regelmatige werkwoorden eindigen vaak op -are, -ere of -ire. De uitgang verandert afhankelijk van wie iets doet.</p>

<h3>Parlare – spreken</h3>
<div class="word">io parlo – par-lo – ik spreek</div>
<div class="word">tu parli – par-lie – jij spreekt</div>
<div class="word">lui parla – par-la – hij spreekt</div>
<div class="word">noi parliamo – par-lja-mo – wij spreken</div>
<div class="word">voi parlate – par-la-te – jullie spreken</div>
<div class="word">loro parlano – par-la-no – zij spreken</div>

<h3>Andere werkwoorden</h3>
<div class="word">mangiare – man-dja-re – eten</div>
<div class="word">dormire – dor-mie-re – slapen</div>
<div class="word">vivere – vie-ve-re – leven</div>
<div class="word">leggere – led-dje-re – lezen</div>
<div class="word">scrivere – skrie-ve-re – schrijven</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Parlo italiano.</b>
<div class="ipa">par-lo ie-ta-lja-no</div>
<div class="translation">Ik spreek Italiaans.</div>
</div>

<div class="word">
<b>Maria mangia una pizza.</b>
<div class="ipa">ma-rie-a man-dja oe-na piet-tsa</div>
<div class="translation">Maria eet een pizza.</div>
</div>

<div class="word">
<b>Noi dormiamo.</b>
<div class="ipa">noj dor-mja-mo</div>
<div class="translation">Wij slapen.</div>
</div>
`,
questions: [
["Wat betekent parlare?",["Eten","Spreken","Slapen","Lezen"],1,"Parlare betekent spreken."],
["Hoe zeg je 'ik spreek'?",["parli","parla","parlo","parlano"],2,"Parlo betekent ik spreek."],
["Wat betekent mangiare?",["Eten","Drinken","Werken","Wonen"],0,"Mangiare betekent eten."],
["Wat betekent dormire?",["Lezen","Slapen","Schrijven","Spreken"],1,"Dormire betekent slapen."],
["Hoe zeg je 'wij spreken'?",["noi parliamo","voi parlate","tu parli","io parlo"],0,"Noi parliamo betekent wij spreken."],
["Wat betekent leggere?",["Schrijven","Lezen","Eten","Wonen"],1,"Leggere betekent lezen."],
["Welke uitgang heeft parlare?",["-ere","-ire","-are","-oso"],2,"Parlare eindigt op -are."],
["Wat betekent scrivere?",["Schrijven","Slapen","Leven","Eten"],0,"Scrivere betekent schrijven."],
["Hoe zeg je 'jij spreekt'?",["tu parla","tu parli","tu parlo","tu parlano"],1,"Tu parli betekent jij spreekt."],
["Wat betekent vivere?",["Leven","Lopen","Lezen","Kijken"],0,"Vivere betekent leven."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik spreek Italiaans.",answer:"Parlo italiano."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Maria mangia una pizza.",answer:"Maria eet een pizza."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Wij slapen.",answer:"Noi dormiamo."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Scrivere.",answer:"Schrijven."}
]
}
);
