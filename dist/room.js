import {
  amDefaultColors,
  amResolveRoomColors,
  amDefaultBaseHeightInput,
  amDefaultBaseHeightSensor,
  amDefaultAlarmColor,
  amAlarmRoomColor,
  amEscape,
  amStateChanged,
  amComponentStyles
} from './core.js';
import { amHasLabel, amHasAnyLabel, amInfoEntities, amRoomEntities, amUniqueEntities } from './config.js';

function amHasAlarmLabel(entity, label) {
  return amHasLabel(entity, label);
}

function amRoomStyles(c, absoluteFullscreen = true, layout = {}) {
  const fullscreen = absoluteFullscreen !== false;
  const leftWidth = layout.leftWidth || '300px';
  const contentHeight = layout.contentHeight || '1.3fr';
  const showGraph = layout.showGraph !== false;
  const graph = showGraph ? 'graph' : 'grid';
  const roomWidth = fullscreen ? '100vw' : 'calc(100% - var(--ha-sidebar-width, var(--mdc-drawer-width, 0px)))';
  const roomMaxHeight = fullscreen ? '100vh' : 'calc(100vh - var(--header-height))';
  const roomPosition = fullscreen ? 'position:fixed;top:0;left:0;' : '';
  return `
    :is(am-lcars-room,am-lcars-room-config){display:block;background:black;overflow:hidden}
    .room{height:${roomMaxHeight};width:${roomWidth};max-height:${roomMaxHeight};${roomPosition}margin:0;background:black;
      display:grid;overflow:hidden;
      grid-template-columns:30px 50px 6px 1fr 1fr 6px 24px 20px 4px 10px;
      grid-template-rows:calc(env(safe-area-inset-top) * 0.6) 0.7fr 0.3fr 22px 8px 4px 8px 22px ${contentHeight} 30px 30px;
      gap:0;grid-auto-flow:row;
      grid-template-areas:
        "infoborder . . . . . . . . side"
        "infoborder ${graph} ${graph} ${graph} ${graph} ${graph} ${graph} ${graph} . side"
        "infoborder grid grid grid grid grid grid grid . side"
        "footer footer footer footer . . . . . side"
        "footer footer footer footer title title title title . side"
        ". . . . title title title title . side"
        "header header header header title title title title . side"
        "header header header header . . . . . side"
        "actionborder actionborder . content content content content content . side"
        "rooms rooms . . . . corner corner corner corner"
        "rooms rooms . buttons buttons . corner corner corner corner";
    }
    .rooms{grid-area:rooms;background-color:var(--am-room-color-3,${c.color3});overflow:hidden;display:flex;flex-direction:column}
    .rooms>.am-nav{flex:1 1 0;height:auto;min-height:0;}
    .side{grid-area:side;background-color:var(--am-alert-frame-color,${amAlarmRoomColor})}
    .corner{grid-area:corner;z-index:1;position:relative;overflow:hidden;background-color:var(--am-alert-frame-color,${amAlarmRoomColor});border-bottom-right-radius:50px}
    .corner:after{content:"";position:absolute;top:0;left:0;width:calc(100% - 10px);height:calc(100% - 30px);background:black;border-bottom-right-radius:30px}
    .content{grid-area:content;z-index:90}
    .infoborder{grid-area:infoborder;background-color:var(--am-room-color-4,${c.color4})}
    .footer{grid-area:footer}
    .header{grid-area:header}
    .title{grid-area:title}
    .graph{grid-area:graph;z-index:1;overflow-x:hidden;overflow-y:auto;min-height:0}
    .grid{grid-area:grid;z-index:1;display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;height:100%;max-height:100%;padding:4px;overflow-x:hidden;overflow-y:auto;min-height:0;margin-bottom:-18px;border-radius:0 0 0 25px}
    .grid>*{flex-basis:120px;flex-grow:1}
    .buttons{grid-area:buttons;display:flex;gap:6px;overflow:hidden}
    .buttons>*{flex-basis:50px;flex-grow:1;flex-shrink:1}
    .actionborder{grid-area:actionborder;border-top:10px solid var(--am-room-color-2,${c.color2});display:flex;flex-direction:column;gap:4px;padding:4px 0;overflow-y:auto;min-height:0}
    .content{grid-area:content;background-color:black;margin-top:-15px;margin-bottom:-20px;border-top-left-radius:20px;border-bottom-right-radius:20px;overflow:auto;min-height:0;display:flex;flex-direction:column;gap:6px}
    .content>*{flex-shrink:0}
    .content>.locks,.content>.power,.content>.covers{display:flex;flex-wrap:wrap;gap:6px}
    .content>.locks>*,.content>.power>*,.content>.covers>*{flex-basis:135px;flex-grow:1;flex-shrink:1}
    .content>.climate,.content>.trv,.content>.mediaplayer{display:flex;flex-direction:column;overflow:visible;gap:4px;flex-shrink:0;max-height:none}
    .content>.climate>*,.content>.trv>*,.content>.mediaplayer>*{flex-shrink:0;max-height:none}
    .footer{grid-area:footer;background-color:var(--am-room-color-4,${c.color4});border-bottom-left-radius:50px;position:relative}
    .header{grid-area:header;background-color:var(--am-room-color-2,${c.color2});border-top-left-radius:50px;position:relative}
    .title{grid-area:title;background-color:black;display:grid;grid-template-columns:1fr auto 20px;grid-template-rows:1fr;align-items:center;padding-left:4px}
    .title>.fill{height:100%;background-color:var(--am-room-color-2,${c.color2})}
    .title>span{font-family:'Antonio',monospace,Arial,sans-serif;text-transform:uppercase;font-size:22px;line-height:20px;padding:0 4px 1px}
    .title>.end{height:100%;background-color:var(--am-room-color-1,${c.color1});border-top-right-radius:100%;border-bottom-right-radius:100%}
    .footer:after,.header:after{content:"";position:absolute;height:calc(100% - 8px);background:black}
    .footer:after{width:calc(100% - 30px);left:30px;bottom:8px;right:0;border-bottom-left-radius:50px}
    .header:after{width:calc(100% - 80px);left:80px;top:8px;border-top-left-radius:50px}
    .am-nav{width:100%;height:45px;border:0;border-radius:22.5px;background:var(--am-room-color-3,${c.color3});color:#000;font-family:'Antonio',monospace,Arial,sans-serif;font-weight:700;letter-spacing:1px;cursor:pointer;display:flex;align-items:flex-end;justify-content:flex-end;padding:0 8px 6px;font-size:16px;line-height:1;text-transform:uppercase;text-align:right}
    .am-nav ha-icon{width:20px;height:20px;--mdc-icon-size:20px;flex-shrink:0;}
    .actionborder>.am-nav{flex:1 1 0;height:auto;min-height:0;border-radius:0;}
    .actionborder>.am-nav.active{background:var(--am-room-color-1,${c.color1});color:#000;}
    .am-section-header{display:flex;align-items:center;height:20px;min-height:20px;padding:0 8px;background:#000;color:var(--am-room-color-2,${c.color2});border-left:15px solid var(--am-room-color-2,${c.color2});border-right:15px solid var(--am-room-color-2,${c.color2});font-family:'Antonio',monospace,Arial,sans-serif;font-size:20px;line-height:20px;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-radius:10px;}

    @media (width > 450px){
      .room{
        grid-template-areas:
          "infoborder . . . . . . . . side"
          "infoborder ${graph} ${graph} ${graph} grid grid grid grid . side"
          "infoborder ${graph} ${graph} ${graph} grid grid grid grid . side"
          "footer footer footer footer . . . . . side"
          "footer footer footer footer title title title title . side"
          ". . . . title title title title . side"
          "header header header header title title title title . side"
          "header header header header . . . . . side"
          "actionborder actionborder . content content content content content . side"
          "rooms rooms . . . . corner corner corner corner"
          "rooms rooms . buttons buttons . corner corner corner corner";
      }
      .grid{align-content:space-between;${showGraph ? '' : 'margin-top:-16px;'}border-radius:0}
    }

    @media (width > 550px){
      .room{
        grid-template-columns:calc(env(safe-area-inset-left) * 0.6) ${leftWidth} 30px 4px 46px 4px 1fr 1fr 6px 24px 20px 4px 10px;
        grid-template-rows:20px 22px 1fr 1fr 30px 4px 26px 4px 30px;
        grid-template-areas:
          "footer footer footer . header header header title title title title . side"
          "footer footer footer . header header header . . . . . side"
          ". ${graph} actionborder actionborder actionborder . content content content content content . side"
          ". grid actionborder actionborder actionborder . content content content content content . side"
          ". grid rooms rooms rooms . content content content content content . side"
          ". grid rooms rooms rooms . . . . . . . side"
          ". grid rooms rooms rooms . . . . corner corner corner corner"
          ". grid . . . . . . . corner corner corner corner"
          "infoborder infoborder infoborder infoborder infoborder . buttons buttons . corner corner corner corner";
      }
      .graph{--ha-border-radius-square:0 18px 0 0;margin-bottom:0;padding-left:0;margin-top:-33px;padding-right:4px;border-top-right-radius:35px;overflow-x:hidden;overflow-y:auto;min-height:0}
      .actionborder{border-top:none}
      .header:after{left:46px;width:calc(100% - 46px)}
      .footer{border-radius:0;border-top-right-radius:50px}
      .footer:after{width:calc(100% - 30px);right:30px;left:unset;top:8px;border-radius:0;border-top-right-radius:50px}
      .infoborder{position:relative;border-bottom-right-radius:50px}
      .infoborder:after{content:"";background:black;position:absolute;width:calc(100% - 80px);height:calc(100% - 8px);top:0;left:0;border-bottom-right-radius:20px}
      .buttons>*{order:2}
      .buttons:before{content:"";height:100%;width:20px;background:var(--am-room-color-2,${c.color2});order:1;border-radius:15px 0 0 15px}
      .grid{align-content:space-between;${showGraph ? '' : 'margin-top:-16px;'}border-radius:0 0 25px 0}
    }
  `;
}

