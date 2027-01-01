import { AmLcarsRoom, amNavigate, amRoomHtml } from './room.js';
import {
  amHasAnyLabel,
  amRoomEntities,
  amUniqueEntities
} from './config.js';

const amAllGridGroupDefinitions = [
  { key: 'light', title: 'Licht', labels: ['licht'] },
  { key: 'power', title: 'PowerToggles', labels: ['powertoggle'] },
  { key: 'button', title: 'Buttons', labels: ['button'] },
  { key: 'floorview', title: 'Floor View', labels: ['floorview'] },
  { key: 'roomcontrol', title: 'Room Control', labels: ['roomcontrol', 'lcars_room_control'] },
  { key: 'windows', title: 'Fenster', labels: ['fenster'] },
  { key: 'batteries', title: 'Battery', labels: ['battery'] },
  { key: 'climates', title: 'Klima', labels: ['thermostat'] },
  { key: 'trvs', title: 'TRVs', labels: ['heizung'] },
  { key: 'covers', title: 'Covers', labels: ['cover'] },
  { key: 'media', title: 'Media', labels: ['mediaplayer'] },
  { key: 'info', title: 'Info', labels: ['info'] },
  { key: 'config', title: 'Config', labels: ['config', 'lcars_config', 'hiddenbutton', 'lcars_color', 'everyconfig', 'globalconfig'] }
];

const amAllSpecialLabels = [...new Set(amAllGridGroupDefinitions.flatMap(group => group.labels))];

function amAllDevices(hass, areaId) {
  return Object.entries(hass.devices || {})
    .filter(([, device]) => device.area_id === areaId)
    .map(([id, device]) => ({ ...device, id: String(device.id || id) }));
}

function amAllGroups(roomEntities, deviceIds) {
  const unassigned = roomEntities.filter(entity =>
    !amHasAnyLabel(entity, amAllSpecialLabels) &&
    (!entity.device_id || !deviceIds.has(String(entity.device_id)))
  );
  const automations = unassigned.filter(entity =>
    entity.platform === 'automation' || entity.entity_id.startsWith('automation.')
  );
  const scripts = unassigned.filter(entity =>
    entity.platform === 'script' || entity.entity_id.startsWith('script.')
  );
  const scenes = unassigned.filter(entity => entity.entity_id.startsWith('scene.'));
  const domainIds = new Set([...automations, ...scripts, ...scenes].map(entity => entity.entity_id));
  const helpers = unassigned.filter(entity => !domainIds.has(entity.entity_id));
  return {
    helpers: amUniqueEntities(helpers),
    scenes: amUniqueEntities(scenes),
    scripts: amUniqueEntities(scripts),
    automations: amUniqueEntities(automations)
  };
}

function amAllGridGroups(roomEntities, allEntities) {
  const globalEntities = allEntities.filter(entity =>
    amHasAnyLabel(entity, ['everyconfig', 'globalconfig']) ||
    (amHasAnyLabel(entity, ['everyroom', 'lcars_everyroom']) && amHasAnyLabel(entity, ['info']))
  );
  const candidates = amUniqueEntities([...roomEntities, ...globalEntities]);
  return amAllGridGroupDefinitions.map(group => ({
    key: group.key,
    title: group.title,
    entities: amUniqueEntities(candidates.filter(entity => amHasAnyLabel(entity, group.labels)))
  }));
}

function amAllGridHtml(groups) {
  return groups.map(group => `
    <section class="all-grid-group ${group.key}">
      <div class="all-grid-title">${group.title}</div>
      <div class="all-grid-cards ${group.key} all-entity-cards"></div>
    </section>`).join('');
}

function amAllContentHtml() {
  return `
    <div class="helpersheader textheader"></div>
    <div class="helpers allcards all-entity-cards"></div>
    <div class="scenesheader textheader"></div>
    <div class="scenes allcards all-entity-cards"></div>
    <div class="scriptsheader textheader"></div>
    <div class="scripts allcards all-entity-cards"></div>
    <div class="automationsheader textheader"></div>
    <div class="automations allcards all-entity-cards"></div>
    <div class="devicesheader textheader"></div>
    <div class="devices"></div>`;
}

