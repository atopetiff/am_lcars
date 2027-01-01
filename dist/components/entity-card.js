import { amAddComponentStyles, amInfo, amEscape, amDispatch, amRender, amFormatValue, amIconHtml } from '../core.js';

amAddComponentStyles(`
  am-lcars-entity-card{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
  .am-entity{--active:var(--am-room-color-1,#cc6699);--inactive:var(--am-room-color-3,#9999ff);display:grid;grid-template-columns:auto 4px minmax(0,1fr);grid-template-rows:minmax(0,1fr);align-items:stretch;height:var(--am-base-height-input,45px);background:var(--inactive);color:#000;border-radius:var(--am-input-radius,22.5px);overflow:hidden;cursor:pointer}
  .am-entity.active{background:var(--active,var(--am-room-color-1,#cc6699))}
  .am-entity.readonly{cursor:default}
  .am-entity.unavailable{opacity:.5}
  .am-icon{grid-column:1;grid-row:1;width:var(--am-base-height-input,45px);flex-shrink:0;display:flex;align-items:center;justify-content:center;background:var(--active,var(--am-room-color-1,#cc6699))}
  .am-icon :is(ha-icon,ha-state-icon){width:24px;height:24px;--mdc-icon-size:24px;color:#000}
  .am-sep{grid-column:2;grid-row:1;width:4px;flex-shrink:0;background:#000}
  .am-name{grid-column:3;grid-row:1;align-self:end;justify-self:stretch;min-width:0;display:flex;align-items:flex-end;justify-content:flex-end;padding:0 8px 4px;font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .am-value{grid-column:3;grid-row:1;align-self:start;justify-self:stretch;display:flex;align-items:flex-start;justify-content:flex-start;padding:4px 8px 0;font-size:14px;font-weight:700;letter-spacing:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`);

class AmLcarsEntityCard extends HTMLElement {
  setConfig(config) {
    const entityChanged = this._config?.entity?.entity_id !== config.entity?.entity_id;
    const variantChanged = this._config?.caps !== config.caps;
    this._config = config;
    if (entityChanged || variantChanged) this._amDomReady = false;
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    const { state, domain, active, unavailable, name, icon, attrs, displayPrecision } = amInfo(this);
    const readOnly = ['sensor', 'binary_sensor'].includes(domain);
    const unit = attrs.unit_of_measurement || '';
    let value = state?.state || 'unknown';
    if (['switch', 'light', 'fan', 'input_boolean', 'binary_sensor'].includes(domain)) value = active ? 'EIN' : 'AUS';
    if (domain === 'lock') value = state?.state === 'locked' ? 'VERSCHLOSSEN' : 'AUFGESCHLOSSEN';
    if (!['switch', 'light', 'fan', 'input_boolean', 'binary_sensor', 'lock'].includes(domain)) {
      value = amFormatValue(value, unit, displayPrecision);
    }
    const showValue = !['switch', 'light', 'fan', 'input_boolean', 'binary_sensor'].includes(domain);
    amRender(this, `
      <div class="am-entity ${active ? 'active' : ''} ${readOnly ? 'readonly' : ''} ${unavailable ? 'unavailable' : ''}">
        <div class="am-icon">${amIconHtml(icon, this._config.entity.entity_id)}</div>
        <div class="am-sep"></div>
        <div class="am-name">${amEscape(name)}</div>
        ${showValue ? `<div class="am-value">${amEscape(value)}</div>` : ''}
      </div>
    `, () => {
      const root = this.querySelector('.am-entity');
      if (!readOnly || ['sensor', 'binary_sensor'].includes(domain)) root.addEventListener('click', () => this._action(domain));
    });
  }

  _action(domain) {
    const action = ['switch', 'light', 'fan', 'input_boolean'].includes(domain) ? 'toggle' : 'more-info';
    amDispatch(this, { action });
  }
}

customElements.define('am-lcars-entity-card', AmLcarsEntityCard);

export { AmLcarsEntityCard };
