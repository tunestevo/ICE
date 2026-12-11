# Gleis-Editor ICE-Werk Hamburg-Eidelstedt (Projekt von Steve, Lokführer)

Antworte immer auf Deutsch, kurz. Ändere NUR, was Steve nennt. Vor größeren Änderungen Backup von tpl.html anlegen.

## Dateien
- tpl.html = Quelltext (eine Datei, Editor + 3D mit three.js r128, Platzhalter `__DATA__`)
- build.py = baut index.html aus tpl.html + ed_data.json
- index.html = gebaute Seite (wird als Claude-Artifact veröffentlicht)
- env_new.js = Referenz des (aktuell deaktivierten) Umgebungsgenerators (Häuser/Straßen/Ampeln), steckt auch in tpl.html
- tenv.py / tstw.py = Playwright-Tests (3D-Screenshots), Pfade zu three.js ggf. anpassen
- Syntaxcheck: Skript aus index.html extrahieren, `node --check`

## Datenmodell (Layer-Pixel, 2,86 px/m)
N Knoten, E Kanten {a,b,nr,v}, B Gebäude/Flächen (k: 'h' Haus, 's' Straße, 't' Teich, 'p' Parkplatz; Polygon p), T Drehscheiben, S Signale.
Konvention: links = „Nord“, rechts = „Süd“ (Eisenbahn-Sinn).

## WICHTIG: echte Daten
Stehen NICHT in dieser Ordnerdatei, sondern in der Artifact-Datenbank (Dokument editor/aktuell) und werden nur von Steve im Editor geändert. Nie überschreiben. ed_data.json ist nur alter Import/Testdaten.
Artifact: https://claude.ai/artifact/NGNigVgH2qLngGTyyy9UEh (Slug ac3573f7-8017-499a-9f63-bac310826da6)

## Stand
- Erdarbeiten: nur „Hauptstrecke“ −2 m mit Betonwand zum Werk
- Teich- und Parkplatz-Polygonwerkzeuge, Stellwerk EF (Sondermodell, „Hohes Ende tauschen“ – Ausrichtung vorläufig), Indu-Tunnelportal
- Umgebung (🏘) ist standardmäßig AUS
- Nicht erfunden werden: Unbestätigtes bleibt „vorläufig“
