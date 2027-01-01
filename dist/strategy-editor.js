import {
  amDefaultBaseHeightInput,
  amDefaultBaseHeightSensor,
  amDefaultAlarmColor,
  amDefaultColors
} from './core.js';
import { amDependenciesInstalled } from './config.js';

const amEditorGroups = [
  {
    title: 'Allgemein',
    options: [
      { key: 'base_height_input', label: 'Base Height Input', defaultValue: amDefaultBaseHeightInput, type: 'number' },
      { key: 'base_height_sensor', label: 'Base Height Sensor', defaultValue: amDefaultBaseHeightSensor, type: 'number' },
      { key: 'absolute_fullscreen', label: 'Absoluter Fullscreen', defaultValue: true, type: 'checkbox' },
      { key: 'sensor_caps', label: 'Sensor-Capped-Variante global (Control/Config/All)', defaultValue: false, type: 'checkbox' }
    ]
  },
  {
    title: 'Grid',
    options: [
      { key: 'grid_caps', label: 'Grid-Capped-Variante verwenden', defaultValue: false, type: 'checkbox' },
      { key: 'grid_as_sensor', label: 'Nicht-Sensoren im Grid als Sensor darstellen', defaultValue: false, type: 'checkbox' },
      { key: 'all_grid_as_sensor', label: 'All-Grid Overwrite: Nicht-Sensoren als Sensor darstellen', defaultValue: false, type: 'checkbox' }
    ]
  },
  {
    title: 'Config',
    options: [
      { key: 'use_scheduler_card', label: 'Scheduler Card in Config-Ansicht verwenden', defaultValue: false, type: 'checkbox', dependencies: ['scheduler-card'] }
    ]
  },
  {
    title: 'Statistik',
    options: [
      { key: 'use_plotly_card', label: 'Plotly Graph Card in Statistik verwenden', defaultValue: false, type: 'checkbox', dependencies: ['plotly-graph'] }
    ]
  },
  {
    title: 'Alarm',
    options: [
      { key: 'alarm_color', label: 'Alarm Farbe', defaultValue: amDefaultAlarmColor, type: 'color' }
    ]
  },
  {
    title: 'Raumfarben (global)',
    options: [
      { key: 'color1', alias: 'room_color_1', label: 'Raumfarbe 1', defaultValue: amDefaultColors.color1, type: 'color' },
      { key: 'color2', alias: 'room_color_2', label: 'Raumfarbe 2', defaultValue: amDefaultColors.color2, type: 'color' },
      { key: 'color3', alias: 'room_color_3', label: 'Raumfarbe 3', defaultValue: amDefaultColors.color3, type: 'color' },
      { key: 'color4', alias: 'room_color_4', label: 'Raumfarbe 4', defaultValue: amDefaultColors.color4, type: 'color' },
      { key: 'color_overwrite', alias: 'room_color_overwrite', label: 'Immer Config-Farben verwenden (Helper ignorieren)', defaultValue: false, type: 'checkbox' }
    ]
  }
];
const amEditorOptions = amEditorGroups.flatMap(group => group.options);

class AmLcarsStrategyEditor extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (!this._isUpdatingConfig) this._render();
  }

  set hass(hass) {
    const firstHass = !this._hass;
    const schedulerInstalled = amDependenciesInstalled(['scheduler-card']);
    const plotlyInstalled = amDependenciesInstalled(['plotly-graph']);
    this._hass = hass;
    if (firstHass || schedulerInstalled !== this._schedulerInstalled || plotlyInstalled !== this._plotlyInstalled) {
      this._schedulerInstalled = schedulerInstalled;
      this._plotlyInstalled = plotlyInstalled;
      this._render();
    }
  }

  _render() {
    if (!this._config) return;
    this._schedulerInstalled = amDependenciesInstalled(['scheduler-card']);
    this._plotlyInstalled = amDependenciesInstalled(['plotly-graph']);
    this.innerHTML = `
      <style>
        am-lcars-strategy-editor{display:block;font-family:'Antonio',monospace,Arial,sans-serif}
        .am-editor{display:flex;flex-direction:column;gap:12px;padding:16px;background:var(--primary-background-color,#000);color:var(--primary-text-color,#fff)}
        .am-editor-title{font-size:18px;font-weight:700;letter-spacing:1px;text-transform:uppercase}
        .am-editor-group{display:flex;flex-direction:column;gap:12px}
        .am-editor-group-title{font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--secondary-text-color,#bbb)}
        .am-editor-field{display:flex;flex-direction:column;gap:4px;font-size:14px}
        .am-editor-field input{height:45px;border:0;border-radius:22.5px;padding:0 12px;background:var(--secondary-background-color,#222);color:inherit;font:inherit}
        .am-editor-field input[type=checkbox]{width:24px;height:24px;border-radius:4px;padding:0}
        .am-editor-field input[type=color]{width:60px;padding:2px}
      </style>
      <div class="am-editor">
        <div class="am-editor-title">AM LCARS Konfiguration</div>
        ${amEditorGroups.map(group => `
          <section class="am-editor-group">
            <div class="am-editor-group-title">${group.title}</div>
            ${group.options.map(option => {
              const installed = !option.dependencies || amDependenciesInstalled(option.dependencies);
              const configuredValue = this._config[option.key]
                ?? (option.alias ? this._config[option.alias] : undefined)
                ?? option.defaultValue;
              const value = installed ? configuredValue : false;
              const disabled = installed ? '' : ' disabled';
              const input = option.type === 'checkbox'
                ? `<input type="checkbox" data-key="${option.key}" ${value ? 'checked' : ''}${disabled}>`
                : option.type === 'color'
                  ? `<input type="color" data-key="${option.key}" value="${value}"${disabled}>`
                  : `<input type="number" min="10" max="200" step="1" data-key="${option.key}" value="${value}"${disabled}>`;
              return `<label class="am-editor-field">
                <span>${option.label}${option.type === 'number' ? ' (px)' : ''}${installed ? '' : ' (Komponente nicht installiert)'}</span>
                ${input}
              </label>`;
            }).join('')}
          </section>
        `).join('')}
      </div>
    `;
    this.querySelectorAll('input[data-key]').forEach(input => {
      input.addEventListener('change', () => this._valueChanged(
        input.dataset.key,
        input.type === 'checkbox' ? input.checked : input.value
      ));
    });
  }

  _valueChanged(key, value) {
    const option = amEditorOptions.find(entry => entry.key === key);
    if (!option) return;
    if (option.dependencies && !amDependenciesInstalled(option.dependencies)) return;
    const config = { ...this._config };
    if (option.alias) delete config[option.alias];
    if (option.type === 'checkbox' || option.type === 'color') {
      if (value === option.defaultValue) delete config[key];
      else config[key] = value;
    } else {
      const number = Number(value);
      if (!Number.isFinite(number) || number <= 0) return;
      if (number === option.defaultValue) delete config[key];
      else config[key] = number;
    }
    this._fireConfigChanged(config);
  }

  _fireConfigChanged(config) {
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
