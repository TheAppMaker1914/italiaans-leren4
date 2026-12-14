// Les 13
window.lessons.push(
{
id: "it-013",
category: "leisure",
order: 1,
title: "Familie en mensen beschrijven",
topic: "Familieleden en uiterlijk",
content: `
<h3>Familieleden</h3>
<div class="word">la famiglia – la fa-miel-ja – de familie</div>
<div class="word">la madre – la maa-dre – de moeder</div>
<div class="word">il padre – il paa-dre – de vader</div>
<div class="word">il fratello – il fra-tel-lo – de broer</div>
<div class="word">la sorella – la so-rel-la – de zus</div>
<div class="word">il figlio – il fiel-jo – de zoon</div>
<div class="word">la figlia – la fiel-ja – de dochter</div>
<div class="word">il marito – il ma-rie-to – de echtgenoot</div>
<div class="word">la moglie – la mol-je – de echtgenote</div>

<h3>Mensen beschrijven</h3>
<div class="word">alto – al-to – lang</div>
<div class="word">basso – bas-so – klein (van lengte)</div>
<div class="word">giovane – djo-vaa-ne – jong</div>
<div class="word">vecchio – vek-kjo – oud</div>
<div class="word">simpatico – sim-paa-tie-ko – aardig</div>
<div class="word">gentile – djen-tie-le – vriendelijk</div>
<div class="word">bello – bel-lo – mooi</div>
<div class="word">intelligente – in-tel-lie-djen-te – intelligent</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Mia sorella è giovane.</b>
<div class="ipa">mie-a so-rel-la è djo-vaa-ne</div>
<div class="translation">Mijn zus is jong.</div>
</div>
<div class="word">
<b>Mio padre è alto.</b>
<div class="ipa">mie-o paa-dre è al-to</div>
<div class="translation">Mijn vader is lang.</div>
</div>
<div class="word">
<b>La mia famiglia è simpatica.</b>
<div class="ipa">la mie-a fa-miel-ja è sim-paa-tie-ka</div>
<div class="translation">Mijn familie is aardig.</div>
</div>
`,
questions: [
["Wat betekent la madre?",["De vader","De moeder","De zus","De dochter"],1,"La madre betekent de moeder."],
["Hoe zeg je broer?",["Il fratello","La sorella","Il figlio","Il padre"],0,"Il fratello betekent de broer."],
["Wat betekent giovane?",["Oud","Lang","Jong","Aardig"],2,"Giovane betekent jong."],
["Wat betekent alto?",["Klein","Lang","Mooi","Vriendelijk"],1,"Alto betekent lang."],
["Hoe zeg je familie?",["La famiglia","La figlia","La madre","La moglie"],0,"La famiglia betekent de familie."],
["Wat betekent simpatico?",["Intelligent","Aardig","Oud","Klein"],1,"Simpatico betekent aardig."],
["Wat betekent la sorella?",["De broer","De moeder","De zus","De dochter"],2,"La sorella betekent de zus."],
["Hoe zeg je vader?",["Il figlio","Il marito","Il padre","Il fratello"],2,"Il padre betekent de vader."],
["Wat betekent bello?",["Mooi","Jong","Lang","Vriendelijk"],0,"Bello betekent mooi."],
["Wat betekent mia sorella è giovane?",["Mijn zus is jong","Mijn moeder is oud","Mijn zus is lang","Mijn vader is jong"],0,"Mia sorella è giovane betekent mijn zus is jong."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Mijn zus is jong.",answer:"Mia sorella è giovane."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Mio padre è alto.",answer:"Mijn vader is lang."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: De familie.",answer:"La famiglia."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: La mia famiglia è simpatica.",answer:"Mijn familie is aardig."}
]
}
);
