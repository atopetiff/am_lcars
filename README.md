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

### Dashboard-Strategy

```yaml
strategy:
  type: custom:am-lcars-strategy
```

### Benötigte Home-Assistant-Daten

- Etagen in **Einstellungen → Bereiche & Zonen** anlegen
- Räume als Areas anlegen und jeder Area die Etage zuweisen

## Aktuelle Strategy

- Startseite mit allen Etagen als Shortcut-Kacheln
- Klick auf eine Etage öffnet die zugehörige Etagenansicht
- Etagenansicht listet Räume als klickbare Shortcut-Kacheln
- Jeder Raum öffnet eine eigene Raumseite
- Raum-Control-View mit wiederverwendbaren Entity-Karten
- Segmente werden über Labels befüllt (`licht`, `thermostat`, `cover`, `mediaplayer`, `info`, …)

## Mockup-Ziel

- **Hausübersicht („Ship Overview")**: Deckplan-artiges Raster aller Räume als Kacheln mit Status (Temperatur, Leistung, aktive Entitäten)
- **Raum-Detailansicht mit 4 Tabs**:
  - **Steuerung** — Schalter der Raum-Entitäten nach `spec/switch-*`
  - **Config** — Raumzuordnung (Area), Labels, Szenen, Automationen
  - **Statistik** — Historie aller Entitäten des Raums (Energie, Temperatur, …)
  - **Entitäten** — vollständige Liste aller Entitäten mit Status
- **Entitäten-Laden kombiniert**: über Raumzuordnung (`area`) **und** Labels aus Home Assistant

## Technik

- Reines HTML/CSS/JS ohne externe Build-Dependencies
- `dist/am_lcars.js` wird aus den Einzeldateien in `src/` gebündelt
- Anbindung an die Home-Assistant-API (geplant — aktuell Demo-Daten im Mockup)
- LCARS-Farbschema: Orange `#FF9C00`, Lila, Beige, Schwarz

## Struktur

- `index.html` — kompletter Mockup auf Basis von `spec/` (in Browser öffnen)
- `src/components/` — eine Source-Datei pro Komponente
- `src/room.js` — Raumlayout, Label-Segmente und Domain-Auswahl
- `src/strategy.js` — Dashboard-Strategy
- `scripts/build.js` — erzeugt `dist/am_lcars.js` mit `node scripts/build.js`
- `dist/` — gebündelte HACS-Datei und Antonio-Schrift
- `hacs.json` — Marketplace-Manifest
- `COLORS.md` — Farbschemata der Vorlage

## Requirements

Atomic Requirements, gruppiert nach Dashboard, Design und Komponenten: [`spec/`](spec/).

Component Mockups: [`components/`](components/).

## Status

Die initiale Strategy zeigt Etagen und deren Räume.
Der Mockup basiert auf der Atomic Specification in `spec/`.
Die Home-Assistant-API-Anbindung folgt später.
