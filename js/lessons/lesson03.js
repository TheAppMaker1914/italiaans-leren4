// Les 03
window.lessons.push(
{
id: "it-003",
category: "basic",
order: 3,
title: "Het werkwoord AVERE",
topic: "Hebben",
content: `
<h3>Het werkwoord avere</h3>
<p>Avere betekent hebben. Het wordt ook gebruikt om je leeftijd te zeggen.</p>

<div class="word">io ho – ie-o oo – ik heb</div>
<div class="word">tu hai – toe ai – jij hebt</div>
<div class="word">lui ha – loe-ie aa – hij heeft</div>
<div class="word">lei ha – lèj aa – zij heeft</div>
<div class="word">noi abbiamo – noj ab-bja-mo – wij hebben</div>
<div class="word">voi avete – voj a-vee-te – jullie hebben</div>
<div class="word">loro hanno – lo-ro an-no – zij hebben</div>

<h3>Leeftijd</h3>
<p>In het Italiaans zeg je letterlijk dat je een bepaald aantal jaren hebt.</p>

<div class="word">
<b>Ho venti anni.</b>
<div class="ipa">oo ven-tie an-nie</div>
<div class="translation">Ik ben twintig jaar oud.</div>
</div>

<div class="word">
<b>Quanti anni hai?</b>
<div class="ipa">kwan-tie an-nie ai</div>
<div class="translation">Hoe oud ben je?</div>
</div>

<h3>Handige voorbeelden</h3>
<div class="word">Ho fame – oo faa-me – Ik heb honger.</div>
<div class="word">Ho sete – oo see-te – Ik heb dorst.</div>
<div class="word">Ho una macchina – oo oe-na mak-kie-na – Ik heb een auto.</div>
<div class="word">Hai tempo? – ai tem-po – Heb je tijd?</div>
`,
questions: [
["Wat betekent avere?",["Zijn","Hebben","Gaan","Doen"],1,"Avere betekent hebben."],
["Wat betekent io ho?",["Ik ben","Ik heb","Ik wil","Ik ga"],1,"Io ho betekent ik heb."],
["Hoe zeg je 'jij hebt'?",["tu sei","tu hai","io ho","lui ha"],1,"Tu hai betekent jij hebt."],
["Wat betekent ho fame?",["Ik heb dorst","Ik heb honger","Ik ben moe","Ik ben blij"],1,"Ho fame betekent ik heb honger."],
["Hoe vraag je hoe oud iemand is?",["Come stai?","Quanti anni hai?","Dove sei?","Chi sei?"],1,"Quanti anni hai? betekent hoe oud ben je?"],
["Wat betekent noi abbiamo?",["Wij zijn","Wij hebben","Jullie hebben","Zij hebben"],1,"Noi abbiamo betekent wij hebben."],
["Wat betekent ho sete?",["Ik heb honger","Ik heb dorst","Ik heb tijd","Ik heb geld"],1,"Ho sete betekent ik heb dorst."],
["Hoe zeg je 'jullie hebben'?",["voi avete","loro hanno","noi abbiamo","tu hai"],0,"Voi avete betekent jullie hebben."],
["Wat betekent macchina?",["Huis","Auto","Fiets","Tafel"],1,"Macchina betekent auto."],
["Wat betekent tempo?",["Tijd","Weer","Werk","Water"],0,"Tempo betekent tijd."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heb honger.",answer:"Ho fame."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Ho sete.",answer:"Ik heb dorst."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ben twintig jaar oud.",answer:"Ho venti anni."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Tu hai.",answer:"Jij hebt."}
]
}
);
