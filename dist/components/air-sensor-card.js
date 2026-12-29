import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amRender, amFormatValue, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

const amAirColors = {
  good: '#66BB6A',
  moderate: '#FFD54A',
  poor: '#FF9800',
  bad: '#F44336',
  veryBad: '#7B1F3A',
  purple: '#C99CFF',
  hazardous: '#8E44AD',
  unknown: '#9999FF'
};

const amAirScales = {
  vocMass: {
    max: 3000,
    bands: [
      { max: 300, color: amAirColors.good },
      { max: 500, color: amAirColors.moderate },
      { max: 1000, color: amAirColors.poor },
      { max: 3000, color: amAirColors.bad },
      { max: Infinity, color: amAirColors.veryBad }
    ]
  },
  vocPpb: {
    max: 3000,
    bands: [
      { max: 88, color: amAirColors.good },
      { max: 262, color: amAirColors.moderate },
      { max: 661, color: amAirColors.poor },
      { max: 2201, color: amAirColors.bad },
      { max: Infinity, color: amAirColors.veryBad }
    ]
  },
  vocPpm: {
    max: 3,
    bands: [
      { max: 0.088, color: amAirColors.good },
      { max: 0.262, color: amAirColors.moderate },
      { max: 0.661, color: amAirColors.poor },
      { max: 2.201, color: amAirColors.bad },
      { max: Infinity, color: amAirColors.veryBad }
    ]
  },
  co2: {
    max: 4000,
    bands: [
      { max: 1000, color: amAirColors.good },
      { max: 1500, color: amAirColors.moderate },
      { max: 2500, color: amAirColors.poor },
      { max: Infinity, color: amAirColors.bad }
    ]
  },
  aqi: {
    max: 500,
    bands: [
      { max: 51, color: amAirColors.good },
      { max: 101, color: amAirColors.moderate },
      { max: 151, color: amAirColors.poor },
      { max: 201, color: amAirColors.bad },
      { max: 301, color: amAirColors.purple },
      { max: Infinity, color: amAirColors.hazardous }
    ]
  }
};

const amAqiStateValues = {
  good: 25,
  moderate: 75,
  unhealthy_for_sensitive_groups: 125,
  usg: 125,
  unhealthy: 175,
  poor: 175,
  very_unhealthy: 250,
  hazardous: 350
};

amAddComponentStyles(`
  .air-sensor{width:300px;height:var(--am-base-height-sensor,30px);}
  .air-sensor.with-caps{display:flex;align-items:stretch;}
  .air-sensor.with-caps .air-icon{width:var(--am-base-height-sensor,30px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:var(--air-color);color:#000;cursor:pointer;border-radius:var(--am-sensor-radius,15px) 0 0 var(--am-sensor-radius,15px);}
  .air-center{flex:1;min-width:0;display:flex;flex-direction:column;background:#000;}
  .air-top{display:flex;align-items:stretch;gap:0;width:100%;height:calc(var(--am-base-height-sensor,30px) - 6px);}
  .air-sensor.with-caps .air-main{flex:1;min-width:0;display:flex;align-items:center;background:#000;color:#fff;padding:0 8px;}
  .air-name{color:#fff;font-size:12px;font-weight:700;letter-spacing:1px;
    text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .air-value{position:relative;flex:0 0 auto;display:flex;align-items:flex-start;justify-content:center;
    background:#000;color:var(--air-color);font-size:16px;font-weight:700;letter-spacing:1px;
    white-space:nowrap;padding:0 4px;line-height:1;}
  .air-value-text{align-self:flex-start;display:block;line-height:1;}
  .air-cap{width:var(--am-base-height-sensor,30px);flex-shrink:0;background:var(--air-color);border-radius:0 var(--am-sensor-radius,15px) var(--am-sensor-radius,15px) 0;}
  .air-sensor.with-caps .air-slider{position:relative;width:calc(100% - 8px);height:6px;margin:0 4px;background:#333;overflow:hidden;}
  .air-sensor.no-caps{display:flex;flex-direction:column;background:#000;}
  .air-sensor.no-caps .air-top{gap:4px;}
  .air-sensor.no-caps .air-main{flex:1;min-width:0;display:flex;align-items:center;gap:4px;
    background:#000;color:#fff;padding:0 0 0 4px;}
  .air-sensor.no-caps .air-icon{width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;background:transparent;color:#fff;cursor:pointer;}
  .air-sensor.no-caps .air-icon :is(ha-icon,ha-state-icon){width:var(--am-no-caps-icon-size,15px);height:var(--am-no-caps-icon-size,15px);--mdc-icon-size:var(--am-no-caps-icon-size,15px);}
  .air-sensor.no-caps .air-value{padding:0 4px 0 0;}
  .air-sensor.no-caps .air-slider{position:relative;width:100%;height:6px;background:#333;overflow:hidden;}
  .air-slider-fill{position:absolute;left:0;top:0;bottom:0;width:var(--value);background:var(--air-color);}
  .air-slider-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;background:#000;z-index:1;}
  .air-sensor,.air-sensor *{font-weight:700;}
`);

