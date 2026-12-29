import { AmLcarsAirSensorCard } from './air-sensor-card.js';

class AmLcarsCo2Card extends AmLcarsAirSensorCard {
  _kind() {
    return 'co2';
  }
}

customElements.define('am-lcars-co2-card', AmLcarsCo2Card);

export { AmLcarsCo2Card };