function amRoomHtml(roomName, contentHtml = null, layout = {}) {
  const graph = layout.showGraph === false ? '' : '<div class="graph"></div>';
  const content = contentHtml || `
        <div class="locks"></div>
        <div class="power"></div>
        <div class="climate"></div>
        <div class="trv"></div>
        <div class="covers"></div>
        <div class="mediaplayer"></div>`;
  return `
    <ha-card class="room">
      <div class="rooms"></div>
      <div class="side"></div>
      <div class="corner"></div>
      <div class="actionborder"></div>
      <div class="content">${content}</div>
      <div class="infoborder"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="title"><div class="fill"></div><span>${amEscape(roomName)}</span><div class="end"></div></div>
      ${graph}
      <div class="grid"></div>
      <div class="buttons"></div>
    </ha-card>
  `;
}

function amNavigate(element, path) {
  element.dispatchEvent(new CustomEvent('hass-action', {
    bubbles: true,
    composed: true,
    detail: {
      config: { tap_action: { action: 'navigate', navigation_path: path } },
      action: 'tap'
    }
  }));
}

const amCapsCardTags = new Set([
  'am-lcars-sensor-card',
  'am-lcars-temperature-card',
  'am-lcars-humidity-card',
  'am-lcars-voc-card',
  'am-lcars-co2-card',
  'am-lcars-air-quality-card',
  'am-lcars-binary-card'
]);

