# Waldweiler · Niederbayern

**[▶ Im Browser spielen](https://ghaslbe.github.io/Niederbayern3Demo/)** – am besten am Computer mit Tastatur und Maus. Tipp: `P` drücken und losfliegen.

![Dorfansicht von Waldweiler mit Häusern, Bach, Wassermühle und Windmühle](screenshot.png)

Ein kleines, eigenständiges Three.js-Dorf zum Erkunden. Die Szene enthält mehrere Häuser, Wege, Felsen, einen Bach mit Wassermühle, eine Windmühle, arbeitende Dorfbewohner und einen Reisenden mit Handkarre. Die Kamera lässt sich drehen, verschieben und zoomen. Mit einem Klick auf eine Person folgt die Kamera ihr.

Südlich des Dorfes führt ein Weg vom Wirtshaus über eine hölzerne Flussbrücke zu zwei Wasserfällen. Drei weitere Bergbäche fließen durch die bewaldeten Vorberge. Darüber liegen ein Bergsee und mehrere schneebedeckte Bergzüge. Der Reisende zieht mit seiner Karre auf dem Handelsweg durch die Hügel im Westen und Osten.

Am nördlichen Dorfrand hält alle 118 Spielsekunden eine Dampflok mit Kohletender und zwei Personenwagen. Nach zwölf Sekunden am Bahnsteig fährt der Zug weiter nach Osten und hält dort noch einmal in Föhrenau, dem zweiten Dorf an der Strecke, mit eigenem Bahnhof, Wirtshaus, Kirche, Schule, Mühle und fünf weiteren Häusern. Die Bahnhofsansicht zeigt die Zeit bis zur nächsten Ankunft oder Abfahrt.

Rund ums Dorf liegen Höfe, Almen, Felder, Weiden, Obstgärten und Kapellen. In den Bergen steht Schloss Falkenstein, im Osten das Schloss am See. Beide sind über Wege erreichbar.

![Gleitflug mit weiß-blauem Schirm vom Schloss Falkenstein ins Tal](gleitflug.jpg)

Das alles lässt sich auch aus der Nähe erleben:

- **Spazieren** in Ich-Perspektive durch Dorf, Wald und Berge
- **Häuser betreten**, vom Wirtshaus über die Kirche bis zum Thronsaal und Spiegelsaal
- **Gleitschirm fliegen** von der Rampe am Schloss Falkenstein bis ins Dorf
- **Vorderlader ausprobieren**, mit Kratern, Einschusslöchern und empörten Dorfbewohnern
- **Zombies vertreiben**, die vereinzelt durch die Landschaft schlurfen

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
- `K` zeigt die Dorfkirche, `L` das Schulhaus, `N` Schloss Falkenstein, `J` das Schloss am See und `V` das Nachbardorf Föhrenau
- `C` zeigt die Kuhweide am Fluss, `I` den Nordberg
- `G` oder der Knopf mit dem Wanderer startet den Spaziergang. `P`, `O` und `U` führen zu den drei Absprungrampen.

### Spaziergang

Der Spaziergang beginnt auf einem Weg beim Gebäude, das der Kamera am nächsten ist. Wer auf eine Haustür zugeht, betritt das Gebäude. Alle Häuser in beiden Dörfern, die Bahnhöfe und beide Schlösser haben einen Innenraum.

| Taste | Wirkung |
|---|---|
| `W` `A` `S` `D`, Maus | gehen, umsehen |
| `Umschalt` | rennen |
| `N` | Tag und Nacht |
| `G` | Büchse hervorholen oder wegstecken |
| Klick oder Leertaste | mit der Büchse schießen |
| `Z` | Zombies aus- oder einschalten |
| `F` | an einem steilen Abhang mit dem Gleitschirm abspringen |
| `Esc` | zurück zur Dorfansicht |

Schüsse hinterlassen Krater im Boden, Löcher in Wänden und Fontänen im Wasser. Mehrere Treffer an einer Stelle vergrößern den Krater. Höchstens 48 Krater bleiben bestehen, danach wachsen die ältesten wieder zu. Tiere bleiben unbehelligt, getroffene Leute rufen nur empört „Spinnst du?!“. Für den Ruf nutzt das Spiel eine auf dem Gerät installierte deutsche Stimme, ohne sie bleibt der Ruf stumm.

Unterwegs steigen höchstens fünf Zombies in Tracht aus dem Boden. Sie sind langsamer als ein Spaziergänger und schubsen nur, wenn sie einen erwischen. Ein Treffer genügt, dann zerfallen sie zu Moos und Staub, und nach einer Weile taucht anderswo ein neuer auf. In den Häusern ist man vor ihnen sicher.

### Gleitflug

`U` führt auf den Nordberg. Mit `W` zur Kante gehen und beim Abheben loslassen. Die türkisfarbenen Pfeile zeigen die Kurven der Aufwindstrecke über das Dorf und den Fluss bis nach Falkenstein. Mit `A` und `D` der Spur folgen und über dem Burgtor mit `Esc` landen.

`P` führt auf die Absprungrampe am Schloss Falkenstein. Zu Fuß ist sie über die Treppe neben dem Tor erreichbar. Wer über die Kante läuft, fliegt los. Zum Dorf geht es zuerst links durchs Tal.

`O` führt auf die zweite Rampe an der Terrasse hinter der Burg. Zu Fuß geht es durch die Hintertür im Thronsaal hinaus. Von dort führt der Flug geradeaus ins Osttal und dann links hinaus nach Waldweiler oder Föhrenau.

| Taste | Wirkung |
|---|---|
| `A` `D` | lenken |
| `W` | schneller fliegen |
| `S` | bremsen |
| Maus | umsehen |
| `Esc` | auf dem nächsten Weg landen |

Aufsteigende Lichtpunkte zeigen Aufwind, der den Schirm nach oben trägt. Landen geht überall auf begehbarem Boden, Felswänden weicht der Schirm aus.

### Ton

Der Ton startet beim ersten Klick oder Tastendruck im Spiel. Neben Wasser, Mühlen, Wald, Schritten und Axtschlägen hört man in der Nähe der Bahn die Dampfstöße, das Rollen der Wagen und die Lokpfeife.

## Projektstruktur

- `src/` enthält Spielszene, Innenräume, Figuren, Kamera, Steuerung, Gleitflug und Geräuschmischung.
- `audio/` enthält die eingebetteten MP3-Quelldateien.
- `build.mjs` bündelt die Anwendung als eigenständige `index.html`.
- `tests/` enthält Tests für Landschaft, Gewässer, Geräusche, Wege, Figuren, Verkehr, Krater, Gleitflug, Zombies und Föhrenau.
- `1797494154415.jpeg` ist die Bildvorlage des ursprünglichen Hauses.

## Veröffentlichung

GitHub Pages liefert die `index.html` aus dem Repository aus. Nach Änderungen am Code zuerst `npm run build` ausführen und die neue `index.html` mit einchecken.

Unten links im Spiel steht die Version. Die Nummer kommt aus `package.json` und wird dort von Hand erhöht. Datum und das sechsstellige Kürzel setzt der Build ein, das Kürzel ändert sich mit jeder Änderung am Spiel.

## Tests

```sh
npm test
```

## Lizenz

Three.js wird beim Erstellen mit seinem MIT-Lizenztext in die gebündelte Seite aufgenommen. Die übrigen Projektdateien und Medien haben in diesem Repository keine gesonderte Lizenzdatei.
