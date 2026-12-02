# Italiaanse leerapp – opgesplitste versie

## Uploaden naar GitHub

1. Open de repository van je Italiaanse leerapp.
2. Upload de mapinhoud van deze ZIP naar de hoofdmap van de repository.
3. Behoud de mappen `css` en `js` en de mapstructuur daarbinnen.
4. Vervang het bestaande `index.html` door deze nieuwe `index.html`.
5. Wacht tot GitHub Pages de website opnieuw heeft gepubliceerd en open je site.

## Bestandsindeling

- `index.html` – pagina-opbouw en inhoud van de schermen.
- `css/style.css` – alle vormgeving.
- `js/app.js` – navigatie, quiz, voortgang, herhalingslessen en feedback.
- `js/lessons/lessons.js` – start de centrale lessenlijst.
- `js/lessons/lesson01.js` t/m `lesson25.js` – de 25 gewone lessen.
- `js/lessons/final-exam.js` – de eindtoets.

## Een les toevoegen

Maak een nieuw bestand in `js/lessons/`, bijvoorbeeld `lesson26.js`, met dezelfde structuur als een bestaand lesbestand. Voeg daarna in `index.html` een scriptregel voor dat bestand toe, vóór `final-exam.js` en vóór `app.js`.

Let op: de herhalingslessen en tussentoetsen worden nog steeds automatisch door `app.js` samengesteld uit de gewone lessen. De eindtoets blijft als laatste lesbestand geladen.
