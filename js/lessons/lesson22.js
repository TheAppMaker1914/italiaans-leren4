// Les 22
window.lessons.push(
{
id: "it-022",
category: "basic",
order: 17,
title: "De verleden tijd – Passato prossimo",
topic: "Vertellen wat je hebt gedaan",
content: `
<h3>Wat is de passato prossimo?</h3>
<p>Met de passato prossimo vertel je over iets dat in het verleden is gebeurd. In het Nederlands lijkt dit vaak op 'ik heb gegeten' of 'ik ben gegaan'.</p>

<h3>De basis</h3>
<p>Je gebruikt meestal een vorm van <b>avere</b> of <b>essere</b>, gevolgd door het voltooid deelwoord.</p>

<div class="word">ho mangiato – oo man-dja-to – ik heb gegeten</div>
<div class="word">hai bevuto – ai be-voe-to – jij hebt gedronken</div>
<div class="word">ha lavorato – aa la-vo-raa-to – hij/zij heeft gewerkt</div>
<div class="word">abbiamo parlato – ab-bjaa-mo par-laa-to – wij hebben gesproken</div>

<h3>Voltooide deelwoorden</h3>
<p>Veel regelmatige werkwoorden volgen een herkenbaar patroon:</p>
<div class="word">-are wordt -ato: parlare → parlato</div>
<div class="word">-ere wordt -uto: credere → creduto</div>
<div class="word">-ire wordt -ito: dormire → dormito</div>

<h3>Met essere</h3>
<p>Bij verschillende werkwoorden die beweging of verandering aangeven, gebruik je essere. Het voltooid deelwoord past zich dan aan het onderwerp aan.</p>
<div class="word">sono andato – so-no an-daa-to – ik ben gegaan (man)</div>
<div class="word">sono andata – so-no an-daa-ta – ik ben gegaan (vrouw)</div>
<div class="word">siamo arrivati – sjaa-mo ar-rie-vaa-tie – wij zijn aangekomen</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Ieri ho mangiato una pizza.</b>
<div class="ipa">jè-rie oo man-dja-to oe-na piet-sa</div>
<div class="translation">Gisteren heb ik een pizza gegeten.</div>
</div>
<div class="word">
<b>Sono andato a Roma.</b>
<div class="ipa">so-no an-daa-to aa ro-ma</div>
<div class="translation">Ik ben naar Rome gegaan.</div>
</div>
`,
questions: [
["Wat betekent ho mangiato?",["Ik eet","Ik heb gegeten","Ik ga eten","Ik wil eten"],1,"Ho mangiato betekent ik heb gegeten."],
["Welke hulpwerkwoorden gebruik je meestal?",["Essere of avere","Andare of fare","Volere of potere","Alleen essere"],0,"De passato prossimo gebruikt meestal avere of essere."],
["Hoe wordt parlare in de passato prossimo?",["parlato","parluto","parlito","parlare"],0,"Parlare wordt parlato."],
["Wat betekent sono andato?",["Ik ga","Ik ben gegaan","Ik heb gegeten","Ik ben thuis"],1,"Sono andato betekent ik ben gegaan (mannelijke vorm)."],
["Welk hulpwerkwoord staat in ho bevuto?",["Essere","Avere","Andare","Fare"],1,"Ho is een vorm van avere."],
["Hoe wordt dormire als voltooid deelwoord?",["dormato","dormuto","dormito","dormire"],2,"Dormire wordt dormito."],
["Wat betekent ieri?",["Morgen","Vandaag","Gisteren","Vanavond"],2,"Ieri betekent gisteren."],
["Welke vorm gebruik je voor een vrouw die is gegaan?",["Sono andato","Sono andata","Ho andato","È andato"],1,"Sono andata is de vrouwelijke vorm."],
["Wat betekent abbiamo parlato?",["Wij praten","Wij hebben gesproken","Wij gaan praten","Wij willen praten"],1,"Abbiamo parlato betekent wij hebben gesproken."],
["Wat betekent ha lavorato?",["Hij/zij werkt","Hij/zij heeft gewerkt","Hij/zij gaat werken","Hij/zij wil werken"],1,"Ha lavorato betekent hij/zij heeft gewerkt."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heb gegeten.",answer:"Ho mangiato."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Ieri ho mangiato una pizza.",answer:"Gisteren heb ik een pizza gegeten."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ben naar Rome gegaan (man).",answer:"Sono andato a Roma."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Abbiamo parlato.",answer:"Wij hebben gesproken."}
]
}
);
