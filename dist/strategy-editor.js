import { amDefaultBaseHeightInput, amDefaultBaseHeightSensor } from './core.js';

const amEditorOptions = [
  { key: 'base_height_input', label: 'Base Height Input', defaultValue: amDefaultBaseHeightInput },
  { key: 'base_height_sensor', label: 'Base Height Sensor', defaultValue: amDefaultBaseHeightSensor }
];

class AmLcarsStrategyEditor extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (!this._isUpdatingConfig) this._render();
  }

  set hass(hass) {
    const firstHass = !this._hass;
    this._hass = hass;
    if (firstHass) this._render();
  }

  _render() {
    if (!this._config) return;
    this.innerHTML = `
      <style>
        am-lcars-strategy-editor{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
        .am-editor{display:flex;flex-direction:column;gap:12px;padding:16px;background:var(--primary-background-color,#000);color:var(--primary-text-color,#fff)}
        .am-editor-title{font-size:18px;font-weight:700;letter-spacing:1px;text-transform:uppercase}
        .am-editor-field{display:flex;flex-direction:column;gap:4px;font-size:14px}
        .am-editor-field input{height:45px;border:0;border-radius:22.5px;padding:0 12px;background:var(--secondary-background-color,#222);color:inherit;font:inherit}
      </style>
      <div class="am-editor">
        <div class="am-editor-title">AM LCARS Konfiguration</div>
        ${amEditorOptions.map(option => {
          const value = this._config[option.key] ?? option.defaultValue;
          return `<label class="am-editor-field">
            <span>${option.label} (px)</span>
            <input type="number" min="10" max="200" step="1" data-key="${option.key}" value="${value}">
          </label>`;
        }).join('')}
      </div>
    `;
    this.querySelectorAll('input[data-key]').forEach(input => {
      input.addEventListener('change', () => this._valueChanged(input.dataset.key, input.value));
    });
  }

  _valueChanged(key, value) {
    const option = amEditorOptions.find(entry => entry.key === key);
    const number = Number(value);
    if (!option || !Number.isFinite(number) || number <= 0) return;
    const config = { ...this._config };
    if (number === option.defaultValue) delete config[key];
    else config[key] = number;
    this._isUpdatingConfig = true;
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config },
      bubbles: true,
      composed: true
    }));
    setTimeout(() => {
      this._isUpdatingConfig = false;
    }, 0);
  }
}

customElements.define('am-lcars-strategy-editor', AmLcarsStrategyEditor);

export { AmLcarsStrategyEditor };