function amAirScaleFor(kind, unit = '', deviceClass = '') {
  const normalizedUnit = String(unit || '').trim().toLowerCase().replace('μ', 'µ');
  if (kind === 'voc') {
    if (normalizedUnit === 'ppm') return amAirScales.vocPpm;
    if (normalizedUnit === 'ppb') return amAirScales.vocPpb;
    if (normalizedUnit.includes('µg') || normalizedUnit.includes('ug') || normalizedUnit.includes('mg')) return amAirScales.vocMass;
    return deviceClass === 'volatile_organic_compounds_parts' ? amAirScales.vocPpb : amAirScales.vocMass;
  }
  return kind === 'co2' ? amAirScales.co2 : amAirScales.aqi;
}

function amAirScaleValue(info, kind, scale) {
  const raw = info.state?.state;
  if (raw === undefined || raw === null || String(raw).trim() === '') return null;
  let value = Number(raw);
  if (!Number.isFinite(value)) {
    if (kind === 'air-quality') {
      const key = String(raw).trim().toLowerCase().replace(/[\s-]+/g, '_');
      return amAqiStateValues[key] ?? null;
    }
    return null;
  }
  const unit = String(info.attrs.unit_of_measurement || '').trim().toLowerCase().replace('μ', 'µ');
  if (kind === 'voc') {
    if (scale === amAirScales.vocMass && unit === 'mg/m³') value *= 1000;
    if (scale === amAirScales.vocPpm && unit === 'ppb') value /= 1000;
    if (scale === amAirScales.vocPpb && unit === 'ppm') value *= 1000;
  }
  return value;
}

function amAirColor(scale, value) {
  if (value === null || !Number.isFinite(value)) return amAirColors.unknown;
  const band = scale.bands.find(entry => value < entry.max);
  return (band || scale.bands[scale.bands.length - 1]).color;
}

function amAirPercent(scale, value) {
  if (value === null || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, (value / scale.max) * 100));
}

function amAirSensorHtml(info, caps, kind) {
  const { unavailable, name, icon, state, attrs } = info;
  const deviceClass = attrs.device_class || info.entity.device_class || '';
  const unit = attrs.unit_of_measurement || (kind === 'voc'
    ? (deviceClass === 'volatile_organic_compounds_parts' ? 'ppb' : 'µg/m³')
    : kind === 'co2' ? 'ppm' : '');
  const scale = amAirScaleFor(kind, unit, deviceClass);
  const value = amAirScaleValue(info, kind, scale);
  const color = amAirColor(scale, value);
  const percent = amAirPercent(scale, value);
  const raw = state?.state ?? 'unknown';
  const formatted = amEscape(amFormatValue(raw, unit, info.displayPrecision));
  const style = `--air-color:${color};--value:${percent}%`;
  const iconHtml = amIconHtml(icon, info.entity.entity_id);
  if (!caps) {
    return `<div class="air-sensor no-caps ${unavailable ? 'unavailable' : ''}" style="${style}">
      <div class="air-top">
        <div class="air-main">
          <button class="air-icon" type="button">${iconHtml}</button>
          <span class="air-name">${amEscape(name)}</span>
        </div>
        <div class="air-value"><span class="air-value-text">${formatted}</span></div>
      </div>
      <div class="air-slider" aria-hidden="true"><div class="air-slider-fill"></div><div class="air-slider-thumb"></div></div>
    </div>`;
  }
  return `<div class="air-sensor with-caps ${unavailable ? 'unavailable' : ''}" style="${style}">
    <button class="air-icon" type="button">${iconHtml}</button>
    <div class="air-center">
      <div class="air-top">
        <div class="air-main"><span class="air-name">${amEscape(name)}</span></div>
        <div class="air-value"><span class="air-value-text">${formatted}</span></div>
      </div>
      <div class="air-slider" aria-hidden="true"><div class="air-slider-fill"></div><div class="air-slider-thumb"></div></div>
    </div>
    <div class="air-cap"></div>
  </div>`;
}

class AmLcarsAirSensorCard extends AmLcarsEntityCard {
  _kind() {
    return 'air-quality';
  }

  _render() {
    if (!this._config || !this._hass) return;
    amRender(this, amAirSensorHtml(amInfo(this), this._config.caps !== false, this._kind()), () => {
      amBindMoreInfo(this, '.air-sensor');
    });
  }
}

export { AmLcarsAirSensorCard, amAirSensorHtml, amAirScaleFor, amAirColor, amAirPercent };
