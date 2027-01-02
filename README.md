# am_lcars — LCARS Haus Dashboard

[![In Home Assistant öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=atopetiff&repository=am_lcars&category=plugin)

Eigenständige Web-App (HTML/JS) und Home-Assistant-Dashboard-Strategy im **LCARS-Look (Star Trek TNG / Voyager)**.

## Home Assistant / HACS

Das Repository ist für den Home-Assistant-Marketplace beziehungsweise HACS paketiert:

- `hacs.json` im Repository-Root
- Strategy und Module in `dist/`
- Installation nach `www/community/am_lcars/`
- Mindestversion: Home Assistant `2026.5` (Shortcut-Karte)

### Installation per Button

Klicke auf **In Home Assistant öffnen** oben in dieser README und bestätige das Repository als Custom Repository.

### Manuelle Installation über HACS

1. In Home Assistant **HACS** öffnen.
2. **Custom repositories** auswählen.
3. Repository-URL `https://github.com/atopetiff/am_lcars` hinzufügen.
4. Typ **Dashboard / Plugin** auswählen und installieren.

### Ressource

`/local/community/am_lcars/am_lcars.js` als `module`.

Die Entry-Datei lädt weitere Module über relative Pfade. Beim manuellen Kopieren müssen daher alle Dateien aus `dist/` einschließlich `dist/components/` nach `www/community/am_lcars/` kopiert werden.

### Dashboard-Strategy

```yaml
strategy:
  type: custom:am-lcars-strategy
```

### Benötigte Home-Assistant-Daten

- Etagen in **Einstellungen → Bereiche & Zonen** anlegen
- Räume als Areas anlegen und jeder Area die Etage zuweisen

## Aktuelle Strategy

- Startseite mit `group_by_floors`: deaktiviert zeigt die Übersicht alle Räume, aktiviert Etagen als Shortcut-Kacheln mit eigenen Etagenansichten
- `start_floor` wählt die Etage, die als erste View und damit als Startseite des Dashboards verwendet wird; ohne Auswahl bleibt die Übersicht die Startseite
- Klick auf eine Etage öffnet die zugehörige Etagenansicht; Etagenansicht listet Räume als klickbare Shortcut-Kacheln
- Räume ohne zugeordnete oder existierende Etage werden unter `Ohne Etage` geführt
- Jeder Raum öffnet eine eigene Raumseite
- Raum-Control-View mit wiederverwendbaren Entity-Karten
- Raum-Config-View mit denselben Karten, Config-Gruppen und optionaler Scheduler Card (nur bei installierter `scheduler-card` aktivierbar)
- All-View mit allen Raum-Entities: nicht speziellierte Entities in Helpers, Scenes, Scripts, Automations oder der aufklappbaren Geräteliste; Control-/Config-Speziallabels werden gruppiert im Grid angezeigt. Aufklappbare Geräte verwenden einen LCARS-Rahmen mit Elbows; der Gerätename bietet den direkten Sprung zu `/config/devices/device/<id>`
- Statistik-View mit History-/Logbook-Sprüngen und optionaler Plotly-Darstellung (`use_plotly_card`, nur bei installierter `plotly-graph`); Diagramme für Climate, Batteries, Luftqualität, VOC und CO2
- Direkte Navigation zwischen Control, Config, Statistik und All sowie der Räume-Button mit `16px`-Uppercase-Beschriftungen rechts unten; der Räume-Button füllt seinen Bereich und die Ansichten nutzen Raumfarben für aktive und inaktive Zustände
- Feingranulare Updates: nur geänderte Entity-Karten und deren geänderte DOM-Werte
- Konfigurationsdialog über Dashboard-Bearbeiten mit `base_height_input` (Standard `45px`), `base_height_sensor` (Standard `30px`), `alarm_color` (Standard `#cc0000`), `group_by_floors` (Standard `false`), `start_floor` sowie den globalen Raumfarben `color1`–`color4` und `color_overwrite`
- Globaler `sensor_caps`-Schalter für Capped/Non-Capped-Sensoren in Control, Config und All; `grid_caps` bleibt optionaler Grid-Override. `number`, `input_number` und Slider-Labels verwenden die LCARS-Slider-Komponente mit Min, Max und Step aus der HA-Entity
- Separater All-Grid-Overwrite `all_grid_as_sensor` (Standard `false`): Nicht-Sensoren werden im All-Grid nur bei aktiviertem Schalter als Sensor dargestellt, unabhängig von `grid_as_sensor`
- Kiosk Mode über `input_boolean.lcars_kiosk` für `hide_header` (Fallback `false`)
- Absoluter Fullscreen (Standard `true`) mit Sidebar-Breitenberücksichtigung im nicht-fullscreen Modus
- Responsive Raumlayout mit Graph-/Grid-Scrolling und Breakpoints bei `450px` und `550px`
- HA-eigene Entitätsicons über `ha-state-icon`, einschließlich Standard- und Helper-Icons; numerische Anzeigen mit der `display_precision` der Entität
- Mehrere Climate-Entitäten im Control-Bereich ohne Höhenbegrenzung
- Alarm-Buttons für `YellowAlert` und `RedAlert` inkl. Elbow, rechtem Rahmen und konfigurierbarer Alarmfarbe
- Vier Raumfarben pro Design über `LCARS_color`-Texthelfer, globale Config als Fallback und optionalen Overwrite; Voyager-Default `#cc6699,#cc99cc,#9999ff,#9999cc`
- Segmente werden über Labels befüllt (`licht`, `thermostat`, `cover`, `mediaplayer`, `info`, …)

## Sensor-Farbskalen und Slider-Bereiche

Die folgenden Werte sind Orientierungen für die Anzeige, keine Gesundheitsdiagnose. Externe Quellen und eigene Projektvorgaben sind ausdrücklich getrennt gekennzeichnet. Light-/Fan-Slider verwenden `0–100%`; HA-Number-/Input-Number- und Slider-Label-Entities verwenden `min`, `max` und `step` der HA-Entity.

### Temperature

**Farbskala:** Projektvorgabe gemäß [Temperature-Spec](spec/components/temperature/scale.md).

| Temperaturbereich | Farbe |
|---|---|
| &lt;0 °C | Weiß `#FFFFFF` |
| 0–&lt;5 °C | Eisblau sehr hell `#E6F7FF` |
| 5–&lt;10 °C | Eisblau `#BFEFFF` |
| 10–&lt;14 °C | Blau `#5AA9FF` |
| 14–&lt;16 °C | Hellgelb `#FFF3A0` |
| 16–&lt;18 °C | Gelb `#FFD54A` |
| 18–&lt;21 °C | Grün `#66BB6A` |
| 21–&lt;23 °C | Dunkelgelb `#B8860B` |
| 23–&lt;26 °C | Orange `#FF9800` |
| 26–&lt;30 °C | Rot `#F44336` |
| 30–&lt;35 °C | Hellviolett `#C99CFF` |
| &gt;=35 °C | Violett `#8E44AD` |

**Slider:** Die Temperature-Karte hat keine Slider-Komponente und daher keine Slider-Min-/Max-Werte.

### Humidity

**Farbskala:** Projektvorgabe gemäß [Humidity-Spec](spec/components/humidity/scale.md).

| Luftfeuchte | Farbe |
|---|---|
| &lt;30 % | Rot `#F44336` |
| 30–&lt;40 % | Gelb `#FFD54A` |
| 40–&lt;45 % | Hellgrün `#B9F6CA` |
| 45–60 % | Grün `#66BB6A` |
| &gt;60–70 % | Grünblau `#4DB6AC` |
| &gt;70 % | Blau `#5AA9FF` |

**Slider:** Minimum `0 %`, Maximum `100 %` — Projektvorgabe gemäß [Humidity-Slider-Spec](spec/components/humidity/slider.md).

### VOC

**Device Classes:** `volatile_organic_compounds` und `volatile_organic_compounds_parts`.

**Masse-Skala (`µg/m³`):** Orientierung gemäß [EASLAB TVOC](https://easlab.com/iaqref.htm); `mg/m³`-Werte werden für die Farbberechnung in `µg/m³` umgerechnet.

| VOC-Bereich | Farbe |
|---|---|
| &lt;300 µg/m³ | Grün `#66BB6A` |
| 300–&lt;500 µg/m³ | Gelb `#FFD54A` |
| 500–&lt;1000 µg/m³ | Orange `#FF9800` |
| 1000–&lt;3000 µg/m³ | Rot `#F44336` |
| &gt;=3000 µg/m³ | Dunkelrot `#7B1F3A` |

**Verhältnis-Skala (`ppb`/`ppm`):** Orientierung gemäß [ATMO Sensor Thresholds](https://support.atmotube.com/en/articles/10450324-sensor-thresholds). Die Werte sind gerätespezifisch und nicht direkt mit der Masse-Skala gleichzusetzen.

| ppb-Bereich | ppm-Bereich | Farbe |
|---|---|---|
| &lt;88 ppb | &lt;0.088 ppm | Grün `#66BB6A` |
| 88–&lt;262 ppb | 0.088–&lt;0.262 ppm | Gelb `#FFD54A` |
| 262–&lt;661 ppb | 0.262–&lt;0.661 ppm | Orange `#FF9800` |
| 661–&lt;2201 ppb | 0.661–&lt;2.201 ppm | Rot `#F44336` |
| &gt;=2201 ppb | &gt;=2.201 ppm | Dunkelrot `#7B1F3A` |

**Slider:** Minimum `0`; Maximum `3000 µg/m³`, `3000 ppb` oder `3 ppm` — Projektumsetzung der Anzeige, auf den jeweiligen Skalenbereich begrenzt.

**Hinweis:** [US EPA](https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality) weist darauf hin, dass keine bundeseinheitlich verbindlichen VOC-Grenzwerte für Nicht-Industriemessungen bestehen.

### CO2

**Device Class:** `carbon_dioxide` mit `ppm`.

**Farbskala:** Orientierung gemäß [MDPI-CO2-Review](https://www.mdpi.com/2076-3298/8/11/125) und [ATMO Sensor Thresholds](https://support.atmotube.com/en/articles/10450324-sensor-thresholds).

| CO2-Bereich | Farbe |
|---|---|
| &lt;1000 ppm | Grün `#66BB6A` |
| 1000–&lt;1500 ppm | Gelb `#FFD54A` |
| 1500–&lt;2500 ppm | Orange `#FF9800` |
| &gt;=2500 ppm | Rot `#F44336` |

**Slider:** Minimum `0 ppm`, Maximum `4000 ppm` — Projektumsetzung der Anzeige.

[ASHRAE](https://www.ashrae.org/file%20library/about/position%20documents/pd-on-indoor-carbon-dioxide-english.pdf) beschreibt CO2 vor allem als Lüftungsindikator, nicht als alleinigen Luftqualitätsnachweis.

### Luftqualität / AQI

**Device Class:** `aqi` (optional `air_quality` als Alias).

**Farbskala:** Offizielle US-AQI-Kategorien gemäß [AirNow AQI Basics](https://www.airnow.gov/aqi/aqi-basics/) und [US EPA](https://www.epa.gov/wildfire-smoke-course/communicating-air-quality-conditions-air-quality-index).

| AQI-Bereich | Kategorie | Farbe |
|---|---|---|
| 0–50 | Good | Grün `#66BB6A` |
| 51–100 | Moderate | Gelb `#FFD54A` |
| 101–150 | Unhealthy for Sensitive Groups | Orange `#FF9800` |
| 151–200 | Unhealthy | Rot `#F44336` |
| 201–300 | Very Unhealthy | Lila `#C99CFF` |
| 301+ | Hazardous | Maroon `#8E44AD` |

**Slider:** Minimum `0 AQI`, Maximum `500 AQI` — Anzeige entsprechend der US-AQI-Skala; Werte werden begrenzt. Textzustände werden auf repräsentative AQI-Werte abgebildet.

### Übrige Sensor-Karten

- Generischer Sensor und Binary Sensor haben keine Farbskala und keinen Skalen-Slider.
- Slider Sensor hat ausdrücklich **keine Farbskala**. Sein Demo-Slider verwendet Minimum `0` und Maximum `100` — Projektvorgabe gemäß [Slider-Sensor-Spec](spec/components/slider-sensor/slider.md). Konfigurierte Slider-Entities verwenden stattdessen `am-lcars-slider-card` mit Min, Max und Step aus Home Assistant.

## Mockup-Ziel

- **Hausübersicht („Ship Overview")**: Deckplan-artiges Raster aller Räume als Kacheln mit Status (Temperatur, Leistung, aktive Entitäten)
- **Raum-Detailansicht mit 4 Tabs**:
  - **Steuerung** — Schalter der Raum-Entitäten nach `spec/switch-*`
  - **Config** — Raumzuordnung (Area), Labels, Szenen, Automationen
  - **Statistik** — Historie aller Entitäten des Raums (Energie, Temperatur, …)
  - **All** — vollständige Liste aller Entitäten mit gruppiertem Speziallabel-Grid, aufklappbarer Geräteliste und Direktsprung zu den Geräten
- **Entitäten-Laden kombiniert**: über Raumzuordnung (`area`) **und** Labels aus Home Assistant

## Technik

- Reines HTML/CSS/JS als native ES-Module, keine Build-Tools
- `dist/am_lcars.js` lädt die Module über relative Pfade wie die Vorlage
- Anbindung an die Home-Assistant-API (geplant — aktuell Demo-Daten im Mockup)
- LCARS-Farbschema: Orange `#FF9C00`, Lila, Beige, Schwarz

## Struktur

- `index.html` — kompletter Mockup auf Basis von `spec/` (in Browser öffnen)
- `dist/am_lcars.js` — Entry/Loader mit relativen Imports
- `dist/components/` — eine Moduldatei pro Komponente
- `dist/core.js` — gemeinsame Helpers und Styles
- `dist/room.js` — Raumlayout, Label-Segmente und Domain-Auswahl
- `dist/room-all.js` — All-Ansicht mit aufklappbarer Geräteliste
- `dist/strategy.js` — Dashboard-Strategy
- `dist/Antonio.woff2` — Antonio-Schrift
- `hacs.json` — Marketplace-Manifest
- `COLORS.md` — Farbschemata der Vorlage

## Requirements

Atomic Requirements, gruppiert nach Dashboard, Design und Komponenten: [`spec/`](spec/).

Component Mockups: [`components/`](components/).

## Status

Die initiale Strategy zeigt Etagen und deren Räume.
Der Mockup basiert auf der Atomic Specification in `spec/`.
Die Home-Assistant-API-Anbindung folgt später.
