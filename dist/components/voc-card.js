import { AmLcarsAirSensorCard } from './air-sensor-card.js';

class AmLcarsVocCard extends AmLcarsAirSensorCard {
  _kind() {
    return 'voc';
  }
}

customElements.define('am-lcars-voc-card', AmLcarsVocCard);

export { AmLcarsVocCard };
