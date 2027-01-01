import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amCallService, amRender, amFormatNumber, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .slider{position:relative;display:flex;align-items:stretch;width:420px;height:var(--am-base-height-input,45px);
    border-radius:var(--am-input-radius,22.5px);overflow:hidden;background:#000;color:#000;--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);}
  .slider-icon{width:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
  .slider-sep{width:4px;flex-shrink:0;background:#000;}
  .slider-field{flex:1;position:relative;background:var(--inactive);color:#000;min-width:0;}
  .slider-track{position:absolute;inset:0;
    background:linear-gradient(to right,var(--active) 0%,var(--active) var(--value),var(--inactive) var(--value),var(--inactive) 100%);}
  .slider-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
    background:#000;z-index:1;pointer-events:none;}
  .slider-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
  .slider-value{position:absolute;top:2px;left:12px;width:80px;height:18px;border:0;padding:0;
    background:transparent;color:#000;font-family:inherit;font-size:16px;font-weight:700;letter-spacing:1px;z-index:3;}
  .slider-value::-webkit-outer-spin-button,.slider-value::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
  .slider-value[type=number]{-moz-appearance:textfield;appearance:textfield;}
  .slider-name{position:absolute;right:12px;bottom:4px;z-index:3;max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none;color:#000;font-family:inherit;font-size:14px;font-weight:700;letter-spacing:1px;line-height:1;text-transform:uppercase;}
  .slider,.slider *{color:#000;}
`);

function amFiniteNumber(...values) {
  for (const value of values) {
    if (value === undefined || value === null || value === '') continue;
    const number = Number(value);
    if (Number.isFinite(number)) return number;
  }
  return undefined;
}

function amSliderRange(info) {
  const { domain, attrs, entity, registryEntity } = info;
  if (['light', 'fan'].includes(domain)) return { min: 0, max: 100, step: 1 };
  const min = amFiniteNumber(
    attrs.min, attrs.min_value, registryEntity?.options?.min, entity?.options?.min,
    registryEntity?.min, entity?.min, 0
  ) ?? 0;
  const max = amFiniteNumber(
    attrs.max, attrs.max_value, registryEntity?.options?.max, entity?.options?.max,
    registryEntity?.max, entity?.max, 100
  ) ?? 100;
  const step = amFiniteNumber(attrs.step, registryEntity?.options?.step, entity?.options?.step, entity?.step)
    ?? (max > min ? (max - min) / 100 : 1);
  return { min, max, step: step > 0 ? step : 1 };
}

function amSliderValue(info, bounds) {
  const { domain, attrs, state } = info;
  if (domain === 'light') return Number(attrs.brightness || 0) / 255 * 100;
  if (domain === 'fan') return Number(attrs.percentage || 0);
  return amFiniteNumber(state?.state) ?? bounds.min;
}

function amSliderService(info, value) {
  const { domain } = info;
  if (domain === 'light') return { service: 'light.turn_on', data: { brightness_pct: Math.round(value) } };
  if (domain === 'fan') return { service: 'fan.set_percentage', data: { percentage: Math.round(value) } };
  if (['number', 'input_number'].includes(domain)) return { service: `${domain}.set_value`, data: { value } };
  return null;
}

function amSliderHtml(info) {
  const { unavailable, name, icon, domain } = info;
  const bounds = amSliderRange(info);
  const value = amSliderValue(info, bounds);
  const clamped = Math.max(bounds.min, Math.min(bounds.max, value));
  const percent = bounds.max === bounds.min ? 0 : (clamped - bounds.min) / (bounds.max - bounds.min) * 100;
  const disabled = ['light', 'fan', 'number', 'input_number'].includes(domain) ? '' : ' disabled';
  return `<div class="slider ${unavailable ? 'unavailable' : ''}" style="--value:${percent}%" title="${amEscape(name)}">
    <button class="slider-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <span class="slider-sep"></span>
    <div class="slider-field">
      <div class="slider-track"></div>
      <div class="slider-thumb"></div>
      <input type="range" class="slider-range" min="${bounds.min}" max="${bounds.max}" step="${bounds.step}" value="${clamped}" aria-label="${amEscape(name)}"${disabled}>
      <input type="number" class="slider-value" min="${bounds.min}" max="${bounds.max}" step="${bounds.step}" value="${amFormatNumber(clamped, info.displayPrecision)}" aria-label="${amEscape(name)}"${disabled}>
      <div class="slider-name">${amEscape(name)}</div>
    </div>
  </div>`;
}

class AmLcarsSliderCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    amRender(this, amSliderHtml(info), () => {
    const root = this.querySelector('.slider');
    const rangeInput = root.querySelector('.slider-range');
    const number = root.querySelector('.slider-value');
    const bounds = amSliderRange(info);
    const update = (value, call) => {
      const numeric = amFiniteNumber(value) ?? bounds.min;
      const next = Math.max(bounds.min, Math.min(bounds.max, numeric));
      const percent = bounds.max === bounds.min ? 0 : (next - bounds.min) / (bounds.max - bounds.min) * 100;
      root.style.setProperty('--value', `${percent}%`);
      rangeInput.value = next;
      number.value = amFormatNumber(next, info.displayPrecision);
      if (call) {
        const action = amSliderService(info, next);
        if (action) amCallService(this, action.service, action.data);
      }
    };
    amBindMoreInfo(this, '.slider-icon');
    rangeInput.addEventListener('input', () => update(rangeInput.value, false));
    rangeInput.addEventListener('change', () => update(rangeInput.value, true));
    number.addEventListener('change', () => update(number.value, true));
    });
  }
}

customElements.define('am-lcars-slider-card', AmLcarsSliderCard);

export { AmLcarsSliderCard, amSliderHtml, amSliderRange };
