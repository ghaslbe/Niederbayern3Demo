# Waldweiler · Niederbayern

![Dorfansicht von Waldweiler mit Häusern, Bach, Wassermühle und Windmühle](screenshot.png)

Ein kleines, eigenständiges Three.js-Dorf zum Erkunden. Die Szene enthält mehrere Häuser, Wege, Felsen, einen Bach mit Wassermühle, eine Windmühle, arbeitende Dorfbewohner und einen Reisenden mit Handkarre. Die Kamera lässt sich drehen, verschieben und zoomen. Mit einem Klick auf eine Person folgt die Kamera ihr.

Südlich des Dorfes führt ein Weg vom Wirtshaus über eine hölzerne Flussbrücke zu zwei Wasserfällen. Drei weitere Bergbäche fließen durch die bewaldeten Vorberge. Darüber liegen ein Bergsee und mehrere schneebedeckte Bergzüge. Der Reisende zieht mit seiner Karre auf dem Handelsweg durch die Hügel im Westen und Osten.

Am nördlichen Dorfrand hält alle 99 Spielsekunden eine Dampflok mit Kohletender und zwei Personenwagen. Nach zwölf Sekunden am Bahnsteig fährt der Zug weiter nach Osten. Die Bahnhofsansicht zeigt die Zeit bis zur nächsten Ankunft oder Abfahrt.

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
- `7` zeigt den Alpenblick, `8` die Holzbrücke und `9` die Wasserfälle. Der Handelsweg ist über die Ortsauswahl oben links erreichbar.
- `B` zeigt die Bergtäler, `H` den Bahnhof und `T` folgt der Dampflok. Zwischen den Fahrten führt `T` zum Bahnhof.
- `M` schaltet den Ton ein oder aus
- `G` oder der Knopf mit dem Wanderer startet den Spaziergang in Ich-Perspektive, auf einem Weg beim Gebäude, das der Kamera am nächsten ist: `WASD` zum Gehen, Maus zum Umsehen, `Umschalt` zum Rennen, `N` für Tag und Nacht. `Esc` führt zurück zur Dorfansicht.
- Wer beim Spaziergang auf eine Haustür zugeht, betritt das Gebäude. Alle Häuser, der Bahnhof und beide Schlösser haben einen Innenraum.
- `G` holt während des Spaziergangs eine alte Vorderladerbüchse hervor und steckt sie wieder weg. Klick oder Leertaste schießt Krater in den Boden, Löcher in Wände und Fontänen ins Wasser. Mehrere Treffer an einer Stelle vergrößern den Krater, die ältesten von 48 Kratern wachsen wieder zu. Tiere bleiben unbehelligt, getroffene Leute rufen nur empört „Spinnst du?!“.
- `P` führt auf die Absprungrampe am Schloss Falkenstein, die auch zu Fuß über die Treppe neben dem Tor erreichbar ist. Wer über die Kante läuft, gleitet mit dem Schirm frei durch die Landschaft: `A`/`D` lenken, `W` schneller, `S` bremsen, Maus umsehen. Aufsteigende Lichtpunkte zeigen Aufwind. `Esc` im Flug setzt einen auf dem nächsten Weg ab. Landen geht überall auf begehbarem Boden, Felswänden weicht der Schirm aus, und an jedem steilen Abhang startet `F` einen neuen Flug.

Der Ton startet beim ersten Klick oder Tastendruck im Spiel. Neben Wasser, Mühlen, Wald, Schritten und Axtschlägen hört man in der Nähe der Bahn die Dampfstöße, das Rollen der Wagen und die Lokpfeife.

## Projektstruktur

- `src/` enthält Spielszene, Figuren, Kamera, Steuerung und Geräuschmischung.
- `audio/` enthält die eingebetteten MP3-Quelldateien.
- `build.mjs` bündelt die Anwendung als eigenständige `index.html`.
- `tests/` enthält Tests für Landschaft, Gewässer, Geräusche, Wege, Figuren und Verkehr.
- `1797494154415.jpeg` ist die Bildvorlage des ursprünglichen Hauses.

## Tests

```sh
npm test
```

## Lizenz

Three.js wird beim Erstellen mit seinem MIT-Lizenztext in die gebündelte Seite aufgenommen. Die übrigen Projektdateien und Medien haben in diesem Repository keine gesonderte Lizenzdatei.
