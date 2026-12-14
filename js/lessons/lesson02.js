// Les 02
window.lessons.push(
{
id: "it-002",
category: "basic",
order: 2,
title: "Jezelf voorstellen",
topic: "Het werkwoord ESSERE",
content: `
<h3>Jezelf voorstellen</h3>
<p>Een van de belangrijkste Italiaanse werkwoorden is essere. Dit betekent zijn.</p>

<div class="word">io sono – ie-o so-no – ik ben</div>
<div class="word">tu sei – toe sèj – jij bent</div>
<div class="word">lui è – loe-ie è – hij is</div>
<div class="word">lei è – lèj è – zij is</div>
<div class="word">noi siamo – noj sjà-mo – wij zijn</div>
<div class="word">voi siete – voj sjè-te – jullie zijn</div>
<div class="word">loro sono – lo-ro so-no – zij zijn</div>

<h3>Handige woorden</h3>
<div class="word">ciao – tsjau – hoi of dag</div>
<div class="word">buongiorno – bwoon-djor-no – goedemorgen</div>
<div class="word">buonasera – bwo-na-sè-ra – goedenavond</div>
<div class="word">arrivederci – ar-rie-ve-der-tsjie – tot ziens</div>
<div class="word">piacere – pja-tsjee-re – aangenaam</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Mi chiamo Marco.</b>
<div class="ipa">mie kjà-mo mar-ko</div>
<div class="translation">Ik heet Marco.</div>
</div>
<div class="word">
<b>Sono olandese.</b>
<div class="ipa">so-no o-lan-dee-ze</div>
<div class="translation">Ik ben Nederlands.</div>
</div>
<div class="word">
<b>Piacere di conoscerti.</b>
<div class="ipa">pja-tsjee-re die ko-no-sjer-tie</div>
<div class="translation">Leuk je te ontmoeten.</div>
</div>

<p>Let op: in het Italiaans wordt het onderwerp vaak weggelaten. Sono Marco betekent dus ook: Ik ben Marco.</p>
`,
questions: [
["Wat betekent sono?",["Ik ben","Jij bent","Hij is","Wij zijn"],0,"Sono betekent ik ben of zij zijn."],
["Wat betekent ciao?",["Dank je","Hoi of dag","Alsjeblieft","Tot morgen"],1,"Ciao is een informele begroeting."],
["Hoe zeg je 'jij bent'?",["io sono","tu sei","lei è","noi siamo"],1,"Tu sei betekent jij bent."],
["Wat betekent buongiorno?",["Goedenavond","Goedemorgen","Tot ziens","Aangenaam"],1,"Buongiorno betekent goedemorgen."],
["Hoe zeg je 'wij zijn'?",["voi siete","loro sono","noi siamo","tu sei"],2,"Noi siamo betekent wij zijn."],
["Wat betekent mi chiamo?",["Ik woon","Ik heet","Ik ben","Ik kom"],1,"Mi chiamo betekent ik heet."],
["Wat betekent piacere?",["Sorry","Dank je","Aangenaam","Dag"],2,"Piacere gebruik je bij een kennismaking."],
["Hoe zeg je 'hij is'?",["lui è","lei è","tu sei","io sono"],0,"Lui è betekent hij is."],
["Wat betekent arrivederci?",["Hallo","Tot ziens","Goedemorgen","Welkom"],1,"Arrivederci betekent tot ziens."],
["Hoe zeg je 'Ik ben Nederlands'?",["Sono italiano","Sono olandese","Mi chiamo","Tu sei olandese"],1,"Sono olandese betekent ik ben Nederlands."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heet Marco.",answer:"Mi chiamo Marco."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Sono olandese.",answer:"Ik ben Nederlands."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Goedemorgen.",answer:"Buongiorno."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Arrivederci.",answer:"Tot ziens."}
]
}
);
