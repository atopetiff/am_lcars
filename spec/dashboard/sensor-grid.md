# Sensor-Grid

- Der Raum-`.grid` erhält `caps` aus der Editor-Option `grid_caps`; dasselbe gilt für das Info-Grid der Config-Ansicht.
- `grid_as_sensor` und `color_overwrite` werden ebenfalls in Control und Config gemeinsam verwendet.
- `grid_caps: false` (Standard) verwendet die Non-Capped-Variante; `grid_caps: true` verwendet die Capped-Variante.
- Sensor, Temperature, Humidity und Binary Sensor rendern ihre jeweils passende Variante.
- `volatile_organic_compounds` und `volatile_organic_compounds_parts` verwenden die VOC-Karte, `carbon_dioxide` die CO2-Karte und `aqi` beziehungsweise `air_quality` die AQI-Karte.
- VOC, CO2 und AQI unterstützen Capped und Non-Capped mit ihrer jeweiligen Rot-nach-Grün-Farbskala.
- `grid_as_sensor: false` (Standard) behält die normale Domain-Zuordnung bei.
- `grid_as_sensor: true` verwendet für Domains außer `sensor` und `binary_sensor` die generische Sensor-Karte `am-lcars-sensor-card`.
- Sensor und Binary Sensor behalten auch bei `grid_as_sensor: true` ihre spezialisierten Karten.
- Andere Komponenten und die übrigen Raumsegmente behalten ihre Standarddarstellung.
- Die Standardvariante der Einzelkomponenten bleibt mit `caps: true` beziehungsweise ohne Konfiguration unverändert.
- Der vorhandene Slider-Sensor ohne Caps bleibt eine eigene Komponentenvariante; für ihn wird keine neue Entitätszuordnung erfunden.
