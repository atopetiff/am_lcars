import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amColorForTemp, amRender, amFormatValue, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .temp-sensor{display:flex;align-items:stretch;gap:0;width:300px;height:var(--am-base-height-sensor,30px);}
  .temp-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;
    background:var(--temp);color:#000;border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);padding:0 8px;}
  .temp-icon{width:var(--am-base-height-sensor,30px);height:var(--am-base-height-sensor,30px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:transparent;color:#000;cursor:pointer;}
  .temp-name{color:#000;font-size:12px;font-weight:700;letter-spacing:1px;
    text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .temp-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
    background:#000;color:var(--temp);font-size:16px;font-weight:700;letter-spacing:1px;
    white-space:nowrap;padding:0 4px;line-height:1;}
  .temp-value-text{align-self:flex-start;display:block;line-height:1;}
  .temp-value-line{position:absolute;left:4px;right:4px;bottom:0;height:2px;background:var(--temp);}
  .temp-cap{width:var(--am-base-height-sensor,30px);flex-shrink:0;background:var(--temp);border-radius:0 var(--am-sensor-radius,15px) var(--am-sensor-radius,15px) 0;}
  .temp-sensor.no-caps{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:100%;column-gap:4px;background:#000;}
  .temp-sensor.no-caps .temp-main{grid-column:1;grid-row:1;gap:4px;padding:0 0 0 4px;border-radius:0;background:#000;color:#fff;}
  .temp-sensor.no-caps .temp-icon{width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);color:#fff;}
  .temp-sensor.no-caps .temp-icon :is(ha-icon,ha-state-icon){width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);--mdc-icon-size:var(--am-no-caps-icon-size,15px);}
  .temp-sensor.no-caps .temp-name{color:#fff;}
  .temp-sensor.no-caps .temp-value{position:static;grid-column:2;grid-row:1;padding:0 4px 0 0;background:#000;color:var(--temp);}
  .temp-sensor.no-caps .temp-value-line{left:0;right:auto;bottom:0;width:100%;height:2px;}
  .temp-sensor.no-caps .temp-cap{display:none;}
  .temp-sensor,.temp-sensor *{font-weight:700;}
`);

function amTemperatureHtml(info, caps = true) {
  const { unavailable, name, icon, state, attrs } = info;
  const temp = Number(state?.state);
  const color = amColorForTemp(temp);
  const unit = attrs.unit_of_measurement || '°C';
  return `<div class="temp-sensor ${caps ? '' : 'no-caps'} ${unavailable ? 'unavailable' : ''}" style="--temp:${color}">
    <div class="temp-main">
      <button class="temp-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
      <span class="temp-name">${amEscape(name)}</span>
    </div>
    <div class="temp-value"><span class="temp-value-text">${amEscape(amFormatValue(state?.state || 'unknown', unit, info.displayPrecision))}</span><div class="temp-value-line"></div></div>
    <div class="temp-cap"></div>
  </div>`;
}

class AmLcarsTemperatureCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    amRender(this, amTemperatureHtml(amInfo(this), this._config.caps !== false), () => {
      amBindMoreInfo(this, '.temp-sensor');
    });
  }
}

customElements.define('am-lcars-temperature-card', AmLcarsTemperatureCard);

export { AmLcarsTemperatureCard };
