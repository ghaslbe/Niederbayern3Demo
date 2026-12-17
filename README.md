# Waldweiler · Niederbayern

![Dorfansicht von Waldweiler mit Häusern, Bach, Wassermühle und Windmühle](screenshot.png)

Ein kleines, eigenständiges Three.js-Dorf zum Erkunden. Die Szene enthält mehrere Häuser, Wege, Felsen, einen Bach mit Wassermühle, eine Windmühle, arbeitende Dorfbewohner und einen Reisenden mit Handkarre. Die Kamera lässt sich drehen, verschieben und zoomen. Mit einem Klick auf eine Person folgt die Kamera ihr.

## Voraussetzungen

- Node.js 20 oder neuer
- npm
- Ein aktueller Browser mit WebGL-Unterstützung

Three.js und esbuild sind als npm-Abhängigkeiten im Projekt eingetragen. Die erzeugte Spielseite enthält das gebündelte JavaScript und die Audiodateien. Zur Laufzeit werden keine zusätzlichen Serverdienste benötigt.

## Installation und Start

Im Projektverzeichnis ausführen:

```sh
npm install
npm start
```

Anschließend im Browser <http://127.0.0.1:8173> öffnen. `npm start` erstellt zuerst die gebündelte `index.html` und startet danach einen lokalen HTTP-Server.

Alternativ lässt sich die gebündelte Seite direkt mit `npm run build` erzeugen. Danach kann `index.html` in einem aktuellen Browser geöffnet werden.

## Steuerung

- Maus ziehen zum Drehen, Mausrad zum Zoomen
- Rechte Maustaste ziehen oder WASD zum Verschieben
- Person anklicken, um ihr zu folgen
- `Esc` zeigt wieder das ganze Dorf
- `1` bis `5` wählen einen Ort, `6` folgt dem Reisenden, wenn er unterwegs ist
- `M` schaltet den Ton ein oder aus

Der Ton wird beim ersten Klick im Spiel aktiviert. Er umfasst Bach, Mühlen, Wald, Schritte und Axtschläge.

## Projektstruktur

- `src/` enthält Spielszene, Figuren, Kamera, Steuerung und Geräuschmischung.
- `audio/` enthält die eingebetteten MP3-Quelldateien.
- `build.mjs` bündelt die Anwendung als eigenständige `index.html`.
- `tests/` enthält Tests für Geräusche, Wege, Figuren und Verkehr.
- `1797494154415.jpeg` ist die Bildvorlage des ursprünglichen Hauses.

## Tests

```sh
npm test
```

## Lizenz

Three.js wird beim Erstellen mit seinem MIT-Lizenztext in die gebündelte Seite aufgenommen. Die übrigen Projektdateien und Medien haben in diesem Repository keine gesonderte Lizenzdatei.
