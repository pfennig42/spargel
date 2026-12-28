# Spargel Overflow

    python3 -m http.server 8000 --bind 127.0.0.1

dann http://localhost:8000 (Doppelklick auf die Datei geht nicht, YouTube will das nicht)

Am Fernseher: Vollbild mit F11. Läuft ohne Klick von allein, ohne Ton.

- `index.html` die Seite
- `spargel.js` Texte für Newsticker, Billie Spargel und Popups (oben) und wie oft sie kommen, Tempo vom Newsticker
- `SAISON_START` in `spargel.js` ist das Datum für den Countdown
- `style.css` WordArt: `class="wordart regenbogen"`, `blau` oder `orange`
- `bilder/` Bilder
- `videos/` hier `spargel.mp4` und `jensmaul.mp4` reinlegen, dann laufen die in Dauerschleife. Fehlt eine Datei, kommt das Video von YouTube. Der Ordner wird nicht mit committet.
- `alt/` die erste, viel größere Version. Kann weg.

Bilder von Wikimedia Commons:
[Foto (CC0)](https://commons.wikimedia.org/wiki/File:Fresh_asparagus_spears_for_pickling.jpg),
[Lexikon (gemeinfrei)](https://commons.wikimedia.org/wiki/File:Asparagus,_from_The_Encyclopedia_of_Food_by_Artemas_Ward.jpg),
[Clipart (gemeinfrei)](https://commons.wikimedia.org/wiki/File:Asparagus_(PSF).png)
