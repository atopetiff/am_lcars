const amSchedulerLabels = ['everyroom', 'globalconfig', 'everyconfig', 'lcars_everyroom'];
const amConfigContentLabels = ['config', 'lcars_config', 'hiddenbutton'];

function amHasLabel(entity, label) {
  return (entity.labels || []).some(entry => String(entry).toLowerCase() === label);
}

function amHasAnyLabel(entity, labels) {
  return labels.some(label => amHasLabel(entity, label));
}

function amUniqueEntities(entities) {
  return [...new Map(entities.map(entity => [typeof entity === 'string' ? entity : entity.entity_id, entity])).values()];
}

function amConfigContentEntities(entities) {
  return entities.filter(entity => amHasAnyLabel(entity, amConfigContentLabels));
}

function amRoomDeviceIds(hass, areaId) {
  return new Set(Object.entries(hass?.devices || {})
    .filter(([, device]) => device.area_id === areaId)
    .map(([id, device]) => device.id || id));
}

function amRoomEntities(hass, areaId) {
  const deviceIds = amRoomDeviceIds(hass, areaId);
  return Object.values(hass?.entities || {}).filter(entity =>
    entity.area_id === areaId || (entity.device_id && deviceIds.has(entity.device_id))
  );
}

function amInfoEntities(roomEntities, allEntities) {
  const globalEntities = allEntities.filter(entity => amHasAnyLabel(entity, ['everyroom', 'lcars_everyroom']));
  return amUniqueEntities([...globalEntities, ...roomEntities]).filter(entity => amHasLabel(entity, 'info'));
}

function amSchedulerEntities(hass, areaId) {
  const roomEntities = amRoomEntities(hass, areaId);
  const labelEntities = Object.values(hass?.entities || {}).filter(entity => amHasAnyLabel(entity, amSchedulerLabels));
  return amUniqueEntities([...roomEntities, ...labelEntities]);
}

function amCardInstalled(name) {
  if (typeof customElements !== 'undefined' && customElements.get(name)) return true;
  if (typeof document !== 'undefined' && document.querySelector(name)) return true;
  if (typeof window !== 'undefined' && Array.isArray(window.customCards)) {
    return window.customCards.some(card => ['custom:' + name, name].includes(card?.type));
  }
  return false;
}

function amDependenciesInstalled(dependencies = []) {
  return dependencies.every(amCardInstalled);
}

function amSchedulerCardInstalled() {
  return amCardInstalled('scheduler-card');
}

function amSchedulerConfig(entities, title = '') {
  const config = {
    type: 'custom:scheduler-card',
    default_editor: 'scheme',
    sort_by: ['state', 'title'],
    display_options: {
      primary_info: 'default',
      secondary_info: ['relative-time', 'days', 'time']
    },
    show_header_toggle: false,
    discover_existing: false,
    include: amUniqueEntities(entities).map(entity => typeof entity === 'string' ? entity : entity.entity_id)
  };
  if (title) config.title = title;
  return config;
}

function amConfigEntityGroups(roomEntities, allEntities) {
  const roomConfigs = amConfigContentEntities(roomEntities);
  const roomConfigIds = new Set(roomConfigs.map(entity => entity.entity_id));
  const global = allEntities.filter(entity =>
    amHasAnyLabel(entity, ['everyconfig', 'globalconfig']) && !roomConfigIds.has(entity.entity_id)
  );
  const automations = roomConfigs.filter(entity => (entity.platform || entity.entity_id.split('.')[0]) === 'automation');
  const scripts = roomConfigs.filter(entity => (entity.platform || entity.entity_id.split('.')[0]) === 'script');
  const scenes = roomConfigs.filter(entity => entity.entity_id.startsWith('scene.'));
  const hiddenButtons = roomConfigs.filter(entity => amHasLabel(entity, 'hiddenbutton'));
  const colors = roomConfigs.filter(entity => amHasLabel(entity, 'lcars_color'));
  const groupedIds = new Set([...automations, ...scripts, ...scenes, ...hiddenButtons, ...colors].map(entity => entity.entity_id));
  const config = roomConfigs.filter(entity => !groupedIds.has(entity.entity_id));
  return {
    global: amUniqueEntities(global),
    config: amUniqueEntities(config),
    automations: amUniqueEntities(automations),
    scripts: amUniqueEntities(scripts),
    scenes: amUniqueEntities(scenes),
    hiddenButtons: amUniqueEntities(hiddenButtons),
    colors: amUniqueEntities(colors)
  };
}

export {
  amSchedulerLabels,
  amConfigContentLabels,
  amConfigContentEntities,
  amHasLabel,
  amHasAnyLabel,
  amUniqueEntities,
  amRoomDeviceIds,
  amRoomEntities,
  amInfoEntities,
  amSchedulerEntities,
  amCardInstalled,
  amDependenciesInstalled,
  amSchedulerCardInstalled,
  amSchedulerConfig,
  amConfigEntityGroups
};
