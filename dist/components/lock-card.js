import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amCallService, amRender, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .lock{position:relative;display:flex;align-items:stretch;width:300px;height:var(--am-base-height-input,45px);
    border-radius:var(--am-input-radius,22.5px);overflow:hidden;background:#000;color:#000;--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);}
  .lock-icon{width:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
  .lock-sep{width:4px;flex-shrink:0;background:#000;}
  .lock-toggle,.lock-door{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--inactive);color:#000;}
  .lock-toggle.locked,.lock-door.open{background:var(--active);}
  .lock,.lock *{color:#000;}
`);

function amLockHtml(info) {
  const { unavailable, name, icon, state } = info;
  const locked = state?.state === 'locked';
  const doorOpen = state?.state === 'open';
  return `<div class="lock ${unavailable ? 'unavailable' : ''}" title="${amEscape(name)}">
    <button class="lock-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <span class="lock-sep"></span>
    <button class="lock-toggle ${locked ? 'locked' : ''}" type="button">
      <ha-icon icon="${locked ? 'mdi:lock' : 'mdi:lock-open'}"></ha-icon>
    </button>
    <span class="lock-sep"></span>
    <button class="lock-door ${doorOpen ? 'open' : ''}" type="button"><ha-icon icon="mdi:door"></ha-icon></button>
  </div>`;
}

class AmLcarsLockCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    amRender(this, amLockHtml(info), () => {
    amBindMoreInfo(this, '.lock-icon');
    this.querySelector('.lock-toggle').addEventListener('click', () => {
      amCallService(this, info.state?.state === 'locked' ? 'lock.unlock' : 'lock.lock');
    });
    this.querySelector('.lock-door').addEventListener('click', () => amCallService(this, 'lock.open'));
    });
  }
}

customElements.define('am-lcars-lock-card', AmLcarsLockCard);

export { AmLcarsLockCard };