function amIsSliderEntity(entity) {
  const domain = entity.entity_id.split('.')[0];
  if (['number', 'input_number'].includes(domain)) return true;
  return (entity.labels || []).some(entry => {
    const label = String(entry).toLowerCase();
    return ['lcars_sensor_slider', 'lcars_slider', 'slider'].includes(label)
      || label.startsWith('lcars_slider_min_')
      || label.startsWith('lcars_slider_max_');
  });
}

function amCardTagFor(entity, state, options = {}) {
  const domain = entity.entity_id.split('.')[0];
  if (options.asSensor && !['sensor', 'binary_sensor'].includes(domain)) return 'am-lcars-sensor-card';
  if (amIsSliderEntity(entity)) return 'am-lcars-slider-card';
  const attrs = state?.attributes || {};
  const deviceClass = attrs.device_class;
  if (domain === 'light' && attrs.brightness !== undefined && attrs.brightness !== null) return 'am-lcars-slider-card';
  if (domain === 'fan' && attrs.percentage !== undefined && attrs.percentage !== null) return 'am-lcars-slider-card';
  if (['switch', 'light', 'fan', 'input_boolean'].includes(domain)) return 'am-lcars-switch-card';
  if (domain === 'scene') return 'am-lcars-scene-card';
  if (domain === 'climate') return 'am-lcars-climate-card';
  if (domain === 'cover') return 'am-lcars-cover-card';
  if (domain === 'lock') return 'am-lcars-lock-card';
  if (domain === 'media_player') return 'am-lcars-media-card';
  if (domain === 'sensor') {
    if (deviceClass === 'temperature') return 'am-lcars-temperature-card';
    if (deviceClass === 'humidity') return 'am-lcars-humidity-card';
    if (['volatile_organic_compounds', 'volatile_organic_compounds_parts'].includes(deviceClass)) return 'am-lcars-voc-card';
    if (deviceClass === 'carbon_dioxide') return 'am-lcars-co2-card';
    if (['aqi', 'air_quality'].includes(deviceClass)) return 'am-lcars-air-quality-card';
    return 'am-lcars-sensor-card';
  }
  if (domain === 'binary_sensor') return 'am-lcars-binary-card';
  return 'am-lcars-entity-card';
}

