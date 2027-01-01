# Sensor-Grid

- Sensor-Karten in Control, Config und später All erhalten `caps` aus der Editor-Option `sensor_caps`: `true` = Capped, `false` = Non-Capped (Standard).
- Der Raum-`.grid` und das Info-Grid der Config-Ansicht verwenden ebenfalls `sensor_caps`, sofern kein explizites `grid_caps` gesetzt ist. `grid_caps` ist ein optionaler Grid-Override.
- `grid_as_sensor` und `color_overwrite` werden ebenfalls in Control und Config gemeinsam verwendet.
- Sensor, Temperature, Humidity und Binary Sensor rendern ihre jeweils passende Variante.
- `volatile_organic_compounds` und `volatile_organic_compounds_parts` verwenden die VOC-Karte, `carbon_dioxide` die CO2-Karte und `aqi` beziehungsweise `air_quality` die AQI-Karte.
- VOC, CO2 und AQI unterstützen Capped und Non-Capped mit ihrer jeweiligen Rot-nach-Grün-Farbskala.
- `grid_as_sensor: false` (Standard) behält die normale Domain-Zuordnung bei.
- `grid_as_sensor: true` verwendet für Domains außer `sensor` und `binary_sensor` die generische Sensor-Karte `am-lcars-sensor-card`; diese Grid-Option hat auch bei Number/Helper und Slider-Labels Vorrang. Außerhalb des Grids bleibt das Slider-Mapping aktiv.
- Sensor und Binary Sensor behalten auch bei `grid_as_sensor: true` ihre spezialisierten Karten.
- Andere Komponenten und die übrigen Raumsegmente behalten ihre Standarddarstellung.
- Die Standardvariante der Einzelkomponenten bleibt bei direkter Verwendung mit `caps: true` beziehungsweise ohne Konfiguration unverändert; Raum-Karten setzen `caps` über `sensor_caps`.
- `number` und `input_number` sowie Entities mit `lcars_sensor_slider`, `lcars_slider`, `slider` oder `lcars_slider_min_…`/`lcars_slider_max_…` verwenden `am-lcars-slider-card`. Die eigenständige Slider-Sensor-Komponente bleibt unverändert.
