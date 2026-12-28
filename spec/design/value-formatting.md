# Wertformatierung

- Numerische Werte verwenden die `display_precision` aus der Home-Assistant-Entity-Registry.
- Falls keine Precision vorhanden ist, wird auf zwei Nachkommastellen gerundet.
- Nichtnumerische States bleiben unverändert.
- Service-Werte werden nicht durch die Anzeigeformatierung verändert.
