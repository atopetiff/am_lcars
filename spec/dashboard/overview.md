# Hausübersicht

- Übersicht aller Räume im LCARS-„Ship-Overview“-Stil.
- Klickbare, noch nicht finalisierte Entwürfe für responsive Etagenlayouts: [floor-designs.html](../../components/floor-designs.html).
- Ritos-orientierte Navigation mit großen linken Navigationsblöcken, Titelbalken und Inhaltsbereich; Referenz: [Project RITOS](https://www.mewho.com/ritos/) und [PiRitos](https://github.com/monkeymademe/piritos).
- Darstellung ausschließlich mit den bereits definierten Dashboard-Komponenten aus [dashboard.js](../../components/dashboard.js), [dashboard.css](../../components/dashboard.css) und [index.html](../../index.html); keine neuen Sensor- oder Frame-Komponenten.
- Temperature, Humidity, Switch, Climate, Cover, Binary Sensor und Alarm werden mit den vorhandenen Renderern und Stilklassen gezeigt; interne und externe Sensoren sind über die vorhandenen Gruppen- und Entity-Beschriftungen unterschieden.
