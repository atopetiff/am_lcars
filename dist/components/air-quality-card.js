import { AmLcarsAirSensorCard } from './air-sensor-card.js';

class AmLcarsAirQualityCard extends AmLcarsAirSensorCard {
  _kind() {
    return 'air-quality';
  }
}

customElements.define('am-lcars-air-quality-card', AmLcarsAirQualityCard);

export { AmLcarsAirQualityCard };
