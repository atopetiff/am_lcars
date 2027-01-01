# Raum-Config

- Config-Layout verwendet wie in der Vorlage `leftWidth: 150px`, `showGraph: false` und mobile `contentHeight: 2fr`; Control behält `300px`, Graph und `1.3fr`. Die Config rendert kein Graph-Element; `.grid` nimmt dessen Platz ein und erstreckt sich über die gesamte Graph/Grid-Fläche.
- Grid und Sensor-Karten werden auf `am-lcars-room` und `am-lcars-room-config` mit `min-width: 0`, `max-width: 100%` und Overflow-Control begrenzt; lange Werte werden mit Ellipsis statt Parent-Overflow dargestellt.
- Separate View und Karte `am-lcars-room-config`; die Karte erbt von `AmLcarsRoom` und verwendet Layout, Entity-Auswahl, Karten, Farben, Alarme und Fine-Grained-Updates wieder.
- Control-Pfad: `room-<area_id>`; Config-Pfad: `room-<area_id>-config`.
- Config-Gruppen: `Global` für `EveryConfig`/`GlobalConfig`, `Config` für Raum-Entities mit Label `config` oder `Lcars_config`, sowie Scenes, Scripts, Automations, Hidden Buttons und Color nach der Vorlage. Raum-Entities im Config-Content werden ausschließlich mit einem der Labels `Config`, `Lcars_config` oder `HiddenButton` aufgenommen; die separate Control-Ansicht bleibt unverändert.
- Gruppenüberschriften verwenden einen schwarzen Hintergrund, Schrift und linke/rechte Caps in Raumfarbe 2 sowie Uppercase; Schriftgröße, Zeilenhöhe und Header-Höhe sind jeweils `20px`. Der vertikale Abstand im Config-Content beträgt `4px`.
- Climate, TRV und Covers verwenden dieselben Control-Karten wie die Control-Ansicht, aber nur, wenn die Entity ebenfalls eines der Config-Content-Labels trägt.
- Das Info-Grid verwendet dieselbe Logik wie Control: Raum- und `EveryRoom`/`Lcars_everyroom`-Infos, `grid_caps`, `grid_as_sensor` und `color_overwrite`.
- `use_scheduler_card` wird im Editor nur aktiviert, wenn `scheduler-card` installiert ist; die Runtime ignoriert die Option bei fehlender Komponente.
- Scheduler-Include: deduplizierte Union aus Raum-/Geräte-Entities und Entities mit `EveryRoom`, `GlobalConfig`, `EveryConfig` oder `Lcars_everyroom` (case-insensitive). `discover_existing` ist `false`; auch eine leere Include-Liste bleibt leer.
- Die Navigation Control/Config steht direkt als Kinder von `.actionborder`: ausgewählte Ansicht Raumfarbe 1, deaktivierte Raumfarbe 3, Text Schwarz, keine Rundungen und keine feste Höhe; die Buttons teilen die verfügbare Höhe über `flex: 1 1 0` gleichmäßig auf. Ihre Beschriftungen sowie der Räume-Button verwenden `16px`, Uppercase und eine rechts-unten Ausrichtung. Der Räume-Button füllt den gesamten `.rooms`-Bereich, damit seine Beschriftung unten rechts im Bereich steht.
