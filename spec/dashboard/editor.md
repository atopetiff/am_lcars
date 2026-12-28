# Strategie-Editor

- Der Editor wird über `getConfigElement()` hinter dem Dashboard-Bearbeiten-Schalter bereitgestellt.
- Optionsschlüssel:
  - `base_height_input`: Base Height Input, Standardwert `45px`
  - `base_height_sensor`: Base Height Sensor, Standardwert `30px`
- `absolute_fullscreen`: Absoluter Fullscreen, Standardwert `true`
- Änderungen werden als `config-changed` an Home Assistant gemeldet.
- Die Werte werden an die Raumkarte weitergereicht und dort als CSS-Variablen für Input- und Sensorhöhen verwendet.
