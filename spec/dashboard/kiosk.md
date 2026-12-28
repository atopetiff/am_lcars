# Kiosk Mode

- Einziger hardcodierter Schalter: `input_boolean.lcars_kiosk`
- `kiosk_mode.hide_header` wird reaktiv über `states("input_boolean.lcars_kiosk") == "on"` ausgewertet
- Ist die Entität nicht vorhanden, ergibt die Auswertung `false`
- `kiosk_mode.hide_sidebar` bleibt wie in der Vorlage `false`
