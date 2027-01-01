# Home-Assistant-Entities als Slider

- `number` und `input_number` werden automatisch mit `am-lcars-slider-card` dargestellt.
- Das Label `lcars_sensor_slider`, `lcars_slider` oder `slider` sowie Labels mit Präfix `lcars_slider_min_` oder `lcars_slider_max_` aktivieren ebenfalls die Slider-Karte.
- `min`, `max` und `step` werden aus den State-Attributen der HA-Entity gelesen; falls sie dort fehlen, aus den Registry-Optionen beziehungsweise Entity-Feldern. Fehlende Werte fallen auf `0`, `100` und einen aus dem Bereich abgeleiteten Schritt zurück.
- `number` und `input_number` öffnen bei einer Änderung `number.set_value` beziehungsweise `input_number.set_value`; Light und Fan behalten ihre bisherigen Services.
- Slider-Labels an nicht editierbaren Entities wie Sensors werden als deaktivierte, nur lesbare Slider dargestellt.
