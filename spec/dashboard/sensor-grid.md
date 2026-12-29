# Sensor-Grid

- Der Raum-`.grid` verwendet für `sensor`- und `binary_sensor`-Entitäten `caps: false`.
- Sensor, Temperature, Humidity und Binary Sensor rendern dort ihre Non-Capped-Variante.
- Andere Komponenten und die übrigen Raumsegmente behalten ihre Standarddarstellung.
- Die Standardvariante der Einzelkomponenten bleibt mit `caps: true` beziehungsweise ohne Konfiguration unverändert.
- Der vorhandene Slider-Sensor ohne Caps bleibt eine eigene Komponentenvariante; für ihn wird keine neue Entitätszuordnung erfunden.
