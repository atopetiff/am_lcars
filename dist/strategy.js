import { amDefaultBaseHeightInput, amDefaultBaseHeightSensor } from './core.js';

class AmLcarsDashboardStrategy extends HTMLElement {
  static async generate(config = {}, hass) {
    const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    const areas = Object.values(hass.areas || {});
    const segment = document.location.pathname.split('/').filter(Boolean)[0];
    const base = segment ? `/${segment}` : '/lovelace';
    const floorPath = floor => `floor-${floor.floor_id}`;
    const roomPath = area => `room-${area.area_id}`;
    const baseHeightInput = Number(config.base_height_input) || amDefaultBaseHeightInput;
    const baseHeightSensor = Number(config.base_height_sensor) || amDefaultBaseHeightSensor;
    const absoluteFullscreen = config.absolute_fullscreen ?? true;
    const roomCard = (room, view = 'control') => ({
      type: view === 'config'
        ? 'custom:am-lcars-room-config'
        : view === 'all' ? 'custom:am-lcars-room-all'
        : view === 'stats' ? 'custom:am-lcars-room-stats' : 'custom:am-lcars-room',
      ...(view !== 'control' ? { view } : {}),
      room: room.name,
      area_id: room.area_id,
      floor_id: room.floor_id,
      basepath: base,
      base_height_input: baseHeightInput,
      base_height_sensor: baseHeightSensor,
      dashboardConfig: { ...config, absolute_fullscreen: absoluteFullscreen }
    });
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
        cards: rooms.length
          ? rooms.map(room => ({
              type: 'shortcut',
              label: room.name,
              icon: room.icon || 'mdi:door',
              tap_action: {
                action: 'navigate',
                navigation_path: `${base}/${roomPath(room)}`
              }
            }))
          : [{ type: 'markdown', content: 'Keine Räume auf dieser Etage.' }]
      });
    }

    for (const room of areas) {
      views.push({
        title: room.name,
        path: roomPath(room),
        icon: room.icon || 'mdi:door',
        type: 'panel',
        cards: [roomCard(room)]
      });
      views.push({
        title: `${room.name} Config`,
        path: `${roomPath(room)}-config`,
        icon: 'mdi:cog',
        type: 'panel',
        cards: [roomCard(room, 'config')]
      });
      views.push({
        title: `${room.name} All`,
        path: `${roomPath(room)}-all`,
        icon: 'mdi:format-list-bulleted',
        type: 'panel',
        cards: [roomCard(room, 'all')]
      });
      views.push({
        title: `${room.name} Statistik`,
        path: `${roomPath(room)}-stats`,
        icon: 'mdi:chart-timeline',
        type: 'panel',
        cards: [roomCard(room, 'stats')]
      });
    }

    return {
      kiosk_mode: {
        hide_header: '{{ states("input_boolean.lcars_kiosk") == "on" }}',
        hide_sidebar: false
      },
      title: config.title || 'LCARS',
      views
    };
  }

  static async getConfigElement() {
    await import('./strategy-editor.js');
    await customElements.whenDefined('am-lcars-strategy-editor');
    return document.createElement('am-lcars-strategy-editor');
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

export { AmLcarsDashboardStrategy };
