# Raumlayout

- Die Raumkarte nutzt den verfügbaren Platz und hat `overflow: hidden`.
- Scrollen erfolgt nur in `.grid` (Info-Grid) und `.content` (Control-Bereich).
- `.actionborder` kann bei zu vielen Navigationselementen zusätzlich scrollen.
- `absolute_fullscreen` Standardwert: `true`.
- Fullscreen: `position: fixed`, `100vw` und `100vh`.
- Nicht-Fullscreen: Höhe `calc(100vh - var(--header-height))` und Breite unter Berücksichtigung der Sidebar.
- Sidebar-Breite: `--ha-sidebar-width` mit Fallback auf `--mdc-drawer-width`; damit werden eingeklappte und ausgeklappte Sidebar-Zustände berücksichtigt.
