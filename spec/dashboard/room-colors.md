# Raumfarben

- Pro Design werden maximal vier Farben verwendet. Das Standardschema ist Voyager: `color1` `#cc6699`, `color2` `#cc99cc`, `color3` `#9999ff`, `color4` `#9999cc`.
- Ein dem Raum zugeordneter Texthelfer mit dem Label `LCARS_color` liefert die Raumfarben als `Raumfarbe1,Raumfarbe2,Raumfarbe3,Raumfarbe4`. Labels werden case-insensitive verglichen; Leerzeichen um die Werte werden ignoriert.
- Auflösungsreihenfolge: Bei `color_overwrite: true` immer die globale Config. Andernfalls die erste gültige `LCARS_color`-Entität des Raums. Bei fehlendem oder ungültigem Helper die globale Config; fehlende globale Werte werden mit den Voyager-Defaults ergänzt.
- Die globale Editor-Gruppe `Raumfarben (global)` enthält die Farbfelder `color1` bis `color4` und den Boolean `color_overwrite` (Standard `false`). `room_color_1` bis `room_color_4` und `room_color_overwrite` werden als Aliase akzeptiert.
- `color1`: Aktivzustand der Controls und Titelende. `color2`: Header, Actionborder sowie inaktive Alarm-Buttons, Elbow und rechter Rahmen. `color3`: Inaktivzustand der Controls, Raum-Navigation. `color4`: Footer und Infoborder.
- Der Räume-Button und die Control/Config/Statistik/All-Navigation verwenden `16px`, Uppercase und eine rechts-unten ausgerichtete Beschriftung; der Räume-Button füllt den `.rooms`-Bereich aus.
- Änderungen am Helper-State aktualisieren die CSS-Farbvariablen, ohne die Raumkarte vollständig neu zu rendern.
