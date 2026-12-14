// Les 17
window.lessons.push(
{
id: "it-017",
category: "basic",
order: 14,
title: "Kunnen, willen en moeten",
topic: "Potere, volere en dovere",
content: `
<h3>Potere – kunnen of mogen</h3>
<div class="word">io posso – ie-o pos-so – ik kan</div>
<div class="word">tu puoi – toe pwoj – jij kunt</div>
<div class="word">lui/lei può – loe-ie/lèj pwo – hij/zij kan</div>
<div class="word">noi possiamo – noj pos-sjaa-mo – wij kunnen</div>
<div class="word">voi potete – voj po-tè-te – jullie kunnen</div>
<div class="word">loro possono – lo-ro pos-so-no – zij kunnen</div>

<h3>Volere – willen</h3>
<div class="word">io voglio – ie-o vol-jo – ik wil</div>
<div class="word">tu vuoi – toe vwoj – jij wilt</div>
<div class="word">lui/lei vuole – loe-ie/lèj vwo-le – hij/zij wil</div>
<div class="word">noi vogliamo – noj vol-jaa-mo – wij willen</div>

<h3>Dovere – moeten</h3>
<div class="word">io devo – ie-o dè-vo – ik moet</div>
<div class="word">tu devi – toe dè-vie – jij moet</div>
<div class="word">lui/lei deve – loe-ie/lèj dè-ve – hij/zij moet</div>
<div class="word">noi dobbiamo – noj dob-bjaa-mo – wij moeten</div>

<h3>Voorbeelden</h3>
<div class="word">
<b>Posso entrare?</b>
<div class="ipa">pos-so en-traa-re</div>
<div class="translation">Mag ik binnenkomen?</div>
</div>
<div class="word">
<b>Voglio imparare l'italiano.</b>
<div class="ipa">vol-jo im-pa-raa-re lie-ta-ljaa-no</div>
<div class="translation">Ik wil Italiaans leren.</div>
</div>
<div class="word">
<b>Devo lavorare domani.</b>
<div class="ipa">dè-vo la-vo-raa-re do-maa-nie</div>
<div class="translation">Ik moet morgen werken.</div>
</div>

<p>Deze werkwoorden worden gevolgd door een ander werkwoord in de infinitief, bijvoorbeeld: posso mangiare (ik kan eten).</p>
`,
questions: [
["Wat betekent potere?",["Willen","Moeten","Kunnen of mogen","Gaan"],2,"Potere betekent kunnen of mogen."],
["Hoe zeg je 'ik wil'?",["Io posso","Io voglio","Io devo","Io vado"],1,"Io voglio betekent ik wil."],
["Wat betekent devo?",["Ik kan","Ik wil","Ik moet","Ik ga"],2,"Devo betekent ik moet."],
["Hoe zeg je 'jij kunt'?",["Tu vuoi","Tu puoi","Tu devi","Tu vai"],1,"Tu puoi betekent jij kunt."],
["Wat betekent vogliamo?",["Wij kunnen","Wij willen","Wij moeten","Wij gaan"],1,"Vogliamo betekent wij willen."],
["Hoe zeg je 'wij moeten'?",["Noi possiamo","Noi vogliamo","Noi dobbiamo","Noi andiamo"],2,"Noi dobbiamo betekent wij moeten."],
["Wat betekent posso entrare?",["Mag ik binnenkomen?","Ik wil weggaan.","Ik moet werken.","Ik kan niet eten."],0,"Posso entrare betekent mag ik binnenkomen?"],
["Wat betekent vuoi?",["Jij kunt","Jij wilt","Jij moet","Jij gaat"],1,"Vuoi betekent jij wilt."],
["Wat betekent devo lavorare?",["Ik wil werken","Ik kan werken","Ik moet werken","Ik werk niet"],2,"Devo lavorare betekent ik moet werken."],
["Hoe zeg je 'ik kan'?",["Io voglio","Io devo","Io posso","Io sono"],2,"Io posso betekent ik kan."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik wil Italiaans leren.",answer:"Voglio imparare l'italiano."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Devo lavorare domani.",answer:"Ik moet morgen werken."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Mag ik binnenkomen?",answer:"Posso entrare?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Noi dobbiamo lavorare.",answer:"Wij moeten werken."}
]
}
);
