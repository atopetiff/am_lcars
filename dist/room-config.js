import { AmLcarsRoom, amRoomHtml } from './room.js';
import {
  amHasLabel,
  amConfigContentEntities,
  amUniqueEntities,
  amRoomEntities,
  amInfoEntities,
  amConfigEntityGroups,
  amSchedulerCardInstalled,
  amSchedulerEntities,
  amSchedulerConfig
} from './config.js';

function amConfigContentHtml() {
  return `
    <div class="everyroomconfigheader textheader"></div>
    <div class="everyroomconfig"></div>
    <div class="configheader textheader"></div>
    <div class="config"></div>
    <div class="scenesheader textheader"></div>
    <div class="scenes"></div>
    <div class="scriptsheader textheader"></div>
    <div class="scripts"></div>
    <div class="automationsheader textheader"></div>
    <div class="automations"></div>
    <div class="climate"></div>
    <div class="trv"></div>
    <div class="covers"></div>
    <div class="scheduler"></div>
    <div class="hiddenbtnheader textheader"></div>
    <div class="hiddenbtn"></div>
    <div class="colorheader textheader"></div>
    <div class="color"></div>`;
}

function amConfigStyles() {
  return `
    .content{gap:4px;}
    .content>.everyroomconfig,.content>.config,.content>.scenes,.content>.scripts,
    .content>.automations,.content>.hiddenbtn,.content>.color{display:flex;flex-wrap:wrap;gap:6px;}
    .content>.everyroomconfig>*,.content>.config>*,.content>.scenes>*,.content>.scripts>*,
    .content>.automations>*,.content>.hiddenbtn>*,.content>.color>*{flex-basis:135px;flex-grow:1;flex-shrink:1;min-width:0;max-width:100%;}
    .content>.scheduler{display:flex;flex-direction:column;gap:6px;}
    .scheduler{--ha-card-background:black;--switch-checked-color:var(--am-room-color-1,#cc6699);--switch-checked-button-color:var(--am-room-color-1,#cc6699);--switch-checked-track-color:var(--am-room-color-1,#cc6699);--icon-primary-color:var(--am-room-color-1,#cc6699);--wa-color-on-normal:var(--am-room-color-1,#cc6699);--wa-color-brand-on-normal:var(--am-room-color-1,#cc6699);}
  `;
}

class AmLcarsRoomConfig extends AmLcarsRoom {
  setConfig(config) {
    super.setConfig({ ...config, view: 'config' });
  }

  _roomHtml() {
    return amRoomHtml(this.config.room, amConfigContentHtml(), this._layout());
  }

  _additionalStyles() {
    return amConfigStyles();
  }

  _layout() {
    return { leftWidth: '150px', showGraph: false, contentHeight: '2fr' };
  }

  _fillSegments() {
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = amRoomEntities(this._hass, this._config.area_id);
    const contentEntities = amConfigContentEntities(roomEntities);
    const roomEntityIds = new Set(roomEntities.map(entity => entity.entity_id));
    const contentEntityIds = new Set(contentEntities.map(entity => entity.entity_id));
    const globalEntities = allEntities.filter(entity =>
      !roomEntityIds.has(entity.entity_id) || contentEntityIds.has(entity.entity_id)
    );
    const groups = amConfigEntityGroups(contentEntities, globalEntities);
    this._fillAlarmSegments(allEntities);

    this._addSectionHeader('.everyroomconfigheader', 'Global');
    this._addCards('.everyroomconfig', groups.global);
    this._addSectionHeader('.configheader', 'Config');
    this._addCards('.config', groups.config);
    this._addSectionHeader('.scenesheader', 'Scenes');
    this._addCards('.scenes', groups.scenes);
    this._addSectionHeader('.scriptsheader', 'Scripts');
    this._addCards('.scripts', groups.scripts);
    this._addSectionHeader('.automationsheader', 'Automations');
    this._addCards('.automations', groups.automations);

    this._addCards('.climate', amUniqueEntities(contentEntities.filter(entity => amHasLabel(entity, 'thermostat'))));
    this._addCards('.trv', amUniqueEntities(contentEntities.filter(entity => amHasLabel(entity, 'heizung'))));
    this._addCards('.covers', amUniqueEntities(contentEntities.filter(entity => amHasLabel(entity, 'cover'))));

    this._addSchedulerCard();

    this._addSectionHeader('.hiddenbtnheader', 'Hidden Buttons');
    this._addCards('.hiddenbtn', groups.hiddenButtons);
    this._addSectionHeader('.colorheader', 'Color');
    this._addCards('.color', groups.colors);
    this._addCards('.grid', amInfoEntities(roomEntities, allEntities), { caps: this._dc?.grid_caps === true });
  }

  _addSchedulerCard() {
    if (this._dc?.use_scheduler_card !== true || !amSchedulerCardInstalled()) return;
    const container = this.querySelector('.scheduler');
    if (!container) return;
    const entities = amSchedulerEntities(this._hass, this._config.area_id);
    const card = document.createElement('scheduler-card');
    if (typeof card.setConfig !== 'function') return;
    card.setConfig(amSchedulerConfig(entities));
    card.hass = this._hass;
    container.appendChild(card);
    for (const entity of entities) this._trackCard(entity.entity_id, card);
  }
}

customElements.define('am-lcars-room-config', AmLcarsRoomConfig);

export { AmLcarsRoomConfig, amConfigContentHtml, amConfigStyles };
