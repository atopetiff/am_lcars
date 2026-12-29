# Strategie-Editor

- Der Editor wird über `getConfigElement()` hinter dem Dashboard-Bearbeiten-Schalter bereitgestellt.
- Allgemeine Gruppe:
  - `base_height_input`: Base Height Input, Standardwert `45px`
  - `base_height_sensor`: Base Height Sensor, Standardwert `30px`
  - `absolute_fullscreen`: Absoluter Fullscreen, Standardwert `true`
- Alarm-Gruppe:
  - `alarm_color`: Alarmfarbe für RedAlert-Button, Elbow und rechten Rahmen, Standardwert `#cc0000` als Farbfeld
- Gruppe `Raumfarben (global)`:
  - `color1`: Standard `#cc6699`
  - `color2`: Standard `#cc99cc`
  - `color3`: Standard `#9999ff`
  - `color4`: Standard `#9999cc`
  - `color_overwrite`: Boolean, Standard `false`; bei `true` haben die globalen Farben immer Vorrang vor dem Raum-Helper
- Die vier Raumfarben werden als Farbfelder angeboten. Das Setzen eines Standardwerts entfernt den Config-Eintrag.
- Änderungen werden als `config-changed` an Home Assistant gemeldet.
- Die Werte werden an die Raumkarte weitergereicht; Höhen werden als CSS-Variablen, Farben als Raumvariablen und `alarm_color` an Alarm-Karte und Rahmen verwendet.
