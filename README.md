# aberwarum? — Die Erde verstehen.

Die Website basiert auf GitHub Pages und Jekyll. Du benötigst weder eine Datenbank noch ein kostenpflichtiges CMS. Layout und Inhalt sind getrennt.

## Einmalig einrichten

1. Erstelle auf GitHub ein neues **öffentliches** Repository namens `aberwarum`. Für GitHub Free muss ein Pages-Repository öffentlich sein. Der Sourcecode und die Website sind dann öffentlich sichtbar.
2. Entpacke die ZIP-Datei. Lade **alle Inhalte** des entpackten Ordners auf GitHub hoch, nicht den ZIP-Ordner selbst. Erhalte alle Unterordner wie `_posts`, `_layouts`, `_includes` und `assets`. Auf der obersten Ebene müssen `index.html` und `_config.yml` sichtbar sein.
3. Wähle **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Stelle **main** und **/(root)** ein und klicke auf **Save**.
5. Warte auf den erfolgreichen Pages-Build. Die Adresse steht danach unter Settings → Pages. Normalerweise ist sie `https://DEIN-NAME.github.io/aberwarum/`.

## Jeden Sonntag einen Artikel veröffentlichen

1. Öffne den Ordner `_posts` in GitHub.
2. Klicke **Add file → Create new file**.
3. Nenne die neue Datei z. B. `2026-12-27-warum-regnet-es.md`. Das Datum im Namen zählt; veröffentliche den Artikel am Erscheinungstag.
4. Kopiere den Inhalt aus `ARTIKEL-VORLAGE.md` hinein und passe die Felder und den Text an. Verwende eindeutige Dateinamen.
5. Klicke auf **Commit changes** in den Branch `main`.

Der neueste veröffentlichte Artikel erscheint automatisch auf der Startseite und im Archiv. Die Themenfilter entstehen aus den Themen deiner Artikel. Ein zukünftiges Artikeldatum bleibt bis zu einem Build am oder nach dem Erscheinungsdatum verborgen; GitHub Pages baut die Seite nicht allein durch einen Datumswechsel neu. Deshalb am gewünschten Sonntag committen.

## Markdown-Kurzanleitung

- `## Überschrift` für Zwischenüberschriften
- `**fett**` und `*kursiv*`
- Leerzeile für Absätze
- `- Stichpunkt` für Listen
- `[Linktext](https://...)` für Links und Quellen
- `![Bildbeschreibung](...)` für Bilder im Text (bei GitHub-Projektseiten am besten absolute Bild-URLs verwenden; das optionale Titelbild oben ist automatisch auch mit lokalen Pfaden kompatibel).

Für ein Titelbild: Bild in `assets/images/` hochladen, dann `image`, `image_alt` und ggf. `image_credit` in der Artikeldatei eintragen. Ohne Titelbild erscheint ein Text-Layout. Keine bestehende Bilddatei verwenden, wenn sie thematisch nicht passt. Prüfe Bildlizenzen.

## Was ist wo?

- `_posts/`: alle Artikel als Markdown-Dateien.
- `ARTIKEL-VORLAGE.md`: Vorlage für neue Beiträge.
- `index.html`: Startseite und Archiv.
- `_layouts/`: gemeinsame Seitenstruktur und Artikelansicht.
- `_includes/`: wiederverwendbare Elemente (hier Datumsformat).
- `assets/css/style.css`: Farben, Schriften und responsive Gestaltung.
- `assets/js/main.js`: Suche und Themenfilter.
- `assets/images/`: Titelbilder.
- `_config.yml`: Einstellungen für Jekyll.

## Vor der öffentlichen Veröffentlichung

Die vier enthaltenen Beiträge sind Beispieltexte aus dem Prototyp und entsprechend gekennzeichnet. Prüfe die fachlichen Aussagen, ergänze eigene Quellen, und ersetze oder entferne die Beispielartikel vor deinem offiziellen Start. Das Gletscherbild ist KI-generiert und als Illustration gekennzeichnet. Prüfe auch die persönliche Über-mich-Angabe in `index.html`.

Deine eigene Domain kannst du später unter Settings → Pages → Custom domain verbinden. Sie muss separat registriert und per DNS konfiguriert werden.

Offizielle Anleitung: https://docs.github.com/en/pages/getting-started-with-github-pages/quickstart-for-github-pages
