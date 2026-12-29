import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amRender, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .binary-sensor{display:flex;align-items:stretch;width:300px;height:var(--am-base-height-sensor,30px);--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);--state:var(--inactive);}
  .binary-sensor.on{--state:var(--active);}
  .binary-main{flex:1;min-width:0;display:flex;align-items:stretch;gap:0;
    background:var(--state);border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);}
  .binary-label{display:flex;align-items:center;gap:8px;flex-shrink:0;
    background:var(--active);color:#000;padding:0 8px;border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);}
  .binary-separator{width:4px;flex-shrink:0;background:#000;}
  .binary-free{flex:1;min-width:0;background:var(--state);}
  .binary-icon{width:var(--am-base-height-sensor,30px);height:var(--am-base-height-sensor,30px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
  .binary-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
    text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .binary-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
    background:#000;color:var(--state);font-size:16px;font-weight:700;letter-spacing:1px;
    white-space:nowrap;padding:0 4px;line-height:1;}
  .binary-value-text{align-self:flex-start;display:block;line-height:1;}
  .binary-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:var(--state);}
  .binary-cap{width:var(--am-base-height-sensor,30px);flex-shrink:0;background:var(--state);border-radius:0 var(--am-sensor-radius,15px) var(--am-sensor-radius,15px) 0;}
  .binary-sensor.no-caps{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:100%;column-gap:4px;background:#000;}
  .binary-sensor.no-caps .binary-main{grid-column:1;grid-row:1;border-radius:0;background:#000;}
  .binary-sensor.no-caps .binary-label{gap:4px;padding:0 0 0 4px;border-radius:0;background:#000;color:#fff;}
  .binary-sensor.no-caps .binary-icon{width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);color:#fff;}
  .binary-sensor.no-caps .binary-icon :is(ha-icon,ha-state-icon){width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);--mdc-icon-size:var(--am-no-caps-icon-size,15px);}
  .binary-sensor.no-caps .binary-name{color:#fff;}
  .binary-sensor.no-caps .binary-separator,.binary-sensor.no-caps .binary-free{display:none;}
  .binary-sensor.no-caps .binary-value{position:static;grid-column:2;grid-row:1;padding:0 4px 0 0;}
  .binary-sensor.no-caps .binary-value-line{left:0;right:auto;bottom:0;width:100%;height:2px;}
  .binary-sensor.no-caps .binary-cap{display:none;}
  .binary-sensor,.binary-sensor *{font-weight:700;}
`);

function amBinaryHtml(info, caps = true) {
  const { unavailable, name, icon, state } = info;
  const on = state?.state === 'on';
  const label = on ? 'EIN' : 'AUS';
  return `<div class="binary-sensor ${on ? 'on' : ''} ${caps ? '' : 'no-caps'} ${unavailable ? 'unavailable' : ''}">
    <div class="binary-main">
      <div class="binary-label">
        <button class="binary-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
        <span class="binary-name">${amEscape(name)}</span>
      </div>
      <div class="binary-separator"></div>
      <div class="binary-free"></div>
    </div>
    <div class="binary-value"><span class="binary-value-text">${label}</span><div class="binary-value-line"></div></div>
    <div class="binary-cap"></div>
  </div>`;
}

class AmLcarsBinaryCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    amRender(this, amBinaryHtml(amInfo(this), this._config.caps !== false), () => {
      amBindMoreInfo(this, '.binary-sensor');
    });
  }
}

customElements.define('am-lcars-binary-card', AmLcarsBinaryCard);

export { AmLcarsBinaryCard };
