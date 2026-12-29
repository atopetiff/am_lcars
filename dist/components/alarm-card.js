import {
  amAddComponentStyles,
  amInfo,
  amEscape,
  amRender,
  amIconHtml,
  amMoreInfo,
  amDispatch,
  amDefaultAlarmColor,
  amDefaultYellowAlertColor,
  amAlarmRoomColor
} from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  am-lcars-alarm-card{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
  am-lcars-alarm-card .am-entity,am-lcars-alarm-card .am-entity.active{height:30px;border-radius:0;background:var(--alarm-color);cursor:default}
  am-lcars-alarm-card .am-icon{width:35px;height:30px;background:var(--alarm-color);cursor:pointer}
  am-lcars-alarm-card .am-name{align-items:flex-end;justify-content:flex-end;text-align:right;padding:0 8px 4px;background:var(--alarm-color);font-size:12px;cursor:pointer}
  am-lcars-alarm-card,am-lcars-alarm-card *{color:#000}
`);

class AmLcarsAlarmCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    const activeColor = this._config.alarmType === 'red'
      ? (this._config.alarmColor || amDefaultAlarmColor)
      : amDefaultYellowAlertColor;
    const color = info.active ? activeColor : `var(--am-room-color-2, ${amAlarmRoomColor})`;
    const fallbackName = this._config.alarmType === 'red' ? 'Red Alert' : 'Yellow Alert';
    const name = info.name === info.entity.entity_id ? fallbackName : info.name;
    amRender(this, `
      <div class="am-entity am-alarm ${info.active ? 'active' : ''} ${info.unavailable ? 'unavailable' : ''}" style="--alarm-color:${amEscape(color)}">
        <div class="am-icon">${amIconHtml(info.icon, info.entity.entity_id)}</div>
        <div class="am-sep"></div>
        <div class="am-name">${amEscape(name)}</div>
      </div>
    `, () => {
      this.querySelector('.am-icon').addEventListener('click', () => amMoreInfo(this));
      this.querySelector('.am-name').addEventListener('click', () => amDispatch(this, { action: 'toggle' }));
    });
  }
}

customElements.define('am-lcars-alarm-card', AmLcarsAlarmCard);

export { AmLcarsAlarmCard };
