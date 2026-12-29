import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amCallService, amRender, amFormatNumber, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .climate{position:relative;display:flex;align-items:stretch;width:540px;
    border-radius:var(--am-input-radius,22.5px);overflow:hidden;background:#000;color:#000;--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);}
  .climate-icon{width:var(--am-base-height-input,45px);height:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
  .climate-sep{width:4px;height:var(--am-base-height-input,45px);flex-shrink:0;background:#000;}
  .climate-power{width:var(--am-base-height-input,45px);height:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--inactive);color:#000;}
  .climate.on .climate-power{background:var(--active);}
  .climate-field{flex:1;position:relative;height:var(--am-base-height-input,45px);background:var(--inactive);color:#000;min-width:0;}
  .climate-track{position:absolute;inset:0;
    background:linear-gradient(to right,var(--active) 0%,var(--active) var(--value),var(--inactive) var(--value),var(--inactive) 100%);}
  .climate-thumb{position:absolute;top:0;bottom:0;left:calc(var(--value) - 2px);width:4px;
    background:#000;z-index:1;pointer-events:none;}
  .climate-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2;outline:none;}
  .climate-ist{position:absolute;top:2px;left:12px;z-index:3;color:#000;font-size:14px;
    font-weight:700;letter-spacing:1px;pointer-events:none;}
  .climate-soll-group{position:absolute;top:2px;right:12px;z-index:3;display:flex;align-items:center;
    gap:8px;color:#000;font-size:14px;font-weight:700;letter-spacing:1px;pointer-events:none;}
  .climate-soll{display:block;width:64px;height:18px;line-height:18px;color:#000;
    font-family:inherit;font-size:16px;font-weight:700;letter-spacing:1px;text-align:right;pointer-events:none;}
  .climate,.climate *{color:#000;}
`);

function amClimateHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const on = attrs.hvac_mode ? attrs.hvac_mode !== 'off' : !['off', 'unavailable'].includes(state?.state);
  const actual = Number(attrs.current_temperature ?? 0);
  const target = Number(attrs.temperature ?? attrs.target_temp ?? actual);
  const min = Number(attrs.min_temp ?? 5);
  const max = Number(attrs.max_temp ?? 35);
  const step = Number(attrs.target_temp_step ?? 0.5);
  const pct = Math.max(0, Math.min(100, (target - min) / (max - min) * 100));
  return `<div class="climate ${on ? 'on' : ''} ${unavailable ? 'unavailable' : ''}" style="--value:${pct}%" title="${amEscape(name)}">
    <button class="climate-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <span class="climate-sep"></span>
    <button class="climate-power" type="button"><ha-icon icon="mdi:power"></ha-icon></button>
    <span class="climate-sep"></span>
    <div class="climate-field">
      <div class="climate-track"></div>
      <div class="climate-thumb"></div>
      <input type="range" class="climate-range" min="${min}" max="${max}" step="${step}" value="${target}" aria-label="${amEscape(name)}">
      <span class="climate-ist">IST ${amFormatNumber(actual, info.displayPrecision)}</span>
      <div class="climate-soll-group"><span>SOLL</span>
        <span class="climate-soll">${amFormatNumber(target, info.displayPrecision)}</span>
      </div>
    </div>
  </div>`;
}

class AmLcarsClimateCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    amRender(this, amClimateHtml(info), () => {
    const root = this.querySelector('.climate');
    const field = root.querySelector('.climate-field');
    const range = root.querySelector('.climate-range');
    const soll = root.querySelector('.climate-soll');
    const min = Number(range.min);
    const max = Number(range.max);
    const update = (value, call) => {
      const next = Math.max(min, Math.min(max, Number(value)));
      const pct = (next - min) / (max - min) * 100;
      field.style.setProperty('--value', `${pct}%`);
      range.value = next;
      soll.textContent = amFormatNumber(next, info.displayPrecision);
      if (call) amCallService(this, 'climate.set_temperature', { temperature: next });
    };
    amBindMoreInfo(this, '.climate-icon');
    root.querySelector('.climate-power').addEventListener('click', () => {
      const on = info.attrs.hvac_mode ? info.attrs.hvac_mode !== 'off' : !['off', 'unavailable'].includes(info.state?.state);
      amCallService(this, on ? 'climate.turn_off' : 'climate.turn_on');
    });
    range.addEventListener('input', () => update(range.value, false));
    range.addEventListener('change', () => update(range.value, true));
    });
  }
}

customElements.define('am-lcars-climate-card', AmLcarsClimateCard);

export { AmLcarsClimateCard };
