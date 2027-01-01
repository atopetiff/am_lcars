# Raum-Config

- Separate View und Karte `am-lcars-room-config`; die Karte erbt von `AmLcarsRoom` und verwendet Layout, Entity-Auswahl, Karten, Farben, Alarme und Fine-Grained-Updates wieder.
- Control-Pfad: `room-<area_id>`; Config-Pfad: `room-<area_id>-config`.
- Config-Gruppen: `Global` für `EveryConfig`/`GlobalConfig`, `Config` für Raum-Entities mit Label `config`, sowie Scenes, Scripts, Automations, Hidden Buttons und Color nach der Vorlage.
- Climate, TRV und Covers verwenden dieselben Control-Karten wie die Control-Ansicht.
- Das Info-Grid verwendet dieselbe Logik wie Control: Raum- und `EveryRoom`/`Lcars_everyroom`-Infos, `grid_caps`, `grid_as_sensor` und `color_overwrite`.
- `use_scheduler_card` wird im Editor nur aktiviert, wenn `scheduler-card` installiert ist; die Runtime ignoriert die Option bei fehlender Komponente.
- Scheduler-Include: deduplizierte Union aus Raum-/Geräte-Entities und Entities mit `EveryRoom`, `GlobalConfig`, `EveryConfig` oder `Lcars_everyroom` (case-insensitive). `discover_existing` ist `false`; auch eine leere Include-Liste bleibt leer.
- Die Navigation Control/Config steht unten rechts in `.view-nav`: ausgewählte Ansicht Raumfarbe 1, deaktivierte Raumfarbe 3, Text Schwarz.
