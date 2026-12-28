class AmLcarsDashboardStrategy extends HTMLElement {
  static async generate(config = {}, hass) {
    const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    const areas = Object.values(hass.areas || {});
    const segment = document.location.pathname.split('/').filter(Boolean)[0];
    const base = segment ? `/${segment}` : '/lovelace';
    const floorPath = floor => `floor-${floor.floor_id}`;
    const views = [
      {
        title: 'Etagen',
        path: 'home',
        icon: 'mdi:home',
        cards: floors.length
          ? floors.map(floor => ({
              type: 'shortcut',
              label: floor.name,
              icon: floor.icon || 'mdi:floor-plan',
              tap_action: {
                action: 'navigate',
                navigation_path: `${base}/${floorPath(floor)}`
              }
            }))
          : [{ type: 'markdown', content: 'Keine Etagen vorhanden.' }]
      }
    ];

    for (const floor of floors) {
      const rooms = areas
        .filter(area => area.floor_id === floor.floor_id)
        .sort((a, b) => a.name.localeCompare(b.name, 'de'));
      views.push({
        title: floor.name,
        path: floorPath(floor),
        icon: floor.icon || 'mdi:floor-plan',
        cards: [
          {
            type: 'markdown',
            content: rooms.length
              ? rooms.map(room => `- ${room.name}`).join('\n')
              : 'Keine Räume auf dieser Etage.'
          }
        ]
      });
    }

    return {
      title: config.title || 'LCARS',
      views
    };
  }
}

customElements.define('ll-strategy-dashboard-am-lcars-strategy', AmLcarsDashboardStrategy);

window.customStrategies = window.customStrategies || [];
if (!window.customStrategies.some(entry => entry.type === 'am-lcars-strategy')) {
  window.customStrategies.push({
    type: 'am-lcars-strategy',
    strategyType: 'dashboard',
    name: 'AM LCARS Strategy',
    description: 'LCARS Dashboard für Home Assistant mit Hausübersicht und Raumansichten.',
    documentationURL: 'https://github.com/atopetiff/am_lcars'
  });
}
