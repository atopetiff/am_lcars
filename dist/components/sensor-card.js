import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amRender, amFormatValue, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .sensor{display:flex;align-items:stretch;gap:0;width:300px;height:var(--am-base-height-sensor,30px);}
  .sensor-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
    background:#fff;color:#000;border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);padding:0 8px;}
  .sensor-icon{width:var(--am-base-height-sensor,30px);height:var(--am-base-height-sensor,30px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
  .sensor-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
    text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .sensor-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
    background:#000;color:#fff;font-size:16px;font-weight:700;letter-spacing:1px;white-space:nowrap;padding:0 4px;line-height:1;}
  .sensor-value-text{align-self:flex-start;display:block;line-height:1;}
  .sensor-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:#fff;}
  .sensor-cap{width:var(--am-base-height-sensor,30px);flex-shrink:0;background:#fff;border-radius:0 var(--am-sensor-radius,15px) var(--am-sensor-radius,15px) 0;}
  .sensor.no-caps{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:100%;column-gap:4px;background:#000;}
  .sensor.no-caps .sensor-main{grid-column:1;grid-row:1;gap:4px;padding:0 0 0 4px;border-radius:0;background:#000;color:#fff;}
  .sensor.no-caps .sensor-icon{width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);color:#fff;}
  .sensor.no-caps .sensor-icon :is(ha-icon,ha-state-icon){width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);--mdc-icon-size:var(--am-no-caps-icon-size,15px);}
  .sensor.no-caps .sensor-name{color:#fff;}
  .sensor.no-caps .sensor-value{position:static;grid-column:2;grid-row:1;padding:0 4px 0 0;background:#000;color:#fff;}
  .sensor.no-caps .sensor-value-line{left:0;right:auto;bottom:0;width:100%;height:2px;}
  .sensor.no-caps .sensor-cap{display:none;}
`);

function amSensorHtml(info, caps = true) {
  const { unavailable, name, icon, state, attrs } = info;
  const unit = attrs.unit_of_measurement || '';
  const value = amFormatValue(state?.state || 'unknown', unit, info.displayPrecision);
  return `<div class="sensor ${caps ? '' : 'no-caps'} ${unavailable ? 'unavailable' : ''}">
    <div class="sensor-main">
      <button class="sensor-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
      <span class="sensor-name">${amEscape(name)}</span>
    </div>
    <div class="sensor-value"><span class="sensor-value-text">${amEscape(value)}</span><div class="sensor-value-line"></div></div>
    <div class="sensor-cap"></div>
  </div>`;
}

class AmLcarsSensorCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    amRender(this, amSensorHtml(amInfo(this), this._config.caps !== false), () => {
      amBindMoreInfo(this, '.sensor-icon');
    });
  }
}

customElements.define('am-lcars-sensor-card', AmLcarsSensorCard);

export { AmLcarsSensorCard };
