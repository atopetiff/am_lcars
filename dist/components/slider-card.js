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
  .slider,.slider *{color:#000;}
`);

function amSliderHtml(info) {
  const { unavailable, name, icon, domain, attrs } = info;
  const isLight = domain === 'light';
  const value = isLight
    ? Number(attrs.brightness || 0) / 255 * 100
    : Number(attrs.percentage || 0);
  return `<div class="slider ${unavailable ? 'unavailable' : ''}" style="--value:${value}%" title="${amEscape(name)}">
    <button class="slider-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <span class="slider-sep"></span>
    <div class="slider-field">
      <div class="slider-track"></div>
      <div class="slider-thumb"></div>
      <input type="range" class="slider-range" min="0" max="100" step="1" value="${value}" aria-label="${amEscape(name)}">
      <input type="number" class="slider-value" min="0" max="100" step="1" value="${amFormatNumber(value, info.displayPrecision)}" aria-label="${amEscape(name)}">
    </div>
  </div>`;
}

class AmLcarsSliderCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    amRender(this, amSliderHtml(info), () => {
    const root = this.querySelector('.slider');
    const range = root.querySelector('.slider-range');
    const number = root.querySelector('.slider-value');
    const isLight = info.domain === 'light';
    const update = (value, call) => {
      const next = Math.max(0, Math.min(100, Number(value) || 0));
      root.style.setProperty('--value', `${next}%`);
      range.value = next;
      number.value = amFormatNumber(next, info.displayPrecision);
      if (call) {
        const serviceValue = Math.round(next);
        amCallService(this, isLight ? 'light.turn_on' : 'fan.set_percentage',
          isLight ? { brightness_pct: serviceValue } : { percentage: serviceValue });
      }
    };
    amBindMoreInfo(this, '.slider-icon');
    range.addEventListener('input', () => update(range.value, false));
    range.addEventListener('change', () => update(range.value, true));
    number.addEventListener('change', () => update(number.value, true));
    });
  }
}

customElements.define('am-lcars-slider-card', AmLcarsSliderCard);

export { AmLcarsSliderCard };
