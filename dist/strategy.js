import { amDefaultBaseHeightInput, amDefaultBaseHeightSensor } from './core.js';

class AmLcarsDashboardStrategy extends HTMLElement {
  static registryDependencies = ['areas', 'floors'];

  static async generate(config = {}, hass = {}) {
    const settings = { ...(config.options || {}), ...config };
    delete settings.options;
    const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0) || a.name.localeCompare(b.name, 'de'));
    const areas = Object.values(hass.areas || {});
    const segment = document.location.pathname.split('/').filter(Boolean)[0];
    const base = segment ? `/${segment}` : '/lovelace';
    const groupByFloors = settings.group_by_floors === true;
    const requestedStartFloor = settings.start_floor ?? settings.start_floor_id ?? '';
    const floorPath = floor => `floor-${floor.floor_id}`;
    const roomPath = area => `room-${area.area_id}`;
    const floorIds = new Set(floors.map(floor => floor.floor_id));
    const byName = (a, b) => a.name.localeCompare(b.name, 'de');
    const floorGroups = floors.map(floor => ({
      ...floor,
      rooms: areas.filter(area => area.floor_id === floor.floor_id).sort(byName)
    }));
    const unassignedAreas = areas.filter(area => !area.floor_id || !floorIds.has(area.floor_id)).sort(byName);
    if (unassignedAreas.length) {
      floorGroups.push({ floor_id: 'none', name: 'Ohne Etage', icon: 'mdi:floor-plan', rooms: unassignedAreas });
    }
    const areaFloors = new Map();
    for (const floor of floorGroups) {
      for (const room of floor.rooms) areaFloors.set(room.area_id, floor.floor_id);
    }
    const startFloor = floorGroups.find(floor => floor.floor_id === requestedStartFloor);
    const startFloorId = startFloor?.floor_id || '';
    const baseHeightInput = Number(settings.base_height_input) || amDefaultBaseHeightInput;
    const baseHeightSensor = Number(settings.base_height_sensor) || amDefaultBaseHeightSensor;
    const absoluteFullscreen = settings.absolute_fullscreen ?? true;
    const roomCard = (room, view = 'control') => ({
      type: view === 'config'
        ? 'custom:am-lcars-room-config'
        : view === 'all' ? 'custom:am-lcars-room-all'
        : view === 'stats' ? 'custom:am-lcars-room-stats' : 'custom:am-lcars-room',
      ...(view !== 'control' ? { view } : {}),
      room: room.name,
      area_id: room.area_id,
      floor_id: areaFloors.get(room.area_id) || 'none',
      basepath: base,
      base_height_input: baseHeightInput,
      base_height_sensor: baseHeightSensor,
      dashboardConfig: { ...settings, absolute_fullscreen: absoluteFullscreen }
    });
    const roomShortcut = room => ({
      type: 'shortcut',
      label: room.name,
      icon: room.icon || 'mdi:door',
      tap_action: {
        action: 'navigate',
        navigation_path: `${base}/${roomPath(room)}`
      }
    });
    const floorShortcut = floor => ({
      type: 'shortcut',
      label: floor.name,
      icon: floor.icon || 'mdi:floor-plan',
      tap_action: {
        action: 'navigate',
        navigation_path: `${base}/${floorPath(floor)}`
      }
    });
    const sortedAreas = [...areas].sort(byName);
    const homeCards = groupByFloors
      ? floorGroups.length
        ? floorGroups.map(floorShortcut)
        : [{ type: 'markdown', content: 'Keine Etagen vorhanden.' }]
      : sortedAreas.length
        ? sortedAreas.map(roomShortcut)
        : [{ type: 'markdown', content: 'Keine Räume vorhanden.' }];
    const homeView = {
      title: groupByFloors ? 'Etagen' : 'Räume',
      path: 'home',
      icon: 'mdi:home',
      cards: homeCards
    };
    const floorViews = floorGroups.map(floor => ({
      title: floor.name,
      path: floorPath(floor),
      icon: floor.icon || 'mdi:floor-plan',
      ...(!groupByFloors && floor.floor_id !== startFloorId ? { subview: true } : {}),
      cards: floor.rooms.length
        ? floor.rooms.map(roomShortcut)
        : [{ type: 'markdown', content: 'Keine Räume auf dieser Etage.' }]
    }));
    const roomViews = [];
    for (const room of areas) {
      roomViews.push(
        {
          title: room.name,
          path: roomPath(room),
          icon: room.icon || 'mdi:door',
          type: 'panel',
          cards: [roomCard(room)]
        },
        {
          title: `${room.name} Config`,
          path: `${roomPath(room)}-config`,
          icon: 'mdi:cog',
          type: 'panel',
          cards: [roomCard(room, 'config')]
        },
        {
          title: `${room.name} Statistik`,
          path: `${roomPath(room)}-stats`,
          icon: 'mdi:chart-timeline',
          type: 'panel',
          cards: [roomCard(room, 'stats')]
        },
        {
          title: `${room.name} All`,
          path: `${roomPath(room)}-all`,
          icon: 'mdi:format-list-bulleted',
          type: 'panel',
          cards: [roomCard(room, 'all')]
        }
      );
    }
    const selectedFloorView = startFloor
      ? floorViews.find(view => view.path === floorPath(startFloor))
      : null;
    const views = selectedFloorView
      ? [selectedFloorView, homeView, ...floorViews.filter(view => view !== selectedFloorView), ...roomViews]
      : [homeView, ...floorViews, ...roomViews];

    return {
      kiosk_mode: {
        hide_header: '{{ states("input_boolean.lcars_kiosk") == "on" }}',
        hide_sidebar: false
      },
      title: settings.title || 'LCARS',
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
