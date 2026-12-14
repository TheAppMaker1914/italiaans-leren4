// Les 05
window.lessons.push(
{
id: "it-005",
category: "basic",
order: 5,
title: "Lidwoorden",
topic: "IL, LA, UN en UNA",
content: `
<h3>Bepaalde lidwoorden</h3>
<p>Italiaans kent mannelijke en vrouwelijke woorden. Het lidwoord past zich daaraan aan.</p>

<div class="word">il libro – il lie-bro – het boek</div>
<div class="word">la casa – la kaa-za – het huis</div>
<div class="word">lo studente – loe stoe-den-te – de student</div>
<div class="word">l'amico – la-mie-ko – de vriend</div>
<div class="word">l'amica – la-mie-ka – de vriendin</div>

<h3>Onbepaalde lidwoorden</h3>
<div class="word">un libro – oen lie-bro – een boek</div>
<div class="word">una casa – oe-na kaa-za – een huis</div>
<div class="word">uno studente – oe-no stoe-den-te – een student</div>
<div class="word">un'amica – oe-na-mie-ka – een vriendin</div>

<h3>Belangrijke regels</h3>
<ul>
<li><b>Il</b> gebruik je bij veel mannelijke woorden.</li>
<li><b>La</b> gebruik je bij vrouwelijke woorden.</li>
<li><b>Lo</b> gebruik je onder andere bij mannelijke woorden die beginnen met s + medeklinker.</li>
<li><b>Un</b> gebruik je bij veel mannelijke woorden.</li>
<li><b>Una</b> gebruik je bij vrouwelijke woorden.</li>
<li><b>Uno</b> gebruik je onder andere bij woorden die beginnen met s + medeklinker.</li>
</ul>

<p>Let op: het Nederlandse 'het' of 'de' vertaalt niet altijd op dezelfde manier naar het Italiaans. Leer daarom zelfstandige naamwoorden bij voorkeur samen met hun lidwoord.</p>
`,
questions: [
["Wat betekent il libro?",["Het huis","Het boek","De tafel","De auto"],1,"Il libro betekent het boek."],
["Welk lidwoord hoort bij casa?",["il","lo","la","un"],2,"Casa is vrouwelijk: la casa."],
["Wat betekent un libro?",["Een boek","Het boek","Een huis","De vriend"],0,"Un libro betekent een boek."],
["Welk lidwoord gebruik je bij studente?",["uno","una","la","un'"],0,"Uno studente is correct."],
["Wat betekent l'amica?",["De vriend","De vriendin","Het boek","De student"],1,"L'amica betekent de vriendin."],
["Wat is het onbepaalde lidwoord bij casa?",["un","uno","una","il"],2,"Una casa betekent een huis."],
["Wat betekent lo studente?",["De student","De leraar","Het huis","De vriend"],0,"Lo studente betekent de student."],
["Wat betekent un'amica?",["Een vriend","Een vriendin","Een boek","Een student"],1,"Un'amica betekent een vriendin."],
["Welk lidwoord hoort bij libro?",["la","lo","il","una"],2,"Il libro is correct."],
["Wat betekent una casa?",["Het huis","Een huis","De auto","Een boek"],1,"Una casa betekent een huis."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Het boek.",answer:"Il libro."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Una casa.",answer:"Een huis."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Een vriendin.",answer:"Un'amica."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Lo studente.",answer:"De student."}
]
}
);
