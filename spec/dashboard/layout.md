# Raumlayout

- Die Raumkarte nutzt den verfügbaren Platz und hat `overflow: hidden`.
- Scrollen erfolgt in `.graph`, `.grid` (Info-Grid) und `.content` (Control-Bereich).
- Control-Segmente und Climate-Karten haben `flex-shrink: 0` und `max-height: none`, damit mehrere Climate-Entitäten möglich sind.
- Elemente in Grid und Control haben `max-width: 100%` und `min-width: 0`, damit sie niemals breiter als ihr Parent werden.
- `.actionborder` kann bei zu vielen Navigationselementen zusätzlich scrollen. Die View-Buttons für Control, Config, Statistik und All sind direkte Flex-Kinder; All steht unten ohne Rundung und feste Höhe; `flex: 1 1 0` verteilt die verfügbare Höhe gleichmäßig. Ihre Beschriftungen sowie der Räume-Button verwenden `16px`, Uppercase und eine rechts-unten Ausrichtung. Der Räume-Button füllt den `.rooms`-Bereich aus.
- Responsive Layout wie in der Vorlage: breakpoint `450px` für Graph/Grid-Aufteilung und `550px` für das Tablet-Layout.
- Stacking: `Content` hat `z-index: 90`; `Grid` und `Graph` haben `z-index: 1`.
- `absolute_fullscreen` Standardwert: `true`.
- Fullscreen: `position: fixed`, `100vw` und `100vh`.
- Nicht-Fullscreen: Höhe `calc(100vh - var(--header-height))` und Breite unter Berücksichtigung der Sidebar.
- Sidebar-Breite: `--ha-sidebar-width` mit Fallback auf `--mdc-drawer-width`; damit werden eingeklappte und ausgeklappte Sidebar-Zustände berücksichtigt.
