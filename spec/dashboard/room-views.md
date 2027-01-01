# Raumansichten

- Zielbild: vier Ansichten pro Raum: Steuerung, Config, Statistik, All.
- Die Strategy erzeugt Control, Config, Statistik und All: `room-<area_id>`, `room-<area_id>-config`, `room-<area_id>-stats` und `room-<area_id>-all`.
- Die direkte Navigation erfolgt über Control/Config/Statistik/All-Buttons direkt in `.actionborder`; All ist der unterste Eintrag. Die ausgewählte Ansicht verwendet Raumfarbe 1, die anderen Raumfarbe 3. Die Buttons haben keine Rundungen und keine feste Höhe, sondern teilen die Actionborder-Höhe über `flex: 1 1 0` gleichmäßig auf. Die Beschriftungen sowie der Räume-Button verwenden `16px`, Uppercase und eine rechts-unten Ausrichtung; der Räume-Button füllt den `.rooms`-Bereich aus.
- Details zur All-Ansicht und ihrer aufklappbaren Geräteliste: [All](all.md).
