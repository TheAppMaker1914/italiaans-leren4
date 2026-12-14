// Les 01
window.lessons.push(
{
id: "it-001",
category: "basic",
order: 1,
title: "Tellen van 1 tot 1000",
topic: "Getallen en uitspraak",
content: `
<h3>De getallen 1 tot en met 10</h3>

<div class="word"><div class="italian">uno</div><div class="ipa">oe-no</div><div class="translation">1 – één</div></div>
<div class="word"><div class="italian">due</div><div class="ipa">doe-ee</div><div class="translation">2 – twee</div></div>
<div class="word"><div class="italian">tre</div><div class="ipa">tree</div><div class="translation">3 – drie</div></div>
<div class="word"><div class="italian">quattro</div><div class="ipa">kwat-tro</div><div class="translation">4 – vier</div></div>
<div class="word"><div class="italian">cinque</div><div class="ipa">tsjien-kwe</div><div class="translation">5 – vijf</div></div>
<div class="word"><div class="italian">sei</div><div class="ipa">sèj</div><div class="translation">6 – zes</div></div>
<div class="word"><div class="italian">sette</div><div class="ipa">set-te</div><div class="translation">7 – zeven</div></div>
<div class="word"><div class="italian">otto</div><div class="ipa">ot-to</div><div class="translation">8 – acht</div></div>
<div class="word"><div class="italian">nove</div><div class="ipa">no-ve</div><div class="translation">9 – negen</div></div>
<div class="word"><div class="italian">dieci</div><div class="ipa">djè-tsjie</div><div class="translation">10 – tien</div></div>

<h3>Van 11 tot en met 20</h3>
<p>Elf tot en met zestien hebben eigen namen. Daarna herken je steeds meer vaste patronen.</p>

<div class="word">undici – oen-die-tsjie – 11</div>
<div class="word">dodici – do-die-tsjie – 12</div>
<div class="word">tredici – tree-die-tsjie – 13</div>
<div class="word">quattordici – kwat-tor-die-tsjie – 14</div>
<div class="word">quindici – kwien-die-tsjie – 15</div>
<div class="word">sedici – sè-die-tsjie – 16</div>
<div class="word">diciassette – die-tsjas-set-te – 17</div>
<div class="word">diciotto – die-tsjot-to – 18</div>
<div class="word">diciannove – die-tsjan-no-ve – 19</div>
<div class="word">venti – ven-tie – 20</div>

<h3>De tientallen</h3>
<div class="word">trenta – tren-ta – 30</div>
<div class="word">quaranta – kwa-ran-ta – 40</div>
<div class="word">cinquanta – tsjien-kwan-ta – 50</div>
<div class="word">sessanta – ses-san-ta – 60</div>
<div class="word">settanta – set-tan-ta – 70</div>
<div class="word">ottanta – ot-tan-ta – 80</div>
<div class="word">novanta – no-van-ta – 90</div>

<h3>Getallen combineren</h3>
<p>Je plakt de tientallen en eenheden aan elkaar. Bij uno en otto valt de laatste klinker van het tiental weg.</p>
<ul>
<li>21 = ventuno</li>
<li>28 = ventotto</li>
<li>35 = trentacinque</li>
<li>47 = quarantasette</li>
<li>68 = sessantotto</li>
<li>99 = novantanove</li>
</ul>

<h3>Honderdtallen en duizend</h3>
<div class="word">cento – tsjen-to – 100</div>
<div class="word">duecento – doe-ee-tsjen-to – 200</div>
<div class="word">trecento – tree-tsjen-to – 300</div>
<div class="word">quattrocento – kwat-tro-tsjen-to – 400</div>
<div class="word">cinquecento – tsjien-kwe-tsjen-to – 500</div>
<div class="word">seicento – sèj-tsjen-to – 600</div>
<div class="word">settecento – set-te-tsjen-to – 700</div>
<div class="word">ottocento – ot-to-tsjen-to – 800</div>
<div class="word">novecento – no-ve-tsjen-to – 900</div>
<div class="word">mille – mil-le – 1000</div>

<p>Voorbeelden:</p>
<ul>
<li>247 = duecentoquarantasette</li>
<li>381 = trecentottantuno</li>
<li>999 = novecentonovantanove</li>
<li>2000 = duemila</li>
</ul>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Ho ventuno anni.</b>
<div class="ipa">oo ven-toe-no an-nie</div>
<div class="translation">Ik ben 21 jaar oud.</div>
</div>
<div class="word">
<b>Ci sono cento persone.</b>
<div class="ipa">tsjie so-no tsjen-to per-so-ne</div>
<div class="translation">Er zijn honderd mensen.</div>
</div>
`,
questions: [
["Hoe zeg je 7 in het Italiaans?",["sei","sette","otto","nove"],1,"Sette betekent zeven."],
["Wat betekent venti?",["10","12","20","30"],2,"Venti betekent twintig."],
["Hoe zeg je 40?",["quaranta","cinquanta","trenta","sessanta"],0,"Quaranta is veertig."],
["Wat is 21 in het Italiaans?",["ventidue","ventuno","ventotto","trentuno"],1,"21 is ventuno."],
["Wat betekent cento?",["10","100","1000","200"],1,"Cento betekent honderd."],
["Hoe zeg je 50?",["sessanta","quaranta","cinquanta","settanta"],2,"Cinquanta betekent vijftig."],
["Wat is 18?",["diciotto","diciassette","diciannove","sedici"],0,"Diciotto betekent achttien."],
["Wat betekent mille?",["100","500","1000","10"],2,"Mille betekent duizend."],
["Hoe zeg je 28?",["ventuno","ventotto","trentotto","diciotto"],1,"28 is ventotto."],
["Wat is 300?",["duecento","trecento","quattrocento","cinquecento"],1,"Trecento betekent driehonderd."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ben eenentwintig jaar oud.",answer:"Ho ventuno anni."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Ci sono cento persone.",answer:"Er zijn honderd mensen."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Vijftig.",answer:"Cinquanta."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Duecento.",answer:"Tweehonderd."}
]
}
);