function amAllStyles() {
  return `
    :is(am-lcars-room-all){display:block;background:#000;overflow:hidden}
    .grid{flex-direction:column;flex-wrap:nowrap;}
    .all-grid-group{display:flex;flex-direction:column;gap:4px;flex:0 0 auto;width:100%;min-width:0;max-width:100%;height:auto;}
    .all-grid-title{display:flex;align-items:center;height:20px;min-height:20px;padding:0 8px;background:#000;color:var(--am-room-color-3,#9999ff);border-left:15px solid var(--am-room-color-3,#9999ff);border-right:15px solid var(--am-room-color-3,#9999ff);font:700 20px/20px 'Antonio',monospace,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;border-radius:10px;}
    .all-entity-cards{display:flex;flex-direction:column;flex-wrap:nowrap;gap:4px;width:100%;min-width:0;max-width:100%;overflow-x:hidden;}
    .all-entity-cards>*{flex:0 0 auto;width:100%;min-width:0;max-width:100%;}
    .all-entity-cards *{min-width:0;max-width:100%;}
    .all-entity-cards .sensor,.all-entity-cards .temp-sensor,.all-entity-cards .humidity-sensor,.all-entity-cards .slider-sensor,.all-entity-cards .binary-sensor,.all-entity-cards .air-sensor,.all-entity-cards .am-entity,.all-entity-cards .slider,.all-entity-cards .climate,.all-entity-cards .cover,.all-entity-cards .lock,.all-entity-cards .media{width:100%;max-width:100%;min-width:0;overflow:hidden;}
    .allcards{width:100%;min-width:0;max-width:100%;}
    .devices{display:flex;flex-direction:column;gap:4px;}
    .device{display:grid;grid-template-columns:minmax(0,1fr) 50px;grid-template-rows:auto 1fr auto;gap:4px;padding:0;background:#000;border:0;border-radius:0;}
    .device-elbow{position:relative;min-width:0;background:var(--am-room-color-3,#9999ff);overflow:hidden;}
    .device-elbow-top{grid-column:2;grid-row:1 / span 2;border-top-right-radius:25px 18px;}
    .device-elbow-top::after{content:"";position:absolute;right:25px;top:14px;left:0;bottom:0;background:#000;border-top-right-radius:13px 9px;}
    .device-elbow-bottom{grid-column:2;grid-row:3;min-height:35px;border-bottom-right-radius:25px 18px;}
    .device-elbow-bottom::after{content:"";position:absolute;right:25px;bottom:14px;left:0;top:0;background:#000;border-bottom-right-radius:13px 9px;}
    .device-header{grid-column:1;grid-row:1;display:flex;align-items:stretch;gap:4px;background:#000;}
    .device-header button{min-height:35px;border:0;border-radius:0;background:var(--am-room-color-3,#9999ff);color:#000;font:700 14px 'Antonio',monospace,Arial,sans-serif;cursor:pointer;}
    .device-toggle{flex:0 0 auto;padding:0 10px;background:var(--am-room-color-1,#cc6699)!important;}
    .device-open{flex:1;min-width:0;padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;}
    .device-entities{grid-column:1 / span 2;grid-row:2;position:relative;z-index:1;display:flex;flex-direction:column;gap:4px;width:calc(100% - 29px);min-width:0;max-width:calc(100% - 29px);}
    .device-entities[hidden]{display:none;}
    .device-entities>*{min-width:0;max-width:100%;}
    .device-footer{grid-column:1;grid-row:3;align-self:end;height:10px;background:var(--am-room-color-3,#9999ff);border-bottom-left-radius:18px 0;}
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
    const gridGroups = amAllGridGroups(roomEntities, allEntities);
    this.querySelector('.grid').innerHTML = amAllGridHtml(gridGroups);
    for (const group of gridGroups) {
      this._addCards(`.grid .all-grid-cards.${group.key}`, group.entities);
    }
    this._fillAlarmSegments(allEntities);
    this._addSectionHeader('.helpersheader', 'Helpers');
    this._addCards('.helpers', groups.helpers);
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
    entitiesContainer.className = 'device-entities all-entity-cards';
    entitiesContainer.id = `am-device-entities-${this._deviceSequence++}`;
    toggle.setAttribute('aria-controls', entitiesContainer.id);
    const topElbow = document.createElement('div');
    topElbow.className = 'device-elbow device-elbow-top';
    topElbow.setAttribute('aria-hidden', 'true');
    const bottomElbow = document.createElement('div');
    bottomElbow.className = 'device-elbow device-elbow-bottom';
    bottomElbow.setAttribute('aria-hidden', 'true');
    const footer = document.createElement('div');
    footer.className = 'device-footer';
    footer.setAttribute('aria-hidden', 'true');
    container.append(header, topElbow, entitiesContainer, bottomElbow, footer);
    this.querySelector('.devices').appendChild(container);
    const deviceEntities = allEntities.filter(entity =>
      String(entity.device_id) === device.id && !amHasAnyLabel(entity, amAllSpecialLabels)
    );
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

export {
  AmLcarsRoomAll,
  amAllDevices,
  amAllGroups,
  amAllGridGroups,
  amAllGridHtml,
  amAllContentHtml,
  amAllStyles,
  amAllSpecialLabels
};
