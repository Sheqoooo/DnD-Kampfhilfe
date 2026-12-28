# Mini Mind Theater — Dein DnD-Kampftisch

Deutschsprachige DnD-Kampfhilfe mit interaktiver Karte, manueller oder nach Initiative sortierter Zugfolge und einem Fantasy-Spieltisch aus Holz und Pergament. Gewürfelt wird am Tisch mit echten Würfeln.

**[App öffnen](https://sheqoooo.github.io/DnD-Kampfhilfe/dist/)** · **[Änderungsprotokoll](CHANGELOG.md)**

## Charaktere und Kämpfe

- Spielercharaktere dauerhaft mit HP, Klasse, Level, Rüstungsklasse, Zuständen und Notizen verwalten.
- Gegner als wiederverwendbare Vorlagen speichern, suchen und per Drag-and-drop oder ＋ zum Kampf hinzufügen. Jede Kopie hat eigene HP; gleiche Gegner erhalten eindeutige Nummern.
- Über **Initiative** bei der Runde eine Liste aller Teilnehmenden öffnen, die am Tisch gewürfelten Ergebnisse einzeln eintragen und **Speichern & sortieren** wählen. Hohe Werte kommen zuerst, Gleichstände behalten ihre Reihenfolge, leere Werte stehen hinten. Es gibt keine digitalen Würfel.
- Neue Beteiligte können direkt im Hinzufügen-Dialog eine Initiative erhalten. Bei Ergänzungen aus der Gegner-/Charakterliste oder per Drag-and-drop öffnet sich die Eingabe für die neuen Figuren. Eingetragene Werte werden automatisch passend einsortiert. Eingabe ist optional und lässt sich später gesammelt nachholen.
- Über **Reihenfolge ändern** oder einen Klick auf die Platznummer öffnet sich eine kompakte Liste. Dort kann jede Figur direkt auf einen beliebigen Platz gesetzt oder mit kleinen Pfeilen verschoben werden. Erst **Übernehmen** speichert die gesamte Änderung; Abbrechen verwirft die Vorschau.
- Die Zugfolge kann weiterhin am Griff mit direkter Vorschau oder mit Alt und Pfeiltasten manuell geändert werden. Neue Figuren werden nach Initiative eingefügt, ohne die relative manuelle Reihenfolge der bereits Beteiligten zurückzusetzen. Vor dem ersten Zug beginnt nach dem Sortieren die höchste Initiative; während eines laufenden Kampfes bleiben aktive Figur und Runde erhalten. Initiative und Reihenfolge werden gemeinsam gespeichert und lassen sich rückgängig machen.
- Deutlich nummerierte Plätze, rote Markierung für die aktive Figur und goldene Markierung für die zuletzt ausgewählte Figur.
- Schaden und Heilung mit frei wählbarem Betrag. Ein Klick auf die aktuelle **HP-Zahl** öffnet die direkte Eingabe eines exakten Werts. Das kleine **↶** daneben nimmt gezielt die letzte HP-Änderung dieser Figur zurück, auch nach einem Zugwechsel oder anderen Aktionen; andere Beteiligte und die Zugfolge bleiben dabei erhalten. Diese gezielte Rücknahme steht während der Sitzung zur Verfügung; nach Neuladen lässt sich der Wert weiterhin direkt korrigieren.
- Runden verfolgen und Beteiligte einzeln oder über **Alle entfernen** oben in der Zugfolge gemeinsam entfernen. Die Sammelaktion fragt zur Bestätigung nach und erfasst auch ausgeblendete Figuren; sie gilt ebenso für die gerade bearbeitete Vorbereitung. Karte, Runde, gespeicherte Charaktere und Gegnervorlagen bleiben erhalten. **Rückgängig** stellt alle Beteiligten samt HP, Positionen und Zugfolge in einem Schritt wieder her.
- Frühere Kämpfe über den Kampfverlauf wieder öffnen. Der aktuelle Stand der gespeicherten Helden wird dabei nicht zurückgesetzt.

## Kampfansicht auf dem Laptop

Ab 901 Pixeln Fensterbreite öffnet **Kampfansicht** oben neben „Neuer Kampf“ oder direkt am Kampffeld die Karte mit Zugfolge im ganzen Browserfenster. **Zur Übersicht** bringt dich an die bisherige Stelle zurück. Auch **Esc** beendet die Ansicht, sofern kein Dialog, keine Auswahl oder Bearbeitung Vorrang hat. Zoom und Kartenausschnitt bleiben erhalten.

Die Zugfolge scrollt unabhängig von der Karte und zeigt nach **Nächster Zug** die aktive Figur. Für mehr Kartenbreite **Zugfolge ausblenden** wählen – der Zugwechsel bleibt oben erreichbar. Auf breiten Karten stehen die Zeichenwerkzeuge rechts, sonst unten. Die Zeichenoptionen befinden sich in der Kopfleiste des Kampffelds.

## Interaktives Kampffeld

- Wände, rechteckige und runde Räume, Türen und Freihandformen zeichnen. Linien werden geglättet, geschlossene einfache Formen erkannt und passende Gebäude verbunden.
- Räume innerhalb eines Gebäudes ergänzen oder über die Griffe an Außenwänden anbauen.
- Figuren und Formen auswählen, verschieben, gemeinsam skalieren und löschen. Änderungen lassen sich rückgängig machen und wiederholen.
- Heraus- und hineinzoomen, die Ansicht auf leerer Fläche mit dem Auswahlwerkzeug ziehen und das MacBook-Trackpad zum Verschieben und Zoomen verwenden. Ziehen oder Platzieren mit zwei Klicks erleichtert das Zeichnen.
- Häuser mit Räumen und Türen sowie Höhlen, Ruinen, Wälder mit freier Lichtung, Flüsse mit Übergängen und Felsfelder generieren. Vor dem Platzieren gibt es eine Vorschau und alternative Varianten.
- Das Spielfeld komplett oder nur die Zeichnungen leeren; Figuren lassen sich separat wieder einblenden.

## Eigene Bilder als Spielfeld

Über **Bild als Spielfeld** oberhalb der Karte ein **PNG-, JPG- oder WebP-Bild** auswählen, die Vorschau prüfen und **Als Spielfeld übernehmen** wählen. Figuren und Zeichnungen bleiben darüber bedienbar. Die **Bildbreite in Feldern** legt den Maßstab fest (1 Feld = 5 Fuß); das Seitenverhältnis bleibt erhalten. Bei Bildern mit eigenem Raster kannst du **Raster über dem Bild anzeigen** ausschalten, damit im Spiel keine doppelten Linien erscheinen.

**Raster kalibrieren:** Bei einem regelmäßigen quadratischen Raster versucht die App, Feldgröße und Versatz automatisch zu erkennen. Vergleiche die türkisen Prüflinien mit dem Bild, auch an den Rändern. Wenn sie nicht passen:

1. Zwei Kreuzungen auf derselben waagerechten oder senkrechten Linie anklicken oder antippen. Je länger die Strecke, desto genauer die Messung. Mit **+** oder Mausrad zoomen und das Bild zum Verschieben ziehen.
2. Unter **Felder dazwischen** den Vorschlag prüfen: 1 für benachbarte Kreuzungen, 5 von der ersten bis zur sechsten. Bei erkanntem Raster berechnet die App die Anzahl aus der Strecke, sonst startet sie mit 1. Eigene Eingaben haben Vorrang, bis du **Zurücksetzen** oder **Auto-Vorschlag** wählst. Die Messpunkte lassen sich verschieben. Ein weiterer Klick daneben startet eine neue Messung.
3. Bei Bedarf unter **Feinjustierung in Bildpixeln** Feldgröße und Versatz korrigieren. Die Prüflinien sind nur in der Vorschau sichtbar. Mit **Als Spielfeld übernehmen** speichern.

Die Kalibrierung verschiebt und skaliert das Bild unter dem festen Spielfeldraster. Figuren und Zeichnungen bleiben an ihren Spielfeldpositionen. Die Bildbreite darf 1 bis 100 Felder betragen. Gedrehte Raster und Hexfelder werden nicht unterstützt.

**Kartenbild ändern** öffnet später wieder die Einstellungen. Dort kannst du das Bild austauschen, die Breite korrigieren oder nur das Kartenbild entfernen. **Spielfeld leeren** entfernt auch das Bild. Alle Änderungen lassen sich rückgängig machen. Bilder werden mit dem Kampf, gespeicherten Spielfeldern und Vorbereitungen sowie in der JSON-Sicherung aufbewahrt. Beim Laden eines Spielfelds ohne Bild wird ein bisheriges Hintergrundbild entfernt.

Die Bilddatei darf höchstens 20 MB groß sein. Die App verarbeitet sie lokal, verkleinert sie auf maximal 1600 Pixel an der längsten Kante und speichert sie als komprimiertes JPEG; Transparenz erhält einen Pergamenthintergrund. Es gibt keinen Upload an einen Server. Der lokale Browserspeicher begrenzt die Anzahl der Bilder und ihrer gespeicherten Kopien. Reicht der Speicher beim Übernehmen nicht aus, bleibt der bisherige Kampf unverändert; der Dialog zeigt eine Fehlermeldung. Ein Bild bleibt ein flacher Hintergrund, daraus entstehen keine automatisch erkannten Wände oder Türen.

## Spielfelder getrennt speichern

Über **Spielfelder** neben „Orte & Kämpfe“ lässt sich die aktuelle Karte unter einem eigenen Namen speichern. Die Sammlung enthält Kartenbilder, Gebäude, Gelände, Wände, Türen und den Kartenausschnitt – keine Helden, Gegner, HP oder Zugfolge.

Mehrere Spielfelder können gesucht, geladen, umbenannt, dupliziert oder ausdrücklich mit dem aktuellen Feld aktualisiert werden. Laden ersetzt nur die Zeichnungen im aktuellen Arbeitsbereich; Figuren und laufender Kampf bleiben bestehen. Die geladene Karte ist eine unabhängige Kopie: Änderungen daran überschreiben die gespeicherte Vorlage erst über **Aktuelles Feld hier speichern**. Laden, Aktualisieren und Entfernen lassen sich über Rückgängig zurücknehmen.

Die Sammlung liegt im lokalen Browserspeicher und wird mit **Sichern** in die vollständige JSON-Sicherung aufgenommen. Bestehende Sicherungen ohne Spielfeldsammlung funktionieren weiterhin.

## Orte und Kämpfe vorbereiten

Unter **Orte & Kämpfe** lassen sich leere Vorbereitungen anlegen oder die aktuelle Karte mit Gegnern, Helden, Positionen und Zugfolge speichern. Vorbereitungen können unabhängig bearbeitet, dupliziert und als neuer Kampf gestartet werden. Beim Start stehen aktuelle oder vorbereitete Heldenwerte zur Auswahl; die Vorlage bleibt wiederverwendbar.

## Kartenchat mit lokalem Modell

Unter **Generator ＋ → Kartenchat** einen beliebigen Ort beschreiben. Die App schickt automatisch einen Systemprompt mit Zeichenregeln, verfügbaren Elementen und Vorgaben für zusammenhängende, spielbare Karten mit. Das Modell plant eine grobe Draufsicht mit Umrissen, offenen Durchgängen und nachvollziehbaren Abständen. Die App wandelt den Plan in normale, bearbeitbare Kartenelemente um. Neue KI-Karten verwenden einfache Linien ohne Flächenmalerei oder dekorative Details; nur Wasser wird dezent blau eingefärbt. Treppen bestehen aus wenigen parallelen Stufenlinien. Beim Einfügen bleiben die Größenverhältnisse erhalten. Bereits gespeicherte Karten behalten ihre Darstellung.

1. Strata auf demselben Rechner starten, ein Modell laden und die lokale API aktivieren.
2. Im Kartenchat die API-Adresse eintragen, standardmäßig `http://127.0.0.1:47831/v1`, und **Verbindung prüfen** wählen. Modell und gegebenenfalls API-Schlüssel auswählen bzw. eintragen.
3. Ort beschreiben, Vorschau prüfen und **Auf Karte übernehmen** wählen. Weitere Nachrichten können die Szene verändern, etwa „Teich größer, mehr Deckung links“.

Getestet mit Qwen3.8-Flash-Next Q2_0. Der Client verwendet die lokalen Endpunkte `/v1/models` und `/v1/chat/completions`. Für den Zugriff von der veröffentlichten App kann eine lokale Netzwerkfreigabe im Browser nötig sein. Strata und das Modell müssen während der Generierung laufen.

Eigene Grundrisse lassen sich frei aus offenen Linien, geschlossenen Polygonen, Rechtecken und Ellipsen zusammensetzen; Motive brauchen keine feste Geländekategorie. Die Begrenzungen von Wasser und anderen freien Flächen werden aus ihren Punkten berechnet. Zeichnungen außerhalb des Referenzausschnitts werden gemeinsam proportional eingepasst. Doppelte Objektkennungen werden automatisch eindeutig gemacht. Ungültige Pläne erhalten höchstens einen automatischen Korrekturversuch mit konkreter Fehlerrückmeldung an das Modell. Eigene Objektnamen mit Punktgeometrie werden als freie Konturen gelesen. Ungültige Geometrie wird weiterhin geprüft; eine fehlerhafte Antwort verändert die Karte nicht. Die Qualität der Anordnung hängt vom Modell ab, und nicht jedes gewünschte Detail hat einen eigenen Zeichentyp.

Die Übernahme ist ein einzelner rückgängig machbarer Schritt. Folgeänderungen können nur die vorherige KI-Szene ersetzen; andere Zeichnungen, Figuren und HP bleiben erhalten. Chatkontext besteht nur während der geöffneten App-Sitzung. Übernommene Karten werden wie normale Zeichnungen gespeichert.

## Gestaltung und Assets

Die Oberfläche verwendet den leeren Tisch `dist/assets/desk-clean.webp`, skalierbare Pergament-Panels, echte HTML-Schaltflächen mit Asset-Rahmen und responsive Dekoration. Dekogruppen verwenden die gelieferten Objekt-/Schattenpaare; Dekoration fängt keine Klicks ab. Auf schmalen Bildschirmen werden Elemente reduziert oder Panels gestapelt. Ein Dark-Mode gehört nicht mehr zum aktuellen Design.

Die gelieferten Asset-Pakete und deren Hinweise bleiben im Projekt erhalten. Technische Gestaltungs- und Prüfhistorie: [dist/DESIGN.md](dist/DESIGN.md).

## Speicherung und Sicherungen

Charaktere, Gegnervorlagen, Kämpfe, Karten und Vorbereitungen liegen im lokalen Browserspeicher der jeweiligen Website-Adresse. Es gibt keine Geräte-Synchronisierung oder Mehrspielerfunktion. Die lokale Vorschau und GitHub Pages haben getrennte Datenbestände.

**Sichern** exportiert die vollständigen Daten als JSON; **Laden** importiert geprüfte Sicherungen, einschließlich unterstützter älterer Formate. Browserdatenlöschung entfernt die dort gespeicherten Daten. Der Rückgängig-Verlauf endet beim Neuladen. Ein GitHub-Commit sichert den App-Code, nicht die im Browser gespeicherten Kämpfe.

Die Kartenbeschreibung wird erst beim Generieren an die eingestellte lokale Modell-API geschickt. Adresse und Modell werden gemerkt, der optionale API-Schlüssel wird nicht dauerhaft gespeichert. Beim bloßen Seitenaufruf wird keine Modellanfrage ausgelöst. Schriften werden über Google Fonts geladen; bei fehlender Verbindung greifen Ersatzschriften.

## Entwickeln und veröffentlichen

Statische App ohne Build und ohne JavaScript-Abhängigkeiten. Aktueller Quellcode: `dist/`.

```sh
npm start
npm test
```

Die lokale App läuft standardmäßig unter `http://127.0.0.1:4173`. Der vollständige Testlauf umfasst aktuell 149 Tests. Die GitHub-Pages-Veröffentlichung führt die Tests aus und stellt die App an der Projektwurzel und unter `/dist/` bereit.

Bei jeder funktionalen Änderung oder Fehlerkorrektur wird [CHANGELOG.md](CHANGELOG.md) ergänzt. Ändern sich Bedienung oder Funktionsumfang, wird zusätzlich diese README aktualisiert. Git-Commits halten die einzelnen Codeänderungen fest; ältere Stände lassen sich darüber wiederherstellen.
