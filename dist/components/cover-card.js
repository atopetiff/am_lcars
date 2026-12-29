import { amAddComponentStyles, amInfo, amEscape, amBindMoreInfo, amCallService, amRender, amIconHtml } from '../core.js';
import { AmLcarsEntityCard } from './entity-card.js';

amAddComponentStyles(`
  .cover{position:relative;display:flex;align-items:stretch;width:360px;height:var(--am-double-height-input,94px);
    border-radius:var(--am-input-radius,22.5px) 0 0 var(--am-input-radius,22.5px);overflow:hidden;background:#000;color:#000;
    --active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);--closed:0%;}
  .cover-icon{width:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;
    border:0;padding:0;font-family:inherit;cursor:pointer;background:var(--active);color:#000;}
  .cover-sep{width:4px;flex-shrink:0;background:#000;}
  .cover-close{width:var(--am-base-height-input,45px);flex-shrink:0;border:0;padding:0;font-family:inherit;font-weight:700;
    font-size:14px;letter-spacing:1px;cursor:pointer;background:var(--inactive);color:#000;}
  .cover-close.active{background:var(--active);}
  .cover-field{flex:1;position:relative;background:var(--inactive);min-width:0;touch-action:none;cursor:ns-resize;}
  .cover-track{position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(to bottom,var(--active) 0%,var(--active) var(--closed),var(--inactive) var(--closed),var(--inactive) 100%);}
  .cover-thumb{position:absolute;left:0;right:0;top:calc(var(--closed) - 2px);height:4px;
    background:#000;z-index:1;pointer-events:none;}
  .cover-thumb.hidden{display:none;}
  .cover-actions{display:flex;flex-direction:column;gap:4px;width:120px;flex-shrink:0;}
  .cover-action{height:var(--am-base-height-input,45px);border:0;border-radius:0 var(--am-input-radius,22.5px) var(--am-input-radius,22.5px) 0;background:var(--inactive);
    color:#000;font-family:inherit;font-weight:700;font-size:14px;letter-spacing:1px;cursor:pointer;text-transform:uppercase;}
  .cover-action.active{background:var(--active);}
  .cover,.cover *{color:#000;}
`);

function amCoverHtml(info) {
  const { unavailable, name, icon, attrs, state } = info;
  const position = Number(attrs.current_position ?? (state?.state === 'closed' ? 0 : 100));
  const closed = 100 - position;
  return `<div class="cover ${unavailable ? 'unavailable' : ''}" style="--closed:${closed}%" title="${amEscape(name)}">
    <button class="cover-icon" type="button">${amIconHtml(icon, info.entity.entity_id)}</button>
    <span class="cover-sep"></span>
    <button class="cover-close ${closed === 100 ? 'active' : ''}" type="button">ZU</button>
    <span class="cover-sep"></span>
    <div class="cover-field">
      <div class="cover-track"></div>
      <div class="cover-thumb ${closed === 0 || closed === 100 ? 'hidden' : ''}"></div>
    </div>
    <span class="cover-sep"></span>
    <div class="cover-actions">
      <button class="cover-action cover-open ${closed === 0 ? 'active' : ''}" type="button">AUF</button>
      <button class="cover-action cover-summer ${closed === 87 ? 'active' : ''}" type="button">SOMMER</button>
    </div>
  </div>`;
}

function amCoverSetVisual(root, closed) {
  root.style.setProperty('--closed', `${closed}%`);
  root.querySelector('.cover-thumb').classList.toggle('hidden', closed === 0 || closed === 100);
  root.querySelector('.cover-close').classList.toggle('active', closed === 100);
  root.querySelector('.cover-open').classList.toggle('active', closed === 0);
  root.querySelector('.cover-summer').classList.toggle('active', closed === 87);
}

class AmLcarsCoverCard extends AmLcarsEntityCard {
  _render() {
    if (!this._config || !this._hass) return;
    const info = amInfo(this);
    amRender(this, amCoverHtml(info), () => {
    const root = this.querySelector('.cover');
    const field = root.querySelector('.cover-field');
    amBindMoreInfo(this, '.cover-icon');
    root.querySelector('.cover-close').addEventListener('click', () => {
      amCoverSetVisual(root, 100);
      amCallService(this, 'cover.close_cover');
    });
    root.querySelector('.cover-open').addEventListener('click', () => {
      amCoverSetVisual(root, 0);
      amCallService(this, 'cover.open_cover');
    });
    root.querySelector('.cover-summer').addEventListener('click', () => {
      amCoverSetVisual(root, 87);
      amCallService(this, 'cover.set_cover_position', { position: 13 });
    });
    const setFromEvent = (event, call) => {
      const rect = field.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const closed = Math.round(ratio * 100);
      amCoverSetVisual(root, closed);
      if (call) amCallService(this, 'cover.set_cover_position', { position: 100 - closed });
    };
    field.addEventListener('pointerdown', event => {
      field.setPointerCapture(event.pointerId);
      setFromEvent(event, false);
    });
    field.addEventListener('pointermove', event => {
      if (field.hasPointerCapture(event.pointerId)) setFromEvent(event, false);
    });
    field.addEventListener('pointerup', event => setFromEvent(event, true));
    });
  }
}

customElements.define('am-lcars-cover-card', AmLcarsCoverCard);

export { AmLcarsCoverCard };
