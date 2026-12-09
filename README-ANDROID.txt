ITALIAANS LEREN – WEBSITE + ANDROID APK

Deze repository bevat zowel de GitHub Pages website (index.html, css/, js/)
als een Android-project. De Android-app gebruikt een lokale kopie van de
website in app/src/main/assets/, zodat de app ook zonder websiteverbinding
voor de lessen zelf kan openen.

APK bouwen via GitHub:
1. Upload alle bestanden en mappen uit deze map naar de hoofdmap van de
   repository italiaans-leren4. Overschrijf bestaande webbestanden wanneer
   GitHub daarom vraagt; behoud de mapstructuur.
2. Open GitHub > repository > Actions.
3. Kies links 'Bouw Android APK'.
4. Klik op 'Run workflow' en daarna nogmaals op de groene knop.
5. Wacht tot de workflow groen is.
6. Open de geslaagde run en download onder Artifacts het bestand
   'ItaliaansLeren-APK'.
7. Pak het ZIP-bestand uit. Installeer app-debug.apk op je Android-telefoon.

Let op: dit levert een installeerbare debug-APK op voor eigen gebruik.
Als je later de website wijzigt, moet je de bestanden in
app/src/main/assets/ ook bijwerken en opnieuw de APK bouwen.
