# Statistik

- Pro Raum wird die Ansicht `room-<area_id>-stats` mit `am-lcars-room-stats` erzeugt. Sie verwendet Layout, Farben, Alarme und Fine-Grained-Updates der Raumkarte wieder.
- Die Statistik-Navigation steht zwischen Config und All in `.actionborder`; All bleibt der unterste Eintrag. Die ausgewählte Ansicht verwendet Raumfarbe 1.
- Der Statistik-Content verwendet Scroll-Snap und vollständige Kartenhöhen wie in der Vorlage. Das Info-Grid bleibt auf kleinen Displays verfügbar und wird im Tablet-Layout ausgeblendet.
- `use_plotly_card` (Standard `false`) schaltet Plotly-Diagramme ein. Das Editor-Feld ist disabled, solange `plotly-graph` nicht installiert ist; die Runtime erzeugt bei fehlender Komponente keine Plotly-Cards.
- Plotly-Diagramme: `Climate`, `Batteries`, sowie separate Diagramme für `Luftqualität` (AQI/Air Quality), `VOC` und `CO2`. Luft-Diagramme werden nur erzeugt, wenn passende Entities im Raum vorhanden sind.
- Climate-Diagramme enthalten Climate/TRV, Temperatur, Luftfeuchte, Ventile sowie die globalen Labels `outside_sun` und `outside_shadow`.
- Statistikabsprünge führen zu `/history` und `/logbook` für Climate, Batteries, Strom, Stats und den gesamten Bereich (`area_id`). Die Links werden als Buttons mit `mdi:poll` beziehungsweise `mdi:format-list-bulleted` dargestellt.
