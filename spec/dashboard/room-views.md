# Raumansichten

- Zielbild: vier Ansichten pro Raum: Steuerung, Config, Statistik, Entitäten.
- Aktuell erzeugt die Strategy Control, Config und Statistik: `room-<area_id>`, `room-<area_id>-config` und `room-<area_id>-stats`.
- Die direkte Navigation zwischen den vorhandenen Ansichten erfolgt über Control/Config/Statistik-Buttons direkt in `.actionborder`; die ausgewählte Ansicht verwendet Raumfarbe 1, die anderen Raumfarbe 3. Die Buttons haben keine Rundungen und keine feste Höhe, sondern teilen die Actionborder-Höhe über `flex: 1 1 0` gleichmäßig auf. Die Beschriftungen sowie der Räume-Button verwenden `16px`, Uppercase und eine rechts-unten Ausrichtung; der Räume-Button füllt den `.rooms`-Bereich aus.
