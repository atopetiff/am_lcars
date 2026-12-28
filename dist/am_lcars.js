const amDefaultColors = { color1: '#c69', color2: '#cc99cc', color3: '#99f', color4: '#99c' };

function amEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function amRoomStyles(c) {
  return `
    :host{background:black;overflow:hidden}
    .room{height:100%;width:100%;max-height:calc(100vh - var(--header-height));margin:0;background:black;
      display:grid;overflow:hidden;
      grid-template-columns:30px 50px 6px 1fr 1fr 6px 24px 20px 4px 10px;
      grid-template-rows:calc(env(safe-area-inset-top) * 0.6) 0.7fr 0.3fr 22px 8px 4px 8px 22px 1.3fr 30px 30px;
      gap:0;grid-auto-flow:row;
      grid-template-areas:
        "infoborder . . . . . . . . side"
        "infoborder grid grid grid grid grid grid grid . side"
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
    .rooms{grid-area:rooms;background-color:${c.color3}}
    .side{grid-area:side;background-color:${c.color2}}
    .corner{grid-area:corner;z-index:1}
    .content{grid-area:content;z-index:90}
    .infoborder{grid-area:infoborder;background-color:${c.color4}}
    .footer{grid-area:footer}
    .header{grid-area:header}
    .title{grid-area:title}
    .graph{grid-area:graph}
    .grid{grid-area:grid;display:flex;flex-wrap:wrap;gap:5px;align-content:flex-end;padding:4px;overflow-x:hidden;overflow-y:auto;margin-bottom:-18px;border-radius:0 0 0 25px}
    .grid>*{flex-basis:120px;flex-grow:1}
    .grid am-lcars-entity-card{height:auto!important}
    .grid .am-entity{height:30px}
    .grid .am-icon{width:30px;height:30px}
    .buttons{grid-area:buttons;display:flex;gap:6px}
    .buttons>*{flex-basis:50px;flex-grow:1;flex-shrink:1}
    .actionborder{grid-area:actionborder;border-top:10px solid ${c.color2};display:flex;flex-direction:column;gap:4px;padding:4px 0}
    .content{grid-area:content;background-color:black;margin-top:-15px;margin-bottom:-20px;z-index:1;border-top-left-radius:20px;border-bottom-right-radius:20px;overflow:auto;display:flex;flex-direction:column;gap:6px}
    .content>.locks,.content>.power,.content>.covers{display:flex;flex-wrap:wrap;gap:6px}
    .content>.locks>*,.content>.power>*,.content>.covers>*{flex-basis:135px;flex-grow:1;flex-shrink:1}
    .content>.climate,.content>.trv,.content>.mediaplayer{display:flex;flex-direction:column;overflow:visible;gap:4px}
    .footer{grid-area:footer;background-color:${c.color4};border-bottom-left-radius:50px;position:relative}
    .header{grid-area:header;background-color:${c.color2};border-top-left-radius:50px;position:relative}
    .title{grid-area:title;background-color:black;display:grid;grid-template-columns:1fr auto 20px;grid-template-rows:1fr;align-items:center;padding-left:4px}
    .title>.fill{height:100%;background-color:${c.color2}}
    .title>span{font-family:'Antonio',monospace,Arial,sans-serif;text-transform:uppercase;font-size:22px;line-height:20px;padding:0 4px 1px}
    .title>.end{height:100%;background-color:${c.color1};border-top-right-radius:100%;border-bottom-right-radius:100%}
    .footer:after,.header:after{content:"";position:absolute;height:calc(100% - 8px);background:black}
    .footer:after{width:calc(100% - 30px);left:30px;bottom:8px;right:0;border-bottom-left-radius:50px}
    .header:after{width:calc(100% - 80px);left:80px;top:8px;border-top-left-radius:50px}
    .am-nav{width:100%;height:45px;border:0;border-radius:22.5px;background:${c.color3};color:#000;font-family:'Antonio',monospace,Arial,sans-serif;font-weight:700;letter-spacing:1px;cursor:pointer}
  `;
}

