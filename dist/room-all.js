import { AmLcarsRoom, amNavigate, amRoomHtml } from './room.js';
import {
  amHasAnyLabel,
  amInfoEntities,
  amRoomEntities,
  amUniqueEntities
} from './config.js';

function amAllDevices(hass, areaId) {
  return Object.entries(hass.devices || {})
    .filter(([, device]) => device.area_id === areaId)
    .map(([id, device]) => ({ ...device, id: String(device.id || id) }));
}

function amAllGroups(roomEntities, deviceIds) {
  const unassigned = roomEntities.filter(entity =>
    !entity.device_id || !deviceIds.has(String(entity.device_id))
  );
  const automations = unassigned.filter(entity =>
    entity.platform === 'automation' || entity.entity_id.startsWith('automation.')
  );
  const scripts = unassigned.filter(entity =>
    entity.platform === 'script' || entity.entity_id.startsWith('script.')
  );
  const scenes = unassigned.filter(entity => entity.entity_id.startsWith('scene.'));
  const domainIds = new Set([...automations, ...scripts, ...scenes].map(entity => entity.entity_id));
  const configs = unassigned.filter(entity =>
    !domainIds.has(entity.entity_id) && amHasAnyLabel(entity, ['config', 'lcars_config', 'hiddenbutton'])
  );
  const configIds = new Set(configs.map(entity => entity.entity_id));
  const helpers = unassigned.filter(entity =>
    !domainIds.has(entity.entity_id) && !configIds.has(entity.entity_id)
  );
  return {
    helpers: amUniqueEntities(helpers),
    config: amUniqueEntities(configs),
    scenes: amUniqueEntities(scenes),
    scripts: amUniqueEntities(scripts),
    automations: amUniqueEntities(automations)
  };
}

function amAllContentHtml() {
  return `
    <div class="helpersheader textheader"></div>
    <div class="helpers allcards"></div>
    <div class="configheader textheader"></div>
    <div class="config allcards"></div>
    <div class="scenesheader textheader"></div>
    <div class="scenes allcards"></div>
    <div class="scriptsheader textheader"></div>
    <div class="scripts allcards"></div>
    <div class="automationsheader textheader"></div>
    <div class="automations allcards"></div>
    <div class="devicesheader textheader"></div>
    <div class="devices"></div>`;
}

function amAllStyles() {
  return `
    .allcards{display:flex;flex-wrap:wrap;gap:6px;}
    .allcards>*{flex:1 1 135px;min-width:0;max-width:100%;}
    .devices{display:flex;flex-direction:column;gap:4px;}
    .device{padding:4px;background:#000;border:1px solid var(--am-room-color-3,#9999ff);border-radius:10px;}
    .device-header{display:flex;align-items:stretch;gap:4px;}
    .device-header button{min-height:35px;border:0;border-radius:0;background:var(--am-room-color-3,#9999ff);color:#000;font:700 14px 'Antonio',monospace,Arial,sans-serif;cursor:pointer;}
    .device-toggle{flex:0 0 auto;padding:0 10px;background:var(--am-room-color-1,#cc6699)!important;}
    .device-open{flex:1;min-width:0;padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;}
    .device-entities{display:flex;flex-direction:column;gap:4px;margin-top:4px;}
    .device-entities[hidden]{display:none;}
    .device-entities>*{min-width:0;max-width:100%;}
  `;
}

class AmLcarsRoomAll extends AmLcarsRoom {
  constructor() {
    super();
    this._expandedDevices = new Set();
  }

  setConfig(config) {
    if (this._config?.area_id !== config.area_id) this._expandedDevices.clear();
    super.setConfig({ ...config, view: 'all' });
  }

  _roomHtml() {
    return amRoomHtml(this.config.room, amAllContentHtml(), this._layout());
  }

  _additionalStyles() {
    return amAllStyles();
  }

  _layout() {
    return { leftWidth: '300px', showGraph: false, contentHeight: '2fr' };
  }

  _roomStructureKey() {
    const base = super._roomStructureKey();
    const devices = amAllDevices(this._hass, this._config.area_id)
      .map(device => [device.id, device.name || null])
      .sort((a, b) => a[0].localeCompare(b[0]));
    return JSON.stringify({ base, devices });
  }

  _fillSegments() {
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = amRoomEntities(this._hass, this._config.area_id);
    const devices = amAllDevices(this._hass, this._config.area_id);
    const deviceIds = new Set(devices.map(device => device.id));
    const groups = amAllGroups(roomEntities, deviceIds);
    this._fillAlarmSegments(allEntities);
    const gridEntities = amInfoEntities(roomEntities, allEntities)
      .filter(entity => !entity.device_id || !deviceIds.has(String(entity.device_id)));
    this._addCards('.grid', gridEntities);
    this._addSectionHeader('.helpersheader', 'Helpers');
    this._addCards('.helpers', groups.helpers);
    this._addSectionHeader('.configheader', 'Config');
    this._addCards('.config', groups.config);
    this._addSectionHeader('.scenesheader', 'Scenes');
    this._addCards('.scenes', groups.scenes);
    this._addSectionHeader('.scriptsheader', 'Scripts');
    this._addCards('.scripts', groups.scripts);
    this._addSectionHeader('.automationsheader', 'Automations');
    this._addCards('.automations', groups.automations);
    this._addSectionHeader('.devicesheader', 'Devices');
    this._deviceSequence = 0;
    for (const device of devices) this._addDevice(device, allEntities);
  }

  _addDevice(device, allEntities) {
    const container = document.createElement('section');
    container.className = 'device';
    container.dataset.deviceId = device.id;
    const header = document.createElement('div');
    header.className = 'device-header';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'device-toggle';
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'device-open';
    open.textContent = device.name || device.id;
    open.title = 'Gerät öffnen';
    header.append(toggle, open);
    const entitiesContainer = document.createElement('div');
    entitiesContainer.className = 'device-entities';
    entitiesContainer.id = `am-device-entities-${this._deviceSequence++}`;
    toggle.setAttribute('aria-controls', entitiesContainer.id);
    container.append(header, entitiesContainer);
    this.querySelector('.devices').appendChild(container);
    const deviceEntities = allEntities.filter(entity => String(entity.device_id) === device.id);
    const setExpanded = expanded => {
      if (expanded) this._expandedDevices.add(device.id);
      else this._expandedDevices.delete(device.id);
      toggle.textContent = expanded ? 'Zuklappen' : 'Aufklappen';
      toggle.setAttribute('aria-expanded', String(expanded));
      entitiesContainer.hidden = !expanded;
      if (expanded && !entitiesContainer.dataset.initialized) {
        entitiesContainer.dataset.initialized = 'true';
        if (deviceEntities.length) this._addCards(`#${entitiesContainer.id}`, deviceEntities);
        else entitiesContainer.textContent = 'Keine Entities';
      }
    };
    toggle.addEventListener('click', () => setExpanded(!this._expandedDevices.has(device.id)));
    open.addEventListener('click', () => amNavigate(open, `/config/devices/device/${encodeURIComponent(device.id)}`));
    setExpanded(this._expandedDevices.has(device.id));
  }
}

customElements.define('am-lcars-room-all', AmLcarsRoomAll);

export { AmLcarsRoomAll, amAllDevices, amAllGroups, amAllContentHtml, amAllStyles };