class AmLcarsRoom extends HTMLElement {
  setConfig(config) {
    const previousDc = this._dc;
    const wasReady = this._roomReady;
    this._config = config;
    this.config = config;
    this._view = ['config', 'stats', 'all'].includes(config.view) ? config.view : 'control';
    this._dc = { absolute_fullscreen: true, sensor_caps: false, grid_as_sensor: false, all_grid_as_sensor: false, use_plotly_card: false, ...(config.dashboardConfig || {}) };
    this.colors = this._hass
      ? amResolveRoomColors(this._hass, config.area_id, this._dc)
      : { ...amDefaultColors };
    this._roomReady = false;
    this._applyHeightConfig();
    this._applyColorConfig();
    const capsChanged = wasReady && previousDc && (
      previousDc.sensor_caps !== this._dc.sensor_caps
      || previousDc.grid_caps !== this._dc.grid_caps
      || previousDc.grid_as_sensor !== this._dc.grid_as_sensor
      || previousDc.all_grid_as_sensor !== this._dc.all_grid_as_sensor
      || previousDc.use_plotly_card !== this._dc.use_plotly_card
    );
    if (capsChanged && this._hass) this._render();
  }

  _applyHeightConfig() {
    if (!this.style) return;
    const inputHeight = Number(this.config.base_height_input) || amDefaultBaseHeightInput;
    const sensorHeight = Number(this.config.base_height_sensor) || amDefaultBaseHeightSensor;
    this.style.setProperty('--am-base-height-input', `${inputHeight}px`);
    this.style.setProperty('--am-base-height-sensor', `${sensorHeight}px`);
    this.style.setProperty('--am-double-height-input', `${inputHeight * 2 + 4}px`);
    this.style.setProperty('--am-input-radius', `${inputHeight / 2}px`);
    this.style.setProperty('--am-sensor-radius', `${sensorHeight / 2}px`);
  }

  _applyColorConfig() {
    if (!this.style || !this.colors) return;
    for (let index = 1; index <= 4; index += 1) {
      this.style.setProperty(`--am-room-color-${index}`, this.colors[`color${index}`]);
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._roomReady) {
      this._render();
      return;
    }
    this._update(hass);
  }

  _roomHtml() {
    return amRoomHtml(this.config.room, null, this._layout());
  }