function amRoomHtml(roomName) {
  return `
    <ha-card class="room">
      <div class="rooms"></div>
      <div class="side"></div>
      <div class="corner"></div>
      <div class="actionborder"></div>
      <div class="content">
        <div class="locks"></div>
        <div class="power"></div>
        <div class="climate"></div>
        <div class="trv"></div>
        <div class="covers"></div>
        <div class="mediaplayer"></div>
      </div>
      <div class="infoborder"></div>
      <div class="footer"></div>
      <div class="header"></div>
      <div class="title"><div class="fill"></div><span>${amEscape(roomName)}</span><div class="end"></div></div>
      <div class="graph"></div>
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

class AmLcarsEntityCard extends HTMLElement {
  setConfig(config) {
    this._config = config;
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    const entity = this._config.entity;
    const state = this._hass.states[entity.entity_id];
    const domain = entity.entity_id.split('.')[0];
    const active = ['on', 'playing', 'heat', 'locked', 'open'].includes(state?.state);
    const unavailable = !state || state.state === 'unavailable';
    const readOnly = ['sensor', 'binary_sensor'].includes(domain);
    const name = entity.name || state?.attributes.friendly_name || entity.entity_id;
    const icon = entity.icon || state?.attributes.icon || 'mdi:help';
    const unit = state?.attributes.unit_of_measurement || '';
    let value = state?.state || 'unknown';
    if (['switch', 'light', 'fan', 'binary_sensor'].includes(domain)) value = active ? 'EIN' : 'AUS';
    if (domain === 'lock') value = state?.state === 'locked' ? 'VERSCHLOSSEN' : 'AUFGESCHLOSSEN';
    if (unit && !['switch', 'light', 'fan', 'binary_sensor', 'lock'].includes(domain)) value = `${value} ${unit}`;
    this.innerHTML = `
      <style>
        :host{display:block}
        .am-entity{display:flex;align-items:stretch;height:45px;background:var(--inactive,#dda15e);color:#000;border-radius:22.5px;overflow:hidden;cursor:pointer}
        .am-entity.active{background:var(--active,#cc99cc)}
        .am-entity.readonly{cursor:default}
        .am-entity.unavailable{opacity:.5}
        .am-icon{width:45px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--active,#cc99cc)}
        .am-icon ha-icon{--mdc-icon-size:24px;color:#000}
        .am-sep{width:4px;flex-shrink:0;background:#000}
        .am-name{flex:1;min-width:0;display:flex;align-items:center;padding:0 8px;font-family:'Antonio',monospace,Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .am-value{display:flex;align-items:center;padding:0 8px;font-family:'Antonio',monospace,Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;white-space:nowrap}
      </style>
      <div class="am-entity ${active ? 'active' : ''} ${readOnly ? 'readonly' : ''} ${unavailable ? 'unavailable' : ''}">
        <div class="am-icon"><ha-icon icon="${amEscape(icon)}"></ha-icon></div>
        <div class="am-sep"></div>
        <div class="am-name">${amEscape(name)}</div>
        <div class="am-value">${amEscape(value)}</div>
      </div>
    `;
    const root = this.querySelector('.am-entity');
    if (!readOnly) {
      root.addEventListener('click', () => this._action(domain));
    }
  }

  _action(domain) {
    const entityId = this._config.entity.entity_id;
    const action = ['switch', 'light', 'fan'].includes(domain) ? 'toggle' : 'more-info';
    this.dispatchEvent(new CustomEvent('hass-action', {
      bubbles: true,
      composed: true,
      detail: {
        config: { entity: entityId, tap_action: { action } },
        action: 'tap'
      }
    }));
  }
}

customElements.define('am-lcars-entity-card', AmLcarsEntityCard);

class AmLcarsRoom extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this.config = config;
    this._dc = config.dashboardConfig || { absolute_fullscreen: false };
    this.colors = amDefaultColors;
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    this.innerHTML = `<style>${amRoomStyles(this.colors)}</style>${amRoomHtml(this.config.room)}`;
    this._fillSegments();
  }

  _fillSegments() {
    const areaId = this._config.area_id;
    const devices = Object.values(this._hass.devices || {})
      .filter(device => device.area_id === areaId)
      .map(device => device.id);
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = allEntities.filter(entity =>
      entity.area_id === areaId || (entity.device_id && devices.includes(entity.device_id))
    );
    const everyroom = allEntities.filter(entity => (entity.labels || []).includes('everyroom'));
    const hasLabel = (entity, label) => (entity.labels || []).includes(label);
    const unique = entities => [...new Map(entities.map(entity => [entity.entity_id, entity])).values()];
    const locks = unique(roomEntities.filter(entity => hasLabel(entity, 'lcars_room_control') && entity.entity_id.startsWith('lock.')));
    const power = unique(roomEntities.filter(entity =>
      hasLabel(entity, 'powertoggle') || hasLabel(entity, 'licht') ||
      (hasLabel(entity, 'lcars_room_control') && !entity.entity_id.startsWith('lock.')) ||
      hasLabel(entity, 'button')
    ));
    const climate = unique(roomEntities.filter(entity => hasLabel(entity, 'thermostat')));
    const trv = unique(roomEntities.filter(entity => hasLabel(entity, 'heizung')));
    const covers = unique(roomEntities.filter(entity => hasLabel(entity, 'cover')));
    const media = unique(roomEntities.filter(entity => (entity.labels || []).map(label => label.toLowerCase()).includes('mediaplayer')));
    const infos = unique([...everyroom, ...roomEntities].filter(entity => hasLabel(entity, 'info')));
    this._addCards('.locks', locks);
    this._addCards('.power', power);
    this._addCards('.climate', climate);
    this._addCards('.trv', trv);
    this._addCards('.covers', covers);
    this._addCards('.mediaplayer', media);
    this._addCards('.grid', infos);
    this._addNav('.rooms', 'Räume', `${this._config.basepath}/floor-${this._config.floor_id}`);
  }

  _addCards(selector, entities) {
    const container = this.querySelector(selector);
    if (!container) return;
    for (const entity of entities) {
      const card = document.createElement('am-lcars-entity-card');
      card.setConfig({ entity });
      card.hass = this._hass;
      container.appendChild(card);
    }
  }

  _addNav(selector, label, path) {
    const container = this.querySelector(selector);
    if (!container) return;
    const button = document.createElement('button');
    button.className = 'am-nav';
    button.textContent = label;
    button.addEventListener('click', () => amNavigate(button, path));
    container.appendChild(button);
  }

  getCardSize() {
    return 3;
  }
}

customElements.define('am-lcars-room', AmLcarsRoom);

class AmLcarsDashboardStrategy extends HTMLElement {
  static async generate(config = {}, hass) {
    const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    const areas = Object.values(hass.areas || {});
    const segment = document.location.pathname.split('/').filter(Boolean)[0];
    const base = segment ? `/${segment}` : '/lovelace';
    const floorPath = floor => `floor-${floor.floor_id}`;
    const roomPath = area => `room-${area.area_id}`;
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
        cards: [
          {
            type: 'custom:am-lcars-room',
            room: room.name,
            area_id: room.area_id,
            floor_id: room.floor_id,
            basepath: base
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
