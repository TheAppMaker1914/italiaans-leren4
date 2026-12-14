// Les 21
window.lessons.push(
{
id: "it-021",
category: "basic",
order: 16,
title: "Een langer gesprek voeren",
topic: "Een gesprek in het dagelijks leven",
content: `
<h3>Een gesprek beginnen</h3>
<div class="word">Ciao! – tsjau – Hoi!</div>
<div class="word">Come stai? – ko-me staai – Hoe gaat het?</div>
<div class="word">Sto bene – sto bè-ne – Het gaat goed</div>
<div class="word">Così così – ko-zie ko-zie – Zozo</div>
<div class="word">E tu? – è toe – En jij?</div>
<div class="word">Che cosa fai? – kee ko-za faai – Wat doe je?</div>
<div class="word">Dove abiti? – do-ve aa-bie-tie – Waar woon je?</div>
<div class="word">Di dove sei? – die do-ve sèj – Waar kom je vandaan?</div>

<h3>Een gesprek voortzetten</h3>
<div class="word">Perché? – per-kè – Waarom?</div>
<div class="word">Davvero? – da-vè-ro – Echt waar?</div>
<div class="word">Interessante – in-te-res-san-te – Interessant</div>
<div class="word">Sono d'accordo – so-no dak-kor-do – Ik ben het ermee eens</div>
<div class="word">Non lo so – non lo so – Ik weet het niet</div>
<div class="word">Penso di sì – pen-so die sie – Ik denk van wel</div>
<div class="word">Penso di no – pen-so die no – Ik denk van niet</div>

<h3>Voorbeeldgesprek</h3>
<div class="word">
<b>A: Ciao! Come stai?</b>
<div class="translation">Hoi! Hoe gaat het?</div>
</div>
<div class="word">
<b>B: Sto bene, grazie. E tu?</b>
<div class="translation">Het gaat goed, bedankt. En met jou?</div>
</div>
<div class="word">
<b>A: Bene! Dove abiti?</b>
<div class="translation">Goed! Waar woon je?</div>
</div>
<div class="word">
<b>B: Abito in Olanda. E tu?</b>
<div class="translation">Ik woon in Nederland. En jij?</div>
</div>
<div class="word">
<b>A: Abito in Italia.</b>
<div class="translation">Ik woon in Italië.</div>
</div>
`,
questions: [
["Wat betekent come stai?",["Waar woon je?","Hoe gaat het?","Wat doe je?","Waar kom je vandaan?"],1,"Come stai betekent hoe gaat het?"],
["Hoe zeg je 'Het gaat goed'?",["Sto bene","Così così","Non lo so","E tu"],0,"Sto bene betekent het gaat goed."],
["Wat betekent dove abiti?",["Waar woon je?","Waar werk je?","Wat doe je?","Hoe heet je?"],0,"Dove abiti betekent waar woon je?"],
["Wat betekent davvero?",["Misschien","Echt waar?","Waarom?","Bedankt"],1,"Davvero betekent echt waar?"],
["Hoe zeg je 'Ik weet het niet'?",["Penso di sì","Sono d'accordo","Non lo so","Sto bene"],2,"Non lo so betekent ik weet het niet."],
["Wat betekent perché?",["Wanneer?","Waarom?","Waar?","Wie?"],1,"Perché betekent waarom."],
["Wat betekent sono d'accordo?",["Ik weet het niet","Ik ben het ermee eens","Ik denk van niet","Het gaat goed"],1,"Sono d'accordo betekent ik ben het ermee eens."],
["Hoe zeg je 'En jij?'",["E tu?","E lui?","Perché?","Davvero?"],0,"E tu betekent en jij?"],
["Wat betekent penso di sì?",["Ik denk van niet","Ik denk van wel","Ik weet het niet","Ik ben het eens"],1,"Penso di sì betekent ik denk van wel."],
["Wat betekent abito in Olanda?",["Ik werk in Nederland","Ik woon in Nederland","Ik kom uit Nederland","Ik reis naar Nederland"],1,"Abito in Olanda betekent ik woon in Nederland."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoe gaat het?",answer:"Come stai?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Non lo so.",answer:"Ik weet het niet."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik woon in Nederland.",answer:"Abito in Olanda."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Sono d'accordo.",answer:"Ik ben het ermee eens."}
]
}
);
