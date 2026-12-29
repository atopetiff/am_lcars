import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amColorForHumidity, amRender, amFormatValue, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .humidity-sensor{width:300px;height:var(--am-base-height-sensor,30px);}
  .humidity-sensor.with-caps{display:flex;align-items:stretch;}
  .humidity-sensor.with-caps .humidity-icon{width:var(--am-base-height-sensor,30px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:var(--humidity);color:#000;cursor:pointer;border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);}
  .humidity-center{flex:1;min-width:0;display:flex;flex-direction:column;background:#000;}
  .humidity-top{display:flex;align-items:stretch;gap:0;width:100%;height:calc(var(--am-base-height-sensor,30px) - 6px);}
  .humidity-sensor.with-caps .humidity-main{flex:1;min-width:0;display:flex;align-items:center;
    background:#000;color:#fff;padding:0 8px;}
  .humidity-name{color:#fff;font-size:12px;font-weight:700;letter-spacing:1px;
    text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .humidity-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
    background:#000;color:var(--humidity);font-size:16px;font-weight:700;letter-spacing:1px;
    white-space:nowrap;padding:0 4px;line-height:1;}
  .humidity-value-text{align-self:flex-start;display:block;line-height:1;}
  .humidity-cap{width:var(--am-base-height-sensor,30px);flex-shrink:0;background:var(--humidity);border-radius:0 var(--am-sensor-radius,15px) var(--am-sensor-radius,15px) 0;}
  .humidity-sensor.with-caps .humidity-slider{position:relative;width:calc(100% - 8px);height:6px;margin:0 4px;
    background:#333;overflow:hidden;}
  .humidity-sensor.no-caps{display:flex;flex-direction:column;background:#000;}
  .humidity-sensor.no-caps .humidity-top{gap:4px;}
  .humidity-sensor.no-caps .humidity-main{flex:1;min-width:0;display:flex;align-items:center;gap:4px;
    background:#000;color:#fff;padding:0 0 0 4px;}
  .humidity-sensor.no-caps .humidity-icon{width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:transparent;color:#fff;cursor:pointer;}
  .humidity-sensor.no-caps .humidity-icon :is(ha-icon,ha-state-icon){width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);--mdc-icon-size:var(--am-no-caps-icon-size,15px);}
  .humidity-sensor.no-caps .humidity-value{padding:0 4px 0 0;}
  .humidity-sensor.no-caps .humidity-slider{position:relative;width:100%;height:6px;background:#333;overflow:hidden;}
  .humidity-slider-fill{position:absolute;left:0;top:0;bottom:0;width:var(--value);background:var(--humidity);}
  .humidity-slider-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
    background:#000;z-index:1;}
`);

function amHumidityHtml(info, caps = true) {
  const { unavailable, name, icon, state, attrs } = info;
  const value = Number(state?.state);
  const color = amColorForHumidity(value);
  const unit = attrs.unit_of_measurement || '%';
  const formatted = amEscape(amFormatValue(state?.state || 'unknown', unit, info.displayPrecision));
  if (!caps) {
    return `<div class="humidity-sensor no-caps ${unavailable ? 'unavailable' : ''}" style="--humidity:${color};--value:${value}%">
      <div class="humidity-top">
        <div class="humidity-main">
          <button class="humidity-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
          <span class="humidity-name">${amEscape(name)}</span>
        </div>
        <div class="humidity-value"><span class="humidity-value-text">${formatted}</span></div>
      </div>
      <div class="humidity-slider" aria-hidden="true"><div class="humidity-slider-fill"></div><div class="humidity-slider-thumb"></div></div>
    </div>`;
  }
  return `<div class="humidity-sensor with-caps ${unavailable ? 'unavailable' : ''}" style="--humidity:${color};--value:${value}%">
    <button class="humidity-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <div class="humidity-center">
      <div class="humidity-top">
        <div class="humidity-main"><span class="humidity-name">${amEscape(name)}</span></div>
        <div class="humidity-value"><span class="humidity-value-text">${formatted}</span></div>
      </div>
      <div class="humidity-slider" aria-hidden="true"><div class="humidity-slider-fill"></div><div class="humidity-slider-thumb"></div></div>
    </div>
    <div class="humidity-cap"></div>
  </div>`;
}

class AmLcarsHumidityCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    amRender(this, amHumidityHtml(amInfo(this), this._config.caps !== false), () => {
      amBindMoreInfo(this, '.humidity-sensor');
    });
  }
}

customElements.define('am-lcars-humidity-card', AmLcarsHumidityCard);

export { AmLcarsHumidityCard };
