# All-Ansicht

- Pro Raum wird die Ansicht `room-<area_id>-all` mit der Karte `custom:am-lcars-room-all` erzeugt. Die Karte erbt Layout, Entity-Auswahl, Karten, Raumfarben, Alarme und Fine-Grained-Updates von `AmLcarsRoom`.
- Das Layout verwendet `leftWidth: 300px`, `showGraph: false` und `contentHeight: 2fr` analog zur Vorlage. Das Content-Bereich enthält die Gruppen Helpers, Config, Scenes, Scripts, Automations und Devices; das Info-Grid bleibt verfügbar.
- Helpers, Config, Scenes, Scripts und Automations enthalten die nicht einem Gerät des Raums zugeordneten Raum-Entities. Config-Entities werden über `Config`, `Lcars_config` oder `HiddenButton` gruppiert; Scenes, Scripts und Automations werden über ihre Domain getrennt.
- Devices enthält alle Geräte mit `area_id` des Raums. Die Entities eines Geräts werden über `device_id` ausgewählt; Entities ohne passendes Raumgerät bleiben in den Gruppen oben. Geräte-Entities werden nicht zusätzlich im Info-Grid angezeigt, sondern nur in der aufklappbaren Geräteliste.
- Jedes Gerät hat zwei getrennte Buttons: **Aufklappen/Zuklappen** und den Gerätenamen als direkten Sprung. Der direkte Sprung navigiert zu `/config/devices/device/<device_id>`.
- Im zugeklappten Zustand werden keine Entity-Karten für das Gerät erzeugt und der Entity-Container ist hidden. Beim ersten Aufklappen werden nur die Entities dieses Geräts als Karten erzeugt; ein leeres Gerät zeigt `Keine Entities`.
- Geöffnete Geräte werden in `_expandedDevices` gespeichert und nach einem vollständigen Rerender wieder geöffnet. Andere Geräte bleiben zugeklappt; Fine-Grained-Entity-Updates verändern den Aufklappzustand nicht.
- Die Navigation Control/Config/All/Statistik steht direkt in `.actionborder`. All ist aktiv mit Raumfarbe 1, die übrigen Ansichten mit Raumfarbe 3; Text ist Schwarz, Buttons haben keine Rundungen und teilen die Höhe gleichmäßig auf.
- Sensor-Karten in der All-Ansicht verwenden dieselbe `sensor_caps`- und `grid_caps`-Logik wie Control und Config.
