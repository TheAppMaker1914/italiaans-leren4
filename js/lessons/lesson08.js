// Les 08
window.lessons.push(
{
id: "it-008",
category: "basic",
order: 8,
title: "Vragen en ontkenningen",
topic: "Vragen stellen",
content: `
<h3>Vraagwoorden</h3>
<div class="word">chi – kie – wie</div>
<div class="word">che cosa – kee ko-za – wat</div>
<div class="word">dove – do-ve – waar</div>
<div class="word">quando – kwan-do – wanneer</div>
<div class="word">perché – per-kee – waarom</div>
<div class="word">come – ko-me – hoe</div>
<div class="word">quanto – kwan-to – hoeveel</div>

<h3>Vragen stellen</h3>
<div class="word">
<b>Come stai?</b>
<div class="ipa">ko-me stai</div>
<div class="translation">Hoe gaat het?</div>
</div>
<div class="word">
<b>Dove abiti?</b>
<div class="ipa">do-ve aa-bie-tie</div>
<div class="translation">Waar woon je?</div>
</div>
<div class="word">
<b>Che cosa fai?</b>
<div class="ipa">kee ko-za fai</div>
<div class="translation">Wat doe je?</div>
</div>

<h3>Ontkennen met NON</h3>
<p>Om een zin ontkennend te maken, zet je non voor het werkwoord.</p>
<div class="word">
<b>Non parlo italiano.</b>
<div class="ipa">non par-lo ie-ta-lja-no</div>
<div class="translation">Ik spreek geen Italiaans.</div>
</div>
<div class="word">
<b>Non ho fame.</b>
<div class="ipa">non oo faa-me</div>
<div class="translation">Ik heb geen honger.</div>
</div>

<h3>Voorbeeldvragen</h3>
<div class="word">
<b>Quanto costa?</b>
<div class="ipa">kwan-to kos-ta</div>
<div class="translation">Hoeveel kost het?</div>
</div>
<div class="word">
<b>Perché sei qui?</b>
<div class="ipa">per-kee sèj kwie</div>
<div class="translation">Waarom ben je hier?</div>
</div>
`,
questions: [
["Wat betekent dove?",["Wie","Waar","Wanneer","Hoe"],1,"Dove betekent waar."],
["Wat betekent perché?",["Waarom","Hoeveel","Waar","Wat"],0,"Perché betekent waarom."],
["Hoe zeg je 'hoe gaat het?'",["Dove sei?","Come stai?","Quanto costa?","Chi sei?"],1,"Come stai? betekent hoe gaat het?."],
["Wat betekent non?",["Wel","Niet of geen","Waarom","Wanneer"],1,"Non maakt een zin ontkennend."],
["Wat betekent quanto?",["Wie","Waar","Hoeveel","Wat"],2,"Quanto betekent hoeveel."],
["Hoe zeg je 'waar woon je?'",["Dove abiti?","Come stai?","Chi sei?","Che cosa fai?"],0,"Dove abiti? betekent waar woon je?."],
["Wat betekent chi?",["Wie","Wat","Waar","Hoe"],0,"Chi betekent wie."],
["Wat betekent non ho fame?",["Ik heb honger","Ik heb geen honger","Ik ben moe","Ik heb dorst"],1,"Non ho fame betekent ik heb geen honger."],
["Wat betekent quando?",["Waarom","Wanneer","Hoeveel","Wie"],1,"Quando betekent wanneer."],
["Wat betekent quanto costa?",["Waar is het?","Hoe gaat het?","Hoeveel kost het?","Wie ben jij?"],2,"Quanto costa? betekent hoeveel kost het?."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoe gaat het?",answer:"Come stai?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Dove abiti?",answer:"Waar woon je?"},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heb geen honger.",answer:"Non ho fame."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Quanto costa?",answer:"Hoeveel kost het?"}
]
}
);