  _additionalStyles() {
    return '';
  }

  _layout() {
    return {};
  }

  _render() {
    if (!this._config || !this._hass) return;
    this.colors = amResolveRoomColors(this._hass, this._config.area_id, this._dc);
    this._applyColorConfig();
    this._applyHeightConfig();
    this.innerHTML = `<style>${amRoomStyles(this.colors, this._dc.absolute_fullscreen, this._layout())}${this._additionalStyles()}\n${amComponentStyles()}</style>${this._roomHtml()}`;
    this._cards = new Map();
    this._fillSegments();
    this._addNav('.rooms', 'Räume', `${this._config.basepath}/floor-${this._config.floor_id || 'none'}`);
    this._addViewNavigation();
    this._updateAlarmFrame();
    this._lastStates = {};
    for (const entityId of this._cards.keys()) {
      this._lastStates[entityId] = this._hass.states[entityId];
    }
    this._structureKey = this._roomStructureKey();
    this._roomReady = true;
  }

  _roomStructureKey() {
    const areaId = this._config.area_id;
    const devices = Object.values(this._hass.devices || {})
      .filter(device => device.area_id === areaId)
      .map(device => device.id)
      .sort();
    const entities = Object.values(this._hass.entities || {})
      .filter(entity =>
        entity.area_id === areaId ||
        (entity.device_id && devices.includes(entity.device_id)) ||
        amHasAnyLabel(entity, ['everyroom', 'lcars_everyroom', 'globalconfig', 'everyconfig']) ||
        amHasAlarmLabel(entity, 'yellowalert') ||
        amHasAlarmLabel(entity, 'redalert')
      )
      .map(entity => [
        entity.entity_id,
        entity.area_id || null,
        entity.device_id || null,
        [...(entity.labels || [])].sort()
      ])
      .sort((a, b) => a[0].localeCompare(b[0]));
    return JSON.stringify({ devices, entities });
  }

  _update(hass) {
    if (this._roomStructureKey() !== this._structureKey) {
      this._render();
      return;
    }
    const colors = amResolveRoomColors(hass, this._config.area_id, this._dc);
    const previousColors = this.colors || amDefaultColors;
    if (Object.keys(colors).some(key => colors[key] !== previousColors[key])) {
      this.colors = colors;
      this._applyColorConfig();
    }
    this._updateAlarmFrame();
    for (const [entityId, cards] of this._cards) {
      const oldState = this._lastStates[entityId];
      const newState = hass.states[entityId];
      if (!amStateChanged(oldState, newState)) continue;
      for (const card of cards) card.hass = hass;
      this._lastStates[entityId] = newState;
    }
  }

  _fillSegments() {
    this._fillControlSegments();
  }

  _fillControlSegments() {
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = amRoomEntities(this._hass, this._config.area_id);
    const locks = amUniqueEntities(roomEntities.filter(entity => amHasLabel(entity, 'lcars_room_control') && entity.entity_id.startsWith('lock.')));
    const power = amUniqueEntities(roomEntities.filter(entity =>
      amHasLabel(entity, 'powertoggle') || amHasLabel(entity, 'licht') ||
      (amHasLabel(entity, 'lcars_room_control') && !entity.entity_id.startsWith('lock.')) ||
      amHasLabel(entity, 'button')
    ));
    const climate = amUniqueEntities(roomEntities.filter(entity => amHasLabel(entity, 'thermostat')));
    const trv = amUniqueEntities(roomEntities.filter(entity => amHasLabel(entity, 'heizung')));
    const covers = amUniqueEntities(roomEntities.filter(entity => amHasLabel(entity, 'cover')));
    const media = amUniqueEntities(roomEntities.filter(entity => amHasLabel(entity, 'mediaplayer')));
    const infos = amInfoEntities(roomEntities, allEntities);
    this._addCards('.locks', locks);
    this._addCards('.power', power);
    this._addCards('.climate', climate);
    this._addCards('.trv', trv);
    this._addCards('.covers', covers);
    this._addCards('.mediaplayer', media);
    this._addCards('.grid', infos);
    this._fillAlarmSegments(allEntities);
  }

