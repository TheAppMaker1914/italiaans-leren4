// Les 24
window.lessons.push(
{
id: "it-024",
category: "basic",
order: 19,
title: "Vergelijken in het Italiaans",
topic: "Groter, kleiner, beter en slechter",
content: `
<h3>Vergelijkingen maken</h3>
<p>In het Italiaans gebruik je vaak <b>più ... di</b> voor 'meer ... dan' en <b>meno ... di</b> voor 'minder ... dan'.</p>

<div class="word">più grande – pjoe gran-de – groter</div>
<div class="word">più piccolo – pjoe pik-ko-lo – kleiner</div>
<div class="word">più veloce – pjoe ve-lo-tsje – sneller</div>
<div class="word">più lento – pjoe len-to – langzamer</div>
<div class="word">più caro – pjoe kaa-ro – duurder</div>
<div class="word">meno caro – mè-no kaa-ro – goedkoper</div>
<div class="word">più bello – pjoe bel-lo – mooier</div>

<h3>Goed en slecht vergelijken</h3>
<div class="word">migliore – mil-jo-re – beter</div>
<div class="word">peggiore – ped-djo-re – slechter</div>
<div class="word">il migliore – il mil-jo-re – de beste</div>
<div class="word">il peggiore – il ped-djo-re – de slechtste</div>

<h3>Voorbeelden</h3>
<div class="word">
<b>Roma è più grande di Pisa.</b>
<div class="ipa">ro-ma è pjoe gran-de die pie-za</div>
<div class="translation">Rome is groter dan Pisa.</div>
</div>
<div class="word">
<b>Questo ristorante è meno caro.</b>
<div class="ipa">kwes-to rie-sto-ran-te è mè-no kaa-ro</div>
<div class="translation">Dit restaurant is goedkoper.</div>
</div>
<div class="word">
<b>Il treno è più veloce dell'autobus.</b>
<div class="ipa">il tree-no è pjoe ve-lo-tsje del-lau-to-boes</div>
<div class="translation">De trein is sneller dan de bus.</div>
</div>

<h3>Evenveel</h3>
<p>Wil je zeggen dat twee dingen even groot of even duur zijn? Gebruik dan <b>così ... come</b> of <b>tanto ... quanto</b>.</p>
<div class="word">
<b>Marco è alto come Luca.</b>
<div class="translation">Marco is even lang als Luca.</div>
</div>
`,
questions: [
["Wat betekent più grande?",["Kleiner","Groter","Langzamer","Goedkoper"],1,"Più grande betekent groter."],
["Wat betekent migliore?",["Slechter","Duurder","Beter","Groter"],2,"Migliore betekent beter."],
["Hoe zeg je 'goedkoper'?",["Più caro","Meno caro","Più grande","Peggiore"],1,"Meno caro betekent goedkoper."],
["Wat betekent più veloce?",["Sneller","Langzamer","Mooier","Kleiner"],0,"Più veloce betekent sneller."],
["Wat betekent peggiore?",["Beter","Slechter","Groter","Duurder"],1,"Peggiore betekent slechter."],
["Hoe zeg je 'groter dan'?",["Meno grande di","Più grande di","Più piccolo","Così grande"],1,"Più grande di betekent groter dan."],
["Wat betekent il migliore?",["De slechtste","De grootste","De beste","De duurste"],2,"Il migliore betekent de beste."],
["Wat betekent più lento?",["Sneller","Langzamer","Groter","Beter"],1,"Più lento betekent langzamer."],
["Wat betekent meno caro?",["Duurder","Goedkoper","Beter","Slechter"],1,"Meno caro betekent goedkoper."],
["Wat betekent Roma è più grande di Pisa?",["Rome is kleiner dan Pisa","Rome is groter dan Pisa","Rome is even groot als Pisa","Pisa is groter dan Rome"],1,"Roma è più grande di Pisa betekent Rome is groter dan Pisa."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Rome is groter dan Pisa.",answer:"Roma è più grande di Pisa."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Questo ristorante è meno caro.",answer:"Dit restaurant is goedkoper."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: De trein is sneller dan de bus.",answer:"Il treno è più veloce dell'autobus."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Marco è alto come Luca.",answer:"Marco is even lang als Luca."}
]
}
);
