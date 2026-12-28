# am_lcars — LCARS Haus Dashboard

Eigenständige Web-App (HTML/JS) für Home Assistant im **LCARS-Look (Star Trek TNG / Voyager)**.

## Ziel

- **Hausübersicht („Ship Overview")**: Deckplan-artiges Raster aller Räume als Kacheln mit Status (Temperatur, Leistung, aktive Entitäten)
- **Raum-Detailansicht mit 4 Tabs**:
  - **Steuerung** — Schalter, Helligkeits-/Temperatur-Regler der Raum-Entitäten
  - **Config** — Raumzuordnung (Area), Labels, Szenen, Automationen
  - **Statistik** — Historie aller Entitäten des Raums (Energie, Temperatur, …)
  - **Entitäten** — vollständige Liste aller Entitäten mit Status
- **Entitäten-Laden kombiniert**: über Raumzuordnung (`area`) **und** Labels aus Home Assistant

## Technik

- Reines HTML/CSS/JS, keine Build-Tools
- Anbindung an die Home-Assistant-API (geplant — aktuell Demo-Daten im Mockup)
- LCARS-Farbschema: Orange `#FF9C00`, Lila, Beige, Schwarz

## Struktur

- `lcars-components.html` — Komponenten-Demo (aktuell: LCARS-Schalter, in Browser öffnen)

Design wird komponentenweise definiert (zuerst Steuerelemente, Gesamtdesign später).

## Requirements

Atomic Requirements: [`spec/`](spec/).

## Status

Mockup-Phase: Design und Ansichten werden entworfen und abgestimmt, bevor die
Home-Assistant-API-Anbindung folgt.
