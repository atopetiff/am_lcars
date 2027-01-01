# Hausübersicht

- Neue klickbare Etagenübersicht nach der hochgeladenen LCARS-Vorlage: [floor-designs.html](../../components/floor-designs.html).
- Die drei früheren Entwürfe und die Schiffsanzeigen entfallen. Das zentrale Schiffsdisplay wird durch ein Grid der Räume ersetzt.
- Links oben steht Status/Log, links unten die abgesetzte Gruppe mit Außentemperatur und Außenluftfeuchtigkeit; innen und extern sind über die vorhandenen Gruppen- und Entity-Beschriftungen unterschieden.
- Jede Raumkachel zeigt dauerhaft Temperature und Humidity. Der Default zeigt Licht und Schalter; die untere Rahmenleiste schaltet zwischen Licht, Climate, Cover und Music.
- Der obere Rahmen ist etwa 20px dünn. Unten im mittleren Balken sitzt der Schalter für den Alarmmodus; der untere Rahmen ist dicker und enthält die Alarm-Elbows.
- Viewport-Simulation für iPhone 12 Hochformat, Raspberry Pi 7 Zoll Querformat und kleine Desktopansicht; auf schmalen Displays wird nur die ausgewählte Raumkachel gezeigt.
- Darstellung als eigenständige HTML-Datei ohne externe Ressourcen mit den bereits definierten Komponenten aus [dashboard.js](../../components/dashboard.js), [dashboard.css](../../components/dashboard.css) und [index.html](../../index.html); JavaScript, CSS und die Antonio-Schrift sind eingebettet, keine Runtime-Änderungen. Exakte Labels bleiben offen.