  _fillAlarmSegments(allEntities) {
    const yellowAlert = allEntities.find(entity => amHasAlarmLabel(entity, 'yellowalert'));
    const redAlert = allEntities.find(entity => amHasAlarmLabel(entity, 'redalert'));
    this._redAlertEntityId = redAlert?.entity_id || null;
    this._addCards('.buttons', yellowAlert ? [yellowAlert] : [], { alarmType: 'yellow' }, 'am-lcars-alarm-card');
    this._addCards('.buttons', redAlert ? [redAlert] : [], { alarmType: 'red', alarmColor: this._dc.alarm_color }, 'am-lcars-alarm-card');
  }

  _addSectionHeader(selector, label) {
    const container = this.querySelector(selector);
    if (!container) return;
    const header = document.createElement('div');
    header.className = 'am-section-header';
    header.textContent = label;
    container.appendChild(header);
  }

  _addViewNavigation() {
    const base = `${this._config.basepath}/room-${this._config.area_id}`;
    this._addNav('.actionborder', 'Control', base, this._view === 'control');
    this._addNav('.actionborder', 'Config', `${base}-config`, this._view === 'config');
    this._addNav('.actionborder', 'Statistik', `${base}-stats`, this._view === 'stats');
    this._addNav('.actionborder', 'All', `${base}-all`, this._view === 'all');
  }

  _trackCard(entityId, card) {
    const cards = this._cards.get(entityId) || [];
    cards.push(card);
    this._cards.set(entityId, cards);
  }

  _capsForSelector(selector) {
    const gridSelector = selector === '.grid' || selector.startsWith('.grid ');
    if (gridSelector && this._dc?.grid_caps !== undefined) return this._dc.grid_caps === true;
    return this._dc?.sensor_caps === true;
  }

  _addCards(selector, entities, config = {}, tag = null) {
    const container = this.querySelector(selector);
    if (!container) return;
    const gridSelector = selector === '.grid' || selector.startsWith('.grid ');
    const asSensor = gridSelector && (this._view === 'all'
      ? this._dc?.all_grid_as_sensor === true
      : this._dc?.grid_as_sensor === true);
    for (const entity of entities) {
      const state = this._hass.states[entity.entity_id];
      const cardTag = tag || amCardTagFor(entity, state, { asSensor });
      const cardConfig = { ...config, entity };
      if (cardConfig.caps === undefined && amCapsCardTags.has(cardTag)) {
        cardConfig.caps = this._capsForSelector(selector);
      }
      const card = document.createElement(cardTag);
      card.setConfig(cardConfig);
      card.hass = this._hass;
      container.appendChild(card);
      this._trackCard(entity.entity_id, card);
    }
  }

  _updateAlarmFrame() {
    if (!this.style || !this._hass) return;
    const redActive = this._redAlertEntityId
      && this._hass.states[this._redAlertEntityId]?.state === 'on';
    this.style.setProperty('--am-alert-frame-color',
      redActive ? (this._dc.alarm_color || amDefaultAlarmColor) : (this.colors?.color2 || amAlarmRoomColor));
  }

  _addNav(selector, label, path, active = false, icon = null) {
    const container = this.querySelector(selector);
    if (!container) return;
    const button = document.createElement('button');
    button.className = `am-nav${active ? ' active' : ''}`;
    if (active) button.setAttribute('aria-current', 'page');
    if (icon) {
      const iconElement = document.createElement('ha-icon');
      iconElement.setAttribute('icon', icon);
      iconElement.hass = this._hass;
      button.appendChild(iconElement);
    }
    const text = document.createElement('span');
    text.textContent = label;
    button.appendChild(text);
    button.addEventListener('click', () => amNavigate(button, path));
    container.appendChild(button);
    return button;
  }

  getCardSize() {
    return 3;
  }
}

customElements.define('am-lcars-room', AmLcarsRoom);

export { AmLcarsRoom, amCardTagFor, amIsSliderEntity, amNavigate, amRoomHtml };
