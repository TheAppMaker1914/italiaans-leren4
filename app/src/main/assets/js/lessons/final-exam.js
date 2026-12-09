// Eindtoets
window.lessons.push(
{
title: "Eindtoets – Italiaans beginner",
topic: "Test wat je hebt geleerd",
content: `
<h3>Gefeliciteerd, je bent bij de eindtoets!</h3>
<p>Je hebt de 25 lessen doorlopen. In deze laatste les testen we wat je hebt geleerd.</p>

<h3>Wat wordt getest?</h3>
<ul>
<li>Getallen, dagen en maanden</li>
<li>Jezelf voorstellen en werkwoorden</li>
<li>Lidwoorden en meervoud</li>
<li>Vragen stellen en ontkennen</li>
<li>Familie, eten en dagelijkse routines</li>
<li>Winkelen, reizen en de weg vragen</li>
<li>Verleden tijd en toekomst</li>
<li>Vergelijkingen en gesprekken voeren</li>
</ul>

<h3>Tips voor de eindtoets</h3>
<p>Lees iedere vraag rustig. Let op de betekenis van de hele zin en niet alleen op losse woorden.</p>
<p>Je moet minimaal 80% van de vragen goed beantwoorden om de eindtoets te halen.</p>
<p>Veel succes! Buona fortuna!</p>
`,
questions: [
["Wat betekent buongiorno?",["Goedenavond","Goedemorgen","Tot ziens","Bedankt"],1,"Buongiorno betekent goedemorgen."],
["Hoe zeg je 'Ik ben Nederlands'?",["Ho olandese","Sono olandese","Vado olandese","Mi olandese"],1,"Sono olandese betekent ik ben Nederlands."],
["Wat betekent quanto costa?",["Hoe laat is het?","Waar woon je?","Hoeveel kost het?","Wat wil je?"],2,"Quanto costa betekent hoeveel kost het?"],
["Wat is de juiste vorm van 'ik heb'?",["Io sono","Io ho","Io vado","Io faccio"],1,"Io ho betekent ik heb."],
["Wat betekent la famiglia?",["De vriend","De familie","De dochter","De moeder"],1,"La famiglia betekent de familie."],
["Hoe zeg je 'Ik heb gegeten'?",["Sono mangiato","Ho mangiato","Mangio","Voglio mangiare"],1,"Ho mangiato betekent ik heb gegeten."],
["Wat betekent domani?",["Gisteren","Vandaag","Morgen","Volgende maand"],2,"Domani betekent morgen."],
["Hoe zeg je 'naar rechts'?",["A sinistra","A destra","Dritto","Dietro"],1,"A destra betekent naar rechts."],
["Wat betekent vorrei?",["Ik zou graag willen","Ik moet","Ik kan","Ik ben"],0,"Vorrei betekent ik zou graag willen."],
["Wat betekent non capisco?",["Ik begrijp het niet","Ik heb het begrepen","Ik weet het","Ik wil het leren"],0,"Non capisco betekent ik begrijp het niet."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik zou graag een pizza willen.",answer:"Vorrei una pizza."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Sono andato a Roma.",answer:"Ik ben naar Rome gegaan."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Waar is het station?",answer:"Dov'è la stazione?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Domani vado al lavoro.",answer:"Morgen ga ik naar mijn werk."}
]
}
);
