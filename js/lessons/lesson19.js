// Les 19
window.lessons.push(
{
id: "it-019",
category: "holiday",
order: 3,
title: "Reizen, hotels en vervoer",
topic: "Op reis in Italië",
content: `
<h3>Vervoer</h3>
<div class="word">il treno – il tree-no – de trein</div>
<div class="word">l'autobus – laa-oe-to-boes – de bus</div>
<div class="word">la macchina – la mak-kie-na – de auto</div>
<div class="word">la bicicletta – la bie-tsjie-klet-ta – de fiets</div>
<div class="word">l'aereo – la-e-re-o – het vliegtuig</div>
<div class="word">il biglietto – il bil-jet-to – het kaartje</div>
<div class="word">la fermata – la fer-maa-ta – de halte</div>
<div class="word">la partenza – la par-ten-tsa – het vertrek</div>
<div class="word">l'arrivo – lar-rie-vo – de aankomst</div>

<h3>In het hotel</h3>
<div class="word">l'albergo – lal-ber-go – het hotel</div>
<div class="word">la camera – la kaa-me-ra – de kamer</div>
<div class="word">la prenotazione – la pre-no-ta-tsjo-ne – de reservering</div>
<div class="word">la chiave – la kjaa-ve – de sleutel</div>
<div class="word">il bagno – il ban-jo – de badkamer</div>
<div class="word">la colazione – la ko-la-tsjo-ne – het ontbijt</div>

<h3>Handige zinnen</h3>
<div class="word">
<b>Ho una prenotazione.</b>
<div class="ipa">oo oe-na pre-no-ta-tsjo-ne</div>
<div class="translation">Ik heb een reservering.</div>
</div>
<div class="word">
<b>A che ora parte il treno?</b>
<div class="ipa">aa kee o-ra par-te il tree-no</div>
<div class="translation">Hoe laat vertrekt de trein?</div>
</div>
<div class="word">
<b>Vorrei una camera per due notti.</b>
<div class="ipa">vor-rèj oe-na kaa-me-ra per doe-e not-tie</div>
<div class="translation">Ik wil graag een kamer voor twee nachten.</div>
</div>
`,
questions: [
["Wat betekent il treno?",["De bus","De trein","Het vliegtuig","De auto"],1,"Il treno betekent de trein."],
["Hoe zeg je 'het hotel'?",["L'albergo","La camera","La fermata","Il bagno"],0,"L'albergo betekent het hotel."],
["Wat betekent il biglietto?",["De sleutel","Het kaartje","De kamer","De reservering"],1,"Il biglietto betekent het kaartje."],
["Wat betekent la camera?",["De badkamer","De kamer","Het ontbijt","De halte"],1,"La camera betekent de kamer."],
["Hoe zeg je 'Ik heb een reservering'?",["Ho una prenotazione","Voglio una camera","Sono in albergo","Ho un biglietto"],0,"Ho una prenotazione betekent ik heb een reservering."],
["Wat betekent la partenza?",["Aankomst","Vertrek","Reservering","Ontbijt"],1,"La partenza betekent vertrek."],
["Wat betekent la chiave?",["De sleutel","De kamer","Het kaartje","De badkamer"],0,"La chiave betekent de sleutel."],
["Hoe zeg je 'het vliegtuig'?",["Il treno","L'autobus","L'aereo","La macchina"],2,"L'aereo betekent het vliegtuig."],
["Wat betekent la colazione?",["Het avondeten","De lunch","Het ontbijt","De rekening"],2,"La colazione betekent het ontbijt."],
["Wat betekent a che ora parte il treno?",["Waar gaat de trein heen?","Hoe laat vertrekt de trein?","Hoe duur is de trein?","Waar is het station?"],1,"A che ora parte il treno betekent hoe laat vertrekt de trein?"]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heb een reservering.",answer:"Ho una prenotazione."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Vorrei una camera per due notti.",answer:"Ik wil graag een kamer voor twee nachten."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Hoe laat vertrekt de trein?",answer:"A che ora parte il treno?"},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Ho un biglietto.",answer:"Ik heb een kaartje."}
]
}
);
