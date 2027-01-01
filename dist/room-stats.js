import { AmLcarsRoom, amRoomHtml } from './room.js';
import { amCardInstalled, amInfoEntities, amRoomEntities } from './config.js';
import {
  amStatsAirConfig,
  amStatsBatteryConfig,
  amStatsClimateConfig,
  amStatsLinks
} from './stats.js';

function amStatsContentHtml() {
  return '<div class="links"></div>';
}

function amStatsStyles() {
  return `
    .content{display:block;scroll-snap-type:y mandatory;}
    .content>*{flex-basis:100%;height:100%;min-height:100%;scroll-snap-align:start;flex-shrink:0;display:block;}
    .content>.links{display:flex;flex-direction:row;gap:8px;flex-wrap:wrap;overflow:auto;justify-content:flex-start;padding-right:20px;height:auto;min-height:0;}
    .content>.links>*{flex-basis:150px;height:45px;flex-grow:1;}
    @media (width > 550px){
      .grid{display:none;}
      .content>*{height:90vh;}
    }
  `;
}

class AmLcarsRoomStats extends AmLcarsRoom {
  setConfig(config) {
    super.setConfig({ ...config, view: 'stats' });
  }

  _roomHtml() {
    return amRoomHtml(this.config.room, amStatsContentHtml(), this._layout());
  }

  _additionalStyles() {
    return amStatsStyles();
  }

  _layout() {
    return { leftWidth: '150px', showGraph: false, contentHeight: '2fr' };
  }

  _fillSegments() {
    const allEntities = Object.values(this._hass.entities || {});
    const roomEntities = amRoomEntities(this._hass, this._config.area_id);
    this._fillAlarmSegments(allEntities);
    this._addCards('.grid', amInfoEntities(roomEntities, allEntities));
    for (const link of amStatsLinks(this._hass, this._config.area_id)) {
      this._addNav('.links', link.label, link.path, false, link.icon);
    }
    this._addPlotlyCards();
  }

  _addPlotlyCards() {
    if (this._dc?.use_plotly_card !== true || !amCardInstalled('plotly-graph')) return;
    this._addPlotlyCard(amStatsClimateConfig(this._hass, this._config.area_id));
    this._addPlotlyCard(amStatsBatteryConfig(this._hass, this._config.area_id));
    for (const kind of ['aqi', 'voc', 'co2']) {
      this._addPlotlyCard(amStatsAirConfig(this._hass, this._config.area_id, kind));
    }
  }

  _addPlotlyCard(config) {
    if (!config) return;
    const container = this.querySelector('.content');
    if (!container) return;
    const card = document.createElement('plotly-graph');
    if (typeof card.setConfig !== 'function') return;
    card.setConfig(config);
    card.hass = this._hass;
    container.appendChild(card);
    for (const entry of config.entities || []) {
      if (entry.entity) this._trackCard(entry.entity, card);
    }
  }
}

customElements.define('am-lcars-room-stats', AmLcarsRoomStats);

export { AmLcarsRoomStats, amStatsContentHtml, amStatsStyles };
